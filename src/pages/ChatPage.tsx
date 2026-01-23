import React, { useState } from 'react';
import styled from 'styled-components';
import ChatInput from '../components/ChatInput';
import MessageDisplay from '../components/MessageDisplay';
import { fetchChatResponse, QueryResult } from '../api/mockApi';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #ffffff;
`;

const ChatContainer = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  padding: 20px;
`;

const InputContainer = styled.div`
  padding: 20px;
  border-top: 1px solid #e0e0e0;
`;

export interface Message {
    text: string;
    sender: 'user' | 'ai';
    data?: QueryResult;
}

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (prompt: string) => {
    if (!prompt.trim()) return;

    const userMessage: Message = { text: prompt, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const result = await fetchChatResponse(prompt);
      const aiMessage: Message = {
        text: 'Here are the results:',
        sender: 'ai',
        data: result,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error fetching chat response:', error);
      const errorMessage: Message = {
        text: 'Sorry, I encountered an error.',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer>
      <ChatContainer>
        <MessageDisplay messages={messages} />
      </ChatContainer>
      <InputContainer>
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </InputContainer>
    </PageContainer>
  );
};

export default ChatPage;
