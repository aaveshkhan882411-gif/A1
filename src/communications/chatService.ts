import { Conversation } from '../lib/state';

export class ChatService {
  static createNewSession(clientName: string, topic?: string): Conversation {
    const convoId = `c-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    return {
      id: convoId,
      clientName,
      topic: topic || 'Live Site Assistance Thread',
      status: 'active',
      lastMessageAt: new Date().toISOString(),
      messages: [],
    };
  }

  static shouldTriggerHandoff(messageText: string): boolean {
    const clean = messageText.toLowerCase();
    return (
      clean.includes('representative') ||
      clean.includes('agent') ||
      clean.includes('human') ||
      clean.includes('executive') ||
      clean.includes('person') ||
      clean.includes('speak to')
    );
  }
}
