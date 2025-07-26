import { Button } from '@/components/ui/button';
import { useChat } from '@/hooks/useChat';
import { Sparkles, MessageSquarePlus } from 'lucide-react';

type WelcomeScreenProps = Pick<ReturnType<typeof useChat>, 'startNewSession' | 'i18nStrings'>;

export function WelcomeScreen({ startNewSession, i18nStrings }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8" style={{
      background: 'var(--chat--header--background)',
      color: 'var(--chat--header--color)'
    }}>
      <Sparkles className="h-16 w-16 mb-4 text-amber-400" />
      <h2 className="text-2xl font-bold font-headline mb-2" style={{fontSize: 'var(--chat--heading--font-size)'}}>
        {i18nStrings.title}
      </h2>
      <p className="mb-6 text-white/80" style={{
        fontSize: 'var(--chat--subtitle--font-size)',
        lineHeight: 'var(--chat--subtitle--line-height)',
      }}>
        {i18nStrings.subtitle}
      </p>
      <Button
        onClick={startNewSession}
        size="lg"
        className="font-bold"
        style={{
          backgroundColor: 'var(--chat--color-secondary)',
          color: 'var(--chat--color-white)',
        }}
      >
        <MessageSquarePlus className="mr-2 h-5 w-5" />
        {i18nStrings.getStarted}
      </Button>
    </div>
  );
}
