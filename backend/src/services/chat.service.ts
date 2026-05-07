import { messageRepository } from '../repositories/message.repository';

class ChatService {
  async sendMessage(input: { tripId: string; userId: string; content: string }) {
    const message = await messageRepository.createMessage({
      tripId: input.tripId,
      userId: input.userId,
      content: input.content,
      type: 'user',
    });
    return message;
  }
}

export const chatService = new ChatService();
