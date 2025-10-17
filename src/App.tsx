import { useState } from 'react';
import Upload from './components/Upload.tsx';
import Search from './components/Search.tsx';
import TableView from './components/TableView.tsx';
import type { CSVData } from './types.ts';

function App() {
  const [data, setData] = useState<CSVData>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [filteredData, setFilteredData] = useState<CSVData>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDataLoaded = (parsedHeaders: string[], parsedData: CSVData) => {
    setHeaders(parsedHeaders);
    setData(parsedData);
    setFilteredData(parsedData);
    setLoading(false);
    setProgress(100);
  };

  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredData(data);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const filtered = data.filter(row => 
      row.some(cell => cell.toString().toLowerCase().includes(lowerQuery))
    );
    setFilteredData(filtered);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Таблица</h1>
      <Upload 
        onDataLoaded={handleDataLoaded} 
        setLoading={setLoading} 
        setProgress={setProgress}
      />
      {loading && <p>Loading... {progress}%</p>}
      {headers.length > 0 && (
        <>
          <Search onSearch={handleSearch} />
          <TableView headers={headers} data={filteredData} />
        </>
      )}
    </div>
  );
}

export default App;
