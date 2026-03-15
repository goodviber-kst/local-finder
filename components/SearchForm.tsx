'use client';

import { useState } from 'react';

interface SearchFormProps {
  onSearch: (keyword: string) => void;
  isLoading: boolean;
}

const QUICK_SEARCHES = [
  '위례 미용실',
  '강남 맛집',
  '홍대 카페',
  '판교 음식점',
  '잠실 네일샵',
  '성수 브런치',
];

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      onSearch(keyword.trim());
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="지역 + 업종을 입력하세요 (예: 위례 미용실, 강남 맛집)"
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-lg focus:border-green-500 focus:outline-none transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !keyword.trim()}
          className="px-8 py-3 bg-green-600 text-white rounded-xl text-lg font-semibold hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          {isLoading ? '검색 중...' : '🔍 검색'}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-sm text-gray-500 py-1">빠른 검색:</span>
        {QUICK_SEARCHES.map((q) => (
          <button
            key={q}
            onClick={() => {
              setKeyword(q);
              onSearch(q);
            }}
            disabled={isLoading}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-green-100 hover:text-green-700 transition-colors disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
