'use client';

import { useState, useEffect } from 'react';
import { useChat } from '@/hooks/useChat';
import type { ChatConfig } from '@/lib/types';
import { WEBHOOK_URL_KEY } from '@/lib/config';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { WelcomeScreen } from '@/components/chat/WelcomeScreen';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';


export default function FullscreenChatPage() {
  const [config, setConfig] = useState<ChatConfig | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [accessCodeInput, setAccessCodeInput] = useState('');
  const [error, setError] = useState('');
  const { toast } = useToast();

  const correctAccessCode = '3056';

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

  const handleAccessCodeSubmit = () => {
    if (accessCodeInput === correctAccessCode) {
      setIsAuthorized(true);
      setError('');
      toast({
        title: 'Access Granted',
        description: 'You can now use the chat.',
      });
    } else {
      setError('Incorrect access code. Please try again.');
      toast({
        variant: 'destructive',
        title: 'Access Denied',
        description: 'Incorrect access code.',
      });
    }
  };

  if (!isAuthorized) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="font-headline">Enter Access Code</CardTitle>
            <CardDescription>
              Please enter the access code to start chatting.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="access-code">Access Code</Label>
              <Input
                id="access-code"
                type="password"
                placeholder="****"
                value={accessCodeInput}
                onChange={(e) => setAccessCodeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleAccessCodeSubmit();
                  }
                }}
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button onClick={handleAccessCodeSubmit} className="w-full">
              Enter Chat
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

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
