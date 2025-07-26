'use client';

import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { MessageSquare, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface ChatToggleProps {
  isOpen: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function ChatToggle({ isOpen, onClick, disabled }: ChatToggleProps) {
  const button = (
    <motion.button
      aria-label={isOpen ? 'Close chat' : 'Open chat'}
      onClick={onClick}
      disabled={disabled}
      className="fixed right-4 sm:right-8 bottom-8 z-50 rounded-full shadow-lg text-white flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none focus:ring-4"
      style={{
        width: 'var(--chat--toggle--size)',
        height: 'var(--chat--toggle--size)',
        backgroundColor: 'var(--chat--toggle--background)',
      }}
      whileHover={{ scale: 1.1, backgroundColor: 'var(--chat--toggle--hover--background)' }}
      whileTap={{ scale: 0.9, backgroundColor: 'var(--chat--toggle--active--background)' }}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={isOpen ? 'x' : 'message'}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );

  if (disabled) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent>
            <p>Please configure webhook in settings.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return button;
}
