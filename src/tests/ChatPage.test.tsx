import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ChatPage from '../pages/ChatPage';
import * as api from '../api/mockApi';

// Mock the API module
jest.mock('../api/mockApi');
const mockedApi = api as jest.Mocked<typeof api>;

describe('ChatPage', () => {
  it('sends a message and displays the response', async () => {
    const mockResponse: api.QueryResult = {
      columns: ['Col1', 'Col2'],
      rows: [['Data1', 'Data2']],
    };
    mockedApi.fetchChatResponse.mockResolvedValue(mockResponse);

    render(<ChatPage />);

    const input = screen.getByPlaceholderText('Ask a question about your data...');
    const sendButton = screen.getByText('Send');

    // Type a message and send
    fireEvent.change(input, { target: { value: 'Test prompt' } });
    fireEvent.click(sendButton);

    // Check if the user's message is displayed
    expect(screen.getByText('Test prompt')).toBeInTheDocument();

    // Check if loading indicator appears
    expect(screen.getByText('Thinking...')).toBeInTheDocument();

    // Wait for the API response
    await waitFor(() => {
      // Check if the AI's response is displayed
      expect(screen.getByText('Here are the results:')).toBeInTheDocument();
      // Check if the data table is rendered
      expect(screen.getByText('Col1')).toBeInTheDocument();
      expect(screen.getByText('Data1')).toBeInTheDocument();
    });

    // Check if loading indicator is gone
    expect(screen.queryByText('Thinking...')).not.toBeInTheDocument();
  });
});
