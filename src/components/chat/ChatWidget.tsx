'use client';

import { useState, useEffect } from 'react';
import { ChatToggle } from './ChatToggle';
import { ChatWindow } from './ChatWindow';
import { WelcomeScreen } from './WelcomeScreen';
import { useChat } from '@/hooks/useChat';
import type { ChatConfig } from '@/lib/types';
import { WEBHOOK_URL_KEY } from '@/lib/config';
import { AnimatePresence, motion } from 'framer-motion';

export function ChatWidget(props: Partial<ChatConfig>) {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<ChatConfig | null>(null);

  useEffect(() => {
    const webhookUrl = localStorage.getItem(WEBHOOK_URL_KEY) || '';
    setConfig({ ...props, webhookUrl });
  }, [props]);

  const chat = useChat(config || {});
  
  useEffect(() => {
    if (isOpen && !chat.hasStarted && config?.loadPreviousSession) {
      chat.loadSession();
    }
  }, [isOpen, chat.hasStarted, config?.loadPreviousSession, chat.loadSession]);

  const toggleOpen = () => setIsOpen(prev => !prev);

  if (!config) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="fixed bottom-[calc(var(--chat--toggle--size)_+_1.5rem)] right-4 sm:right-8 z-50"
            style={{
              width: 'var(--chat--window--width)',
              height: 'var(--chat--window--height)',
              maxWidth: '90vw',
              maxHeight: '80vh',
            }}
          >
            <div className="h-full w-full bg-card shadow-2xl rounded-lg flex flex-col overflow-hidden border"
              style={{
                backgroundColor: 'var(--chat--color-light)',
              }}
            >
              {config.showWelcomeScreen && !chat.hasStarted ? (
                <WelcomeScreen {...chat} />
              ) : (
                <ChatWindow {...chat} onClose={toggleOpen} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ChatToggle 
        isOpen={isOpen} 
        onClick={toggleOpen} 
        disabled={!config.webhookUrl} 
      />
    </>
  );
}
