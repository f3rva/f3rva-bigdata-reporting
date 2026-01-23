import React, { useState } from 'react';
import styled from 'styled-components';

const InputForm = styled.form`
  display: flex;
`;

const Input = styled.input`
  flex-grow: 1;
  padding: 10px 15px;
  border: 1px solid #ccc;
  border-radius: 20px;
  margin-right: 10px;
  font-size: 16px;
  &:focus {
    outline: none;
    border-color: #002d62;
  }
`;

const SendButton = styled.button`
  padding: 10px 20px;
  background-color: #002d62;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 16px;
  &:hover {
    background-color: #004a8d;
  }
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <InputForm onSubmit={handleSubmit}>
      <Input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask a question about your data..."
        disabled={isLoading}
      />
      <SendButton type="submit" disabled={isLoading}>
        {isLoading ? 'Thinking...' : 'Send'}
      </SendButton>
    </InputForm>
  );
};

export default ChatInput;
