'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { WEBHOOK_URL_KEY } from '@/lib/config';

export default function SettingsPage() {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const storedUrl = localStorage.getItem(WEBHOOK_URL_KEY) || '';
    setWebhookUrl(storedUrl);
    setIsLoaded(true);
  }, []);

  const handleSave = () => {
    localStorage.setItem(WEBHOOK_URL_KEY, webhookUrl);
    toast({
      title: 'Settings Saved',
      description: 'Your webhook URL has been updated.',
    });
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 md:py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Webhook Settings</CardTitle>
          <CardDescription>
            Configure the n8n webhook endpoint for the chat widget.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="webhook-url">n8n Production Webhook URL</Label>
            <Input
              id="webhook-url"
              placeholder="https://your.n8n.instance/webhook/your-id"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
            />
          </div>
          <Button onClick={handleSave}>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
