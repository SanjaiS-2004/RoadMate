import { FC, useRef, useEffect, useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { motion } from 'framer-motion';
import { commonIssues } from '@/lib/chatbotHelper';
import { ChatMessage } from '@shared/schema';

const ChatbotPage: FC = () => {
  const [message, setMessage] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const userId = 1; // For demo, in real app this would be the authenticated user
  
  // Fetch chat history
  const { data: chatMessages } = useQuery<ChatMessage[]>({
    queryKey: [`/api/chat/${userId}`]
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/chat/${userId}`] });
      scrollToBottom();
      setMessage('');
    }
  });

  const handleSendMessage = () => {
    if (!message.trim()) return;
    sendMessageMutation.mutate(message);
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

  // Set up initial greeting if no messages
  useEffect(() => {
    if (chatMessages && chatMessages.length === 0) {
      sendMessageMutation.mutate("Hello");
    }
  }, [chatMessages]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  return (
    <>
      <Header />
      
      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="bg-primary p-4 text-white">
          <div className="flex items-center max-w-lg mx-auto">
            <Avatar className="h-10 w-10 mr-3 bg-white">
              <AvatarFallback className="text-primary">
                <i className="fa-solid fa-robot"></i>
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-medium">RoadMate Assistant</h2>
              <p className="text-xs text-white/80">How can I help you today?</p>
            </div>
          </div>
        </div>
        
        <div 
          className="flex-1 overflow-y-auto p-4 bg-background"
          ref={chatContainerRef}
        >
          <div className="max-w-lg mx-auto space-y-4">
            {!chatMessages ? (
              <div className="flex justify-center my-8">
                <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full"></div>
              </div>
            ) : chatMessages.length === 0 ? (
              <div className="flex items-start">
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarFallback className="bg-primary text-white">
                    <i className="fa-solid fa-robot text-sm"></i>
                  </AvatarFallback>
                </Avatar>
                <div className="bg-primary/10 rounded-lg p-3 max-w-[85%]">
                  <p className="text-sm">
                    Hello! I'm your RoadMate assistant. How can I help you today?
                  </p>
                </div>
              </div>
            ) : (
              chatMessages.map((msg: ChatMessage) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.isUserMessage ? (
                    <div className="flex justify-end">
                      <div className="bg-primary text-white rounded-lg p-3 max-w-[85%]">
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start">
                      <Avatar className="h-8 w-8 mr-2">
                        <AvatarFallback className="bg-primary text-white">
                          <i className="fa-solid fa-robot text-sm"></i>
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-primary/10 rounded-lg p-3 max-w-[85%]">
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            )}
            
            {sendMessageMutation.isPending && (
              <div className="flex items-start">
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarFallback className="bg-primary text-white">
                    <i className="fa-solid fa-robot text-sm"></i>
                  </AvatarFallback>
                </Avatar>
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
        </div>
        
        <div className="p-4 border-t bg-white">
          <div className="max-w-lg mx-auto">
            <div className="flex overflow-x-auto py-2 mb-3 hide-scrollbar">
              {commonIssues.map(issue => (
                <button 
                  key={issue.id}
                  className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full whitespace-nowrap mr-2"
                  onClick={() => handleQuickReply(issue.message)}
                  disabled={sendMessageMutation.isPending}
                >
                  {issue.label}
                </button>
              ))}
            </div>
            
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
                className="ml-2 bg-primary text-white h-10 w-10 rounded-full flex items-center justify-center"
                onClick={handleSendMessage}
                disabled={sendMessageMutation.isPending || !message.trim()}
              >
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </main>

      <BottomNav onChatbotOpen={() => {}} />
    </>
  );
};

export default ChatbotPage;
