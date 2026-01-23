export interface QueryResult {
  columns: string[];
  rows: (string | number)[][];
}

const mockData: QueryResult = {
  columns: ['Product', 'Region', 'Sales', 'Units Sold'],
  rows: [
    ['Alpha', 'North', 12000, 450],
    ['Beta', 'South', 8000, 320],
    ['Gamma', 'East', 15000, 600],
    ['Delta', 'West', 5000, 200],
    ['Epsilon', 'North', 11000, 420],
  ],
};

export const fetchChatResponse = (prompt: string): Promise<QueryResult> => {
  console.log('API called with prompt:', prompt);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 1000);
  });
};
