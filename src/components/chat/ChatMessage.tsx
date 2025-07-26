import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';
import { Bot, User, Info } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessage;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === 'user';
  const isBot = message.sender === 'bot';
  const isSystem = message.sender === 'system';

  if (isSystem) {
    return (
      <div className="flex items-center justify-center my-2">
        <p className="text-xs text-center text-muted-foreground px-4 py-1 bg-muted rounded-full flex items-center gap-2">
          <Info className="h-3 w-3" />
          {message.text}
        </p>
      </div>
    );
  }

  return (
    <div className={cn('flex items-start gap-3', isUser && 'justify-end')}>
      {!isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center" style={{ background: 'var(--chat--message--bot--background)', border: 'var(--chat--message--bot--border)'}}>
           <Bot className="h-5 w-5" style={{color: 'var(--chat--message--bot--color)'}}/>
        </div>
      )}
      <div
        className={cn(
          'p-3 rounded-lg max-w-sm md:max-w-md break-words',
          isUser ? 'rounded-br-none' : 'rounded-bl-none'
        )}
        style={{
          background: isUser ? 'var(--chat--message--user--background)' : 'var(--chat--message--bot--background)',
          color: isUser ? 'var(--chat--message--user--color)' : 'var(--chat--message--bot--color)',
          border: isUser ? 'var(--chat--message--user--border)' : 'var(--chat--message--bot--border)',
          fontSize: 'var(--chat--message--font-size)',
          lineHeight: 'var(--chat--message-line-height)',
        }}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
       {isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
           <User className="h-5 w-5"/>
        </div>
      )}
    </div>
  );
}
