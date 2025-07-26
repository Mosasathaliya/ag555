'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { SendHorizonal, UploadCloud } from 'lucide-react';
import type { ChatConfig } from '@/lib/types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

interface ChatInputProps {
  onSend: (text: string) => void;
  placeholder?: string;
  config?: ChatConfig | null;
}

export function ChatInput({ onSend, placeholder, config }: ChatInputProps) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t" style={{backgroundColor: 'var(--chat--message--bot--background)'}}>
      <div className="relative flex items-center gap-2">
        {config?.allowFileUploads && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="text-muted-foreground" disabled>
                  <UploadCloud className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent><p>File uploads coming soon!</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        <Textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || 'Type a message...'}
          className="pr-20 min-h-[50px] max-h-48 resize-none"
          style={{ height: 'var(--chat--textarea--height)' }}
          rows={1}
        />
        <Button
          type="submit"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2"
          style={{
            backgroundColor: 'var(--chat--color-secondary)',
            color: 'var(--chat--color-white)',
          }}
          disabled={!text.trim()}
        >
          <SendHorizonal className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
}
