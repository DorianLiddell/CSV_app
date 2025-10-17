import React, { useState, useEffect } from 'react';

interface Props {
  onSearch: (query: string) => void;
}

const Search: React.FC<Props> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300); 
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <input 
      type="text" 
      placeholder="Поиск..." 
      value={query} 
      onChange={(e) => setQuery(e.target.value)} 
    />
  );
};

export default Search;