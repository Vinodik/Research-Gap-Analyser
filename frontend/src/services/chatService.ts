import { apiClient } from './api';
import { Conversation, Message, LanguageCode } from '../types';

export const chatService = {
  async getConversations(projectId?: string): Promise<Conversation[]> {
    const res = await apiClient.get('/chat/conversations', { params: { project_id: projectId } });
    return res.data;
  },

  async createConversation(title?: string, language: LanguageCode = 'en', projectId?: string): Promise<Conversation> {
    const res = await apiClient.post('/chat/conversations', { title, language, project_id: projectId });
    return res.data;
  },

  async getConversation(id: string): Promise<Conversation> {
    const res = await apiClient.get(`/chat/conversations/${id}`);
    return res.data;
  },

  async deleteConversation(id: string) {
    const res = await apiClient.delete(`/chat/conversations/${id}`);
    return res.data;
  },

  async sendMessageStream(
    content: string,
    conversationId?: string,
    language: LanguageCode = 'en',
    attachments: string[] = [],
    projectId?: string,
    onChunk?: (text: string) => void,
    onMetadata?: (meta: { conversation_id: string }) => void,
    onDone?: (msgId: string) => void
  ) {
    const token = localStorage.getItem('token');
    const response = await fetch('/api/chat/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        content,
        conversation_id: conversationId,
        language,
        attachments,
        project_id: projectId
      })
    });

    if (!response.body) {
      throw new Error('ReadableStream not supported by browser response.');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6));
            if (data.type === 'metadata' && onMetadata) {
              onMetadata(data);
            } else if (data.type === 'chunk' && onChunk) {
              onChunk(data.text);
            } else if (data.type === 'done' && onDone) {
              onDone(data.message_id);
            }
          } catch (e) {
            console.error('Failed to parse SSE data chunk:', e);
          }
        }
      }
    }
  }
};
