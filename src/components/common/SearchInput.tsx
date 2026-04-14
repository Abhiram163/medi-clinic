import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchInput({ value, onChange, placeholder = 'Search...' }: SearchInputProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/20">
      <SearchIcon style={{ fontSize: 18 }} className="text-muted-foreground" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
      />
      {value && (
        <button onClick={() => onChange('')} className="text-muted-foreground hover:text-foreground">
          <CloseIcon style={{ fontSize: 16 }} />
        </button>
      )}
    </div>
  );
}
