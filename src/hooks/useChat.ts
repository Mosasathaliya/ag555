'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { ChatConfig, ChatMessage } from '@/lib/types';
import { defaultChatConfig, CHAT_SESSION_KEY } from '@/lib/config';
import { useToast } from '@/hooks/use-toast';
import { conversationalChat } from '@/ai/flows/conversational-chat';

export function useChat(options: Partial<ChatConfig>) {
  const { toast } = useToast();
  const config = useMemo(() => ({ ...defaultChatConfig, ...options }), [options]);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const i18nStrings = useMemo(() => {
    return config.i18n?.[config.defaultLanguage || 'en'] || defaultChatConfig.i18n!['en'];
  }, [config.i18n, config.defaultLanguage]);

  useEffect(() => {
    const storedSessionId = localStorage.getItem(CHAT_SESSION_KEY);
    if (storedSessionId && config.loadPreviousSession) {
      setSessionId(storedSessionId);
      // We don't auto-load the session here to avoid flashing content.
      // loadSession can be called manually when the chat opens.
    }
  }, [config.loadPreviousSession]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || !sessionId) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    let botMessageText: string | null = null;

    try {
      const response = await fetch(config.webhookUrl, {
        method: config.webhookConfig?.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...config.webhookConfig?.headers,
        },
        body: JSON.stringify({
          action: 'sendMessage',
          [config.chatSessionKey!]: sessionId,
          [config.chatInputKey!]: text,
          ...config.metadata,
        }),
      });

      if (!response.ok) {
        throw new Error(`Network response was not ok. Status: ${response.status}`);
      }

      const responseText = await response.text();
      
      if (responseText) {
        try {
          // First, assume it's the n8n format { "text": "..." }
          const data = JSON.parse(responseText);
          if (data.text) {
            botMessageText = data.text;
          } else {
            // If no 'text' property, show raw response
            botMessageText = responseText;
          }
        } catch (e) {
          // If it's not valid JSON, just show the raw text response.
          botMessageText = responseText;
        }
      }

      if (!botMessageText) {
        const aiResponse = await conversationalChat({ message: text });
        botMessageText = aiResponse.response;
      }

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botMessageText,
        sender: 'bot',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error('Failed to send message:', error);
      const isCorsError = error instanceof TypeError && error.message === 'Failed to fetch';
      const errorMessageText = isCorsError
        ? "I couldn't connect due to a CORS issue. Please ensure this domain is allowed in your n8n workflow's CORS settings."
        : "I couldn't connect to the server. Please check the webhook URL and try again later.";
      
      toast({
        variant: 'destructive',
        title: 'Error',
        description: isCorsError ? 'CORS error: Check your n8n workflow settings.' : 'Failed to send message. Please check webhook settings.',
      });
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: errorMessageText,
        sender: 'system',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, config, toast]);

  const startNewSession = useCallback(() => {
    const newSessionId = crypto.randomUUID();
    localStorage.setItem(CHAT_SESSION_KEY, newSessionId);
    setSessionId(newSessionId);

    const initialBotMessages: ChatMessage[] = (config.initialMessages || []).map((text, index) => ({
      id: `initial-${index}`,
      text,
      sender: 'bot',
      timestamp: Date.now() + index,
    }));
    setMessages(initialBotMessages);
    setHasStarted(true);
  }, [config.initialMessages]);

  const loadSession = useCallback(async () => {
    if (!sessionId || !config.loadPreviousSession || hasStarted) {
      if (!hasStarted) startNewSession();
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await fetch(config.webhookUrl, {
        method: config.webhookConfig?.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...config.webhookConfig?.headers,
        },
        body: JSON.stringify({
          action: 'loadPreviousSession',
          [config.chatSessionKey!]: sessionId,
        }),
      });

      if (!response.ok) throw new Error('Failed to load session');
      
      const sessionData = await response.json();
      const sessionMessages: ChatMessage[] = Array.isArray(sessionData) ? sessionData : [];

      if (sessionMessages && sessionMessages.length > 0) {
        setMessages(sessionMessages);
      } else {
        // If session is empty, still show initial messages
        startNewSession();
      }
      setHasStarted(true);
    } catch (error) {
      console.error('Failed to load previous session:', error);
      const isCorsError = error instanceof TypeError && error.message === 'Failed to fetch';
      toast({
        variant: 'destructive',
        title: 'Error',
        description: isCorsError ? 'CORS error on session load. Check n8n settings.' : 'Could not load previous session.',
      });
      startNewSession(); // Start a fresh session on error
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, config, hasStarted, startNewSession, toast]);

  return { messages, isLoading, sendMessage, startNewSession, loadSession, i18nStrings, config, hasStarted };
}
