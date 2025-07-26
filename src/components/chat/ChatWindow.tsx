'use client';

import { useEffect, useRef } from 'react';
import { ChatHeader } from './ChatHeader';
import { ChatInput } from './ChatInput';
import { ChatMessage } from './ChatMessage';
import type { useChat } from '@/hooks/useChat';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

type ChatWindowProps = ReturnType<typeof useChat> & {
  onClose?: () => void;
  isFullscreen?: boolean;
};

export function ChatWindow({ messages, isLoading, sendMessage, i18nStrings, config, onClose, isFullscreen = false }: ChatWindowProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full w-full">
      <ChatHeader title={i18nStrings.title} subtitle={i18nStrings.subtitle} onClose={onClose} isFullscreen={isFullscreen} />
      <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <ChatMessage message={msg} />
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-muted">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              </div>
              <div className="text-sm text-muted-foreground" style={{ color: 'var(--chat--color-typing)' }}>
                Typing...
              </div>
            </div>
          </motion.div>
        )}
      </div>
      <ChatInput onSend={sendMessage} placeholder={i18nStrings.inputPlaceholder} config={config} />
    </div>
  );
}
