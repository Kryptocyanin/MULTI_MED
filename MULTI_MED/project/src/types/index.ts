export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  user_id: string | null;
  message: string;
  response: string;
  detected_language: string | null;
  created_at: string;
}
