import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { ArrowRight, Code, ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
            n8n Chat Widget
          </h1>
          <p className="text-lg text-muted-foreground">
            This is a demonstration of an embeddable chat widget for n8n. It allows you to execute AI-powered workflows directly from any website through a seamless chat interface.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild>
              <Link href="/settings">
                Configure Webhook
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/fullscreen" target="_blank">
                Fullscreen Demo
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Code className="h-6 w-6 text-primary" />
              How It Works
            </CardTitle>
            <CardDescription>
              The widget connects to your n8n workflow via a webhook URL.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <p>
              1. <strong>Create an n8n workflow</strong> with a Chat Trigger node. Remember to add your domain to the CORS allowed origins.
            </p>
            <p>
              2. <strong>Go to the Settings page</strong> in this app and paste your n8n production webhook URL.
            </p>
            <p>
              3. <strong>Start a conversation!</strong> The widget will handle session management and message exchange with your workflow.
            </p>
          </CardContent>
        </Card>
      </div>

      <ChatWidget
        showWelcomeScreen={true}
        initialMessages={[
          'Hi there! 👋',
          'I am Nathan, your n8n assistant. How can I help you today?',
        ]}
      />
    </div>
  );
}
