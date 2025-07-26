'use client';

import { useState, useEffect } from 'react';
import { useChat } from '@/hooks/useChat';
import type { ChatConfig } from '@/lib/types';
import { WEBHOOK_URL_KEY } from '@/lib/config';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { WelcomeScreen } from '@/components/chat/WelcomeScreen';
import { Loader2 } from 'lucide-react';

export default function FullscreenChatPage() {
  const [config, setConfig] = useState<ChatConfig | null>(null);

  useEffect(() => {
    const webhookUrl = localStorage.getItem(WEBHOOK_URL_KEY) || '';
    setConfig({
      webhookUrl,
      mode: 'fullscreen',
      showWelcomeScreen: true,
      initialMessages: ['Hi there! 👋', 'This is the fullscreen demo.'],
    });
  }, []);

  const chat = useChat(config || {});

  if (!config) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!config.webhookUrl) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background p-4 text-center">
        <p className="text-muted-foreground">
          Please set your n8n webhook URL on the{' '}
          <a href="/settings" className="underline text-primary">
            settings page
          </a>{' '}
          to use the chat.
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col" style={{
      backgroundColor: 'var(--chat--color-light)',
    }}>
      {config.showWelcomeScreen && !chat.hasStarted ? (
        <WelcomeScreen {...chat} />
      ) : (
        <ChatWindow {...chat} isFullscreen={true} />
      )}
    </div>
  );
}
