import React from 'react';
import styled from 'styled-components';
import { Message } from '../pages/ChatPage';
import DataTable from './DataTable';

const MessagesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const MessageBubble = styled.div<{ sender: 'user' | 'ai' }>`
  padding: 10px 15px;
  border-radius: 15px;
  max-width: 70%;
  align-self: ${({ sender }) => (sender === 'user' ? 'flex-end' : 'flex-start')};
  background-color: ${({ sender }) => (sender === 'user' ? '#002d62' : '#e9e9eb')};
  color: ${({ sender }) => (sender === 'user' ? 'white' : 'black')};
`;

interface MessageDisplayProps {
  messages: Message[];
}

const MessageDisplay: React.FC<MessageDisplayProps> = ({ messages }) => {
  return (
    <MessagesContainer>
      {messages.map((msg, index) => (
        <MessageBubble key={index} sender={msg.sender}>
          <p>{msg.text}</p>
          {msg.data && <DataTable data={msg.data} />}
        </MessageBubble>
      ))}
    </MessagesContainer>
  );
};

export default MessageDisplay;
