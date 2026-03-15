'use client';

import { SearchResult } from '@/lib/types';
import PlaceCard from './PlaceCard';

interface SearchResultsProps {
  result: SearchResult | null;
  isLoading: boolean;
  error: string | null;
}

export default function SearchResults({
  result,
  isLoading,
  error,
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-green-500 border-t-transparent" />
        <p className="mt-4 text-gray-500 text-lg">네이버 지도에서 검색 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-600 text-lg">❌ {error}</p>
        <p className="text-red-400 text-sm mt-2">
          다른 검색어로 다시 시도해 주세요.
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-4">🗺️</p>
        <p className="text-xl">지역과 업종을 검색해 보세요</p>
        <p className="text-sm mt-2">
          예: &quot;위례 미용실&quot;, &quot;강남 맛집&quot;, &quot;판교 카페&quot;
        </p>
      </div>
    );
  }

  if (result.places.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-4">😢</p>
        <p className="text-xl">
          &quot;{result.keyword}&quot; 검색 결과가 없습니다
        </p>
        <p className="text-sm mt-2">다른 키워드로 검색해 보세요.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">
          &quot;{result.keyword}&quot; 검색 결과
        </h2>
        <span className="text-sm text-gray-500">
          총 {result.totalCount.toLocaleString()}개 중 {result.places.length}개
          표시
        </span>
      </div>

      <div className="space-y-3">
        {result.places.map((place, i) => (
          <PlaceCard key={`${place.name}-${i}`} place={place} index={i} />
        ))}
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        데이터 출처: 네이버 지도 · 검색 시간:{' '}
        {new Date(result.searchedAt).toLocaleString('ko-KR')}
      </p>
    </div>
  );
}
