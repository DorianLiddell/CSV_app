import React, { useState } from 'react';
import type { CSVData } from '../types.ts';

interface Props {
  headers: string[];
  data: CSVData;
}

const PAGE_SIZE = 50;

const TableView: React.FC<Props> = ({ headers, data }) => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const paginatedData = data.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div>
      <table border={1}>
        <thead>
          <tr>
            {headers.map((h, i) => <th key={i}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 10 }}>
        <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0}>Пред</button>
        <span> Страница {page + 1} из {totalPages} </span>
        <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page === totalPages - 1}>След</button>
      </div>
      <p>Всего: {data.length}</p>
    </div>
  );
};

export default TableView;