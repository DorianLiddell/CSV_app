import React, { useRef } from 'react';
import Papa from 'papaparse';
import type { CSVData } from '../types.ts';

interface Props {
  onDataLoaded: (headers: string[], data: CSVData) => void;
  setLoading: (loading: boolean) => void;
  setProgress: (progress: number) => void;
}

const Upload: React.FC<Props> = ({ onDataLoaded, setLoading, setProgress }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setProgress(0);

    const data: CSVData = [];
    let headers: string[] = [];

    Papa.parse(file, {
      chunk: (results) => {
        if (headers.length === 0) {
          headers = results.data[0] as string[];
          data.push(...results.data.slice(1) as CSVData);
        } else {
          data.push(...results.data as CSVData);
        }
        setProgress(Math.round((data.length / (file.size / 100)) % 100)); 
      },
      complete: () => {
        onDataLoaded(headers, data);
      },
      error: (err) => {
        console.error(err);
        setLoading(false);
      },
      header: false,
      dynamicTyping: false,
      skipEmptyLines: true,
    });
  };

  return (
    <div>
      <input type="file" accept=".csv" onChange={handleFileChange} ref={fileInputRef} />
    </div>
  );
};

export default Upload;