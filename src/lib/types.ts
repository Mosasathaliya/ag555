export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot' | 'system';
  timestamp: number;
}

export interface ChatConfig {
  webhookUrl: string;
  webhookConfig?: {
    method?: 'POST' | 'GET';
    headers?: Record<string, string>;
  };
  mode?: 'window' | 'fullscreen';
  chatInputKey?: string;
  chatSessionKey?: string;
  loadPreviousSession?: boolean;
  metadata?: Record<string, any>;
  showWelcomeScreen?: boolean;
  defaultLanguage?: string;
  initialMessages?: string[];
  i18n?: {
    [key: string]: {
      title?: string;
      subtitle?: string;
      footer?: string;
      getStarted?: string;
      inputPlaceholder?: string;
    };
  };
  allowFileUploads?: boolean;
  allowedFilesMimeTypes?: string;
}
