// This file contains helper functions for the chatbot functionality

import { InsertChatMessage } from '@shared/schema';
import { apiRequest } from './queryClient';

// Function to send a message to the chatbot
export const sendChatMessage = async (
  userId: number,
  message: string,
  isUserMessage: boolean = true
): Promise<any> => {
  try {
    const messageData: InsertChatMessage = {
      userId,
      content: message,
      isUserMessage
    };
    
    const response = await apiRequest('POST', '/api/chat', messageData);
    return response.json();
  } catch (error) {
    console.error('Error sending chat message:', error);
    throw error;
  }
};

// Sample quick reply options for common issues
export const commonIssues = [
  { id: 'battery', label: 'Battery Issues', message: 'I think I have a battery problem. My car won\'t start.' },
  { id: 'tire', label: 'Flat Tire', message: 'I have a flat tire and need help.' },
  { id: 'fuel', label: 'Ran Out of Fuel', message: 'I\'ve run out of fuel. Need assistance.' },
  { id: 'towing', label: 'Need Towing', message: 'My car broke down completely. I need towing service.' },
  { id: 'lockout', label: 'Locked Out', message: 'I\'m locked out of my vehicle.' },
  { id: 'engine', label: 'Engine Problem', message: 'My engine is making strange noises and not running well.' }
];
