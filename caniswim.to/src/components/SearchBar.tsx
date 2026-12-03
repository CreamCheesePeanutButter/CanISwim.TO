import React, { useState } from 'react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({
  onSearch,
  placeholder = 'Search...',
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch?.(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch?.('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full max-w-[240px] ${className}`}
    >
      <div className="relative flex items-center">
        {/* Search Icon */}
        <svg
          className="w-4 h-4 text-text-muted absolute left-3 pointer-events-none"
          xmlns="http://w3.org"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
          />
        </svg>

        {/* Compact Pill Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-8 py-1.5 text-sm font-primary text-text-primary placeholder:text-text-muted bg-surface-2 border border-border rounded-full shadow-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-ghost transition"
        />

        {/* Clear Button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-2.5 text-text-muted hover:text-text-primary focus:outline-none"
          >
            <svg
              className="w-3.5 h-3.5"
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
}
