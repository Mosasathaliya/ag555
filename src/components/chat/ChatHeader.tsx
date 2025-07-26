import { Button } from '@/components/ui/button';
import { X, Bot } from 'lucide-react';

interface ChatHeaderProps {
  title?: string;
  subtitle?: string;
  onClose?: () => void;
  isFullscreen?: boolean;
}

export function ChatHeader({ title, subtitle, onClose, isFullscreen }: ChatHeaderProps) {
  return (
    <div
      className="flex items-center p-4 text-white shrink-0"
      style={{
        background: 'var(--chat--header--background)',
        color: 'var(--chat--header--color)',
        padding: 'var(--chat--header--padding)',
        borderTopLeftRadius: isFullscreen ? '0' : 'var(--chat--border-radius)',
        borderTopRightRadius: isFullscreen ? '0' : 'var(--chat--border-radius)',
      }}
    >
      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-white/20 mr-4 shrink-0">
        <Bot className="h-6 w-6" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold font-headline" style={{ fontSize: 'var(--chat--heading--font-size)' }}>
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm opacity-80" style={{ 
            fontSize: 'var(--chat--subtitle--font-size)',
            lineHeight: 'var(--chat--subtitle--line-height)',
          }}>
            {subtitle}
          </p>
        )}
      </div>
      {onClose && (
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/10">
          <X className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}
