import { FC, useState, useEffect, useRef } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';
import { motion } from 'framer-motion';
import { type ChatMessage } from '@shared/schema';

interface ChatbotInterfaceProps {
  visible: boolean;
  onClose: () => void;
  userId?: number;
}

// Quick reply options
const quickReplies = [
  { id: 1, text: "Battery Issue" },
  { id: 2, text: "Flat Tire" },
  { id: 3, text: "Engine Problem" },
  { id: 4, text: "Need Towing" }
];

const ChatbotInterface: FC<ChatbotInterfaceProps> = ({ visible, onClose, userId = 1 }) => {
  const [message, setMessage] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  // Fetch chat history
  const { data: chatMessages } = useQuery({
    queryKey: [`/api/chat/${userId}`],
    enabled: visible && !!userId
  });
  
  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest('POST', '/api/chat', {
        userId,
        isUserMessage: true,
        content
      });
    },
    onSuccess: async (response) => {
      const data = await response.json();
      queryClient.invalidateQueries({ queryKey: [`/api/chat/${userId}`] });
      scrollToBottom();
    }
  });

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    sendMessageMutation.mutate(message);
    setMessage('');
  };

  const handleQuickReply = (text: string) => {
    sendMessageMutation.mutate(text);
  };

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      setTimeout(() => {
        if (chatContainerRef.current) {
          chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
      }, 100);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, visible]);

  // Setup initial greeting if no messages
  useEffect(() => {
    if (visible && chatMessages && chatMessages.length === 0) {
      sendMessageMutation.mutate("Hello");
    }
  }, [visible, chatMessages]);

  return (
    <div className={`chatbot-container fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-10 h-3/4 ${visible ? 'chatbot-visible' : ''}`}>
      <div className="flex flex-col h-full">
        <div className="p-4 border-b bg-primary rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                <i className="fa-solid fa-robot text-primary"></i>
              </div>
              <div>
                <h3 className="font-medium text-white">RoadMate Assistant</h3>
                <p className="text-xs text-white/80">How can I help you today?</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white">
              <i className="fa-solid fa-times text-xl"></i>
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 bg-background" ref={chatContainerRef}>
          {!chatMessages ? (
            <div className="flex justify-center my-8">
              <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full"></div>
            </div>
          ) : chatMessages.length === 0 ? (
            <div className="mb-4">
              <div className="flex items-start">
                <div className="bg-primary/10 rounded-lg p-3 max-w-xs">
                  <p className="text-sm">
                    Hello! I'm your RoadMate assistant. How can I help you today?
                  </p>
                </div>
              </div>
            </div>
          ) : (
            chatMessages.map((msg: ChatMessage) => (
              <motion.div 
                key={msg.id} 
                className="mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`flex ${msg.isUserMessage ? 'justify-end' : 'items-start'}`}>
                  <div className={`${msg.isUserMessage ? 'bg-primary text-white' : 'bg-primary/10'} rounded-lg p-3 max-w-xs`}>
                    <p className="text-sm whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
          
          {sendMessageMutation.isPending && (
            <div className="flex items-start mb-4">
              <div className="bg-primary/10 rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-3 border-t">
          <div className="flex items-center bg-background rounded-full px-4 py-2">
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 bg-transparent border-none focus:outline-none text-sm"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button 
              className="ml-2 bg-primary text-white h-8 w-8 rounded-full flex items-center justify-center"
              onClick={handleSendMessage}
              disabled={sendMessageMutation.isPending || !message.trim()}
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
          <div className="flex justify-around mt-2 overflow-x-auto pb-1">
            {quickReplies.map((reply) => (
              <button 
                key={reply.id}
                className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full whitespace-nowrap mr-2"
                onClick={() => handleQuickReply(reply.text)}
                disabled={sendMessageMutation.isPending}
              >
                {reply.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotInterface;
