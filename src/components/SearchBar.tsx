"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface Props {
  large?: boolean;
  initialQuery?: string;
}

export default function SearchBar({ large, initialQuery = "" }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-xl">
      <svg
        className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-4 text-text-tertiary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search apps..."
        className={`w-full rounded-xl border bg-white text-text-primary placeholder-text-tertiary outline-none transition-all focus:border-primary-400 focus:ring-2 focus:ring-primary-100 ${
          large
            ? "px-11 py-3.5 text-base shadow-lg shadow-black/5"
            : "px-10 py-2 text-sm shadow-sm"
        }`}
        style={{ borderColor: large ? "oklch(0.87 0 0)" : undefined }}
      />
      {large && (
        <button
          type="submit"
          className="absolute inset-y-1.5 right-1.5 cursor-pointer rounded-lg bg-primary-600 px-4 text-sm font-medium text-white transition-colors hover:bg-primary-700"
        >
          Search
        </button>
      )}
    </form>
  );
}
