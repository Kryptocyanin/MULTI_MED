import { supabase } from '../lib/supabase';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export interface ChatMessage {
  role: string;
  content: string;
}

export interface ChatResponse {
  response: string;
  success: boolean;
  error?: string;
  message?: string;
}

export async function sendMessageToLlama(
  message: string,
  conversationHistory: ChatMessage[] = []
): Promise<ChatResponse> {
  try {
    const apiUrl = `${SUPABASE_URL}/functions/v1/chat-llama`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversationHistory,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to get response from assistant');
    }

    return data;
  } catch (error) {
    console.error('Error calling chat API:', error);
    return {
      response: '',
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
}

export async function saveConversation(
  message: string,
  response: string,
  detectedLanguage: string | null = null
) {
  try {
    const { error } = await supabase.from('conversations').insert({
      message,
      response,
      detected_language: detectedLanguage,
    });

    if (error) {
      console.error('Error saving conversation:', error);
    }
  } catch (error) {
    console.error('Error saving conversation:', error);
  }
}
