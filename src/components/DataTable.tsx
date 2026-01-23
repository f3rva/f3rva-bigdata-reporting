import React from 'react';
import styled from 'styled-components';
import { QueryResult } from '../api/mockApi';

const TableWrapper = styled.div`
  overflow-x: auto;
  margin-top: 10px;
  background-color: white;
  border-radius: 8px;
  padding: 10px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: #333;
`;

const TableHeader = styled.th`
  border-bottom: 2px solid #002d62;
  padding: 12px;
  text-align: left;
  font-weight: bold;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #f8f9fa;
  }
`;

const TableCell = styled.td`
  border-bottom: 1px solid #dee2e6;
  padding: 12px;
`;

interface DataTableProps {
  data: QueryResult;
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  if (!data || !data.columns || !data.rows) {
    return null;
  }

  return (
    <TableWrapper>
      <StyledTable>
        <thead>
          <tr>
            {data.columns.map((col, index) => (
              <TableHeader key={index}>{col}</TableHeader>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
};

export default DataTable;
