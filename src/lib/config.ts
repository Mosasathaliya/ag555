import type { ChatConfig } from '@/lib/types';

export const defaultChatConfig: ChatConfig = {
  webhookUrl: 'http://localhost:5678/webhook/efebf2a1a5ca4a2c9f15fed7b4da32f3/chat',
  webhookConfig: {
    method: 'POST',
    headers: {},
  },
  mode: 'window',
  chatInputKey: 'chatInput',
  chatSessionKey: 'sessionId',
  loadPreviousSession: true,
  metadata: {},
  showWelcomeScreen: false,
  defaultLanguage: 'en',
  initialMessages: [],
  i18n: {
    en: {
      title: 'Hi there! 👋',
      subtitle: "Start a chat. We're here to help you 24/7.",
      footer: '',
      getStarted: 'New Conversation',
      inputPlaceholder: 'Type your question..',
    },
  },
  allowFileUploads: false,
  allowedFilesMimeTypes: '',
};

export const CHAT_SESSION_KEY = 'n8n-chat-session-id';
export const WEBHOOK_URL_KEY = 'n8n-webhook-url';
