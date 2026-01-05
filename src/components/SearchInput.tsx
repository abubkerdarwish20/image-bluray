"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface SearchInputProps {
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}

export default function SearchInput({
  placeholder = "Search...",
  className = "",
  inputClassName = "",
}: SearchInputProps) {
  const [query, setQuery] = useState("");
  const [showHint, setShowHint] = useState(false);
  const router = useRouter();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (query.trim() === "") {
      setShowHint(false);
      return;
    }

    setShowHint(false);
    timeoutRef.current = setTimeout(() => {
      setShowHint(true);
    }, 1000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowHint(false);
      router.push(`/s/${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      className={`relative w-full group ${className}`}
      onSubmit={handleSubmit}
    >
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
        <span className="material-symbols-outlined text-[20px]">search</span>
      </div>
      <input
        className={`block w-full p-2.5 pl-12 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 transition-all outline-none ${inputClassName}`}
        placeholder={placeholder}
        required
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {showHint && (
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none animate-in fade-in slide-in-from-right-2 duration-300">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-gray-200 dark:border-gray-600 rounded px-1.5 py-0.5 bg-white dark:bg-gray-800 shadow-sm">
            Press Enter
          </span>
        </div>
      )}
    </form>
  );
}
