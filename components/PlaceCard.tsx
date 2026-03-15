'use client';

import { PlaceItem } from '@/lib/types';

interface PlaceCardProps {
  place: PlaceItem;
  index: number;
}

export default function PlaceCard({ place, index }: PlaceCardProps) {
  const reviewNum = parseInt(place.reviewCount, 10) || 0;

  return (
    <a
      href={place.naverUrl || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
    >
      <div className="flex">
        {/* Image */}
        <div className="w-32 h-32 flex-shrink-0 bg-gray-200 relative">
          {place.imageUrl ? (
            <img
              src={place.imageUrl}
              alt={place.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-3xl text-gray-400">
              {place.category.includes('음식') || place.category.includes('식당')
                ? '🍽️'
                : place.category.includes('미용') || place.category.includes('헤어')
                ? '💇'
                : place.category.includes('카페') || place.category.includes('커피')
                ? '☕'
                : '📍'}
            </div>
          )}
          <span className="absolute top-1 left-1 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
            {index + 1}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 p-4 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-lg text-gray-900 truncate">
              {place.name}
            </h3>
            {reviewNum > 0 && (
              <span className="flex-shrink-0 text-sm text-green-600 font-medium">
                리뷰 {reviewNum.toLocaleString()}
              </span>
            )}
          </div>

          <p className="text-sm text-gray-500 mt-0.5">{place.category}</p>
          <p className="text-sm text-gray-600 mt-1 truncate">{place.address}</p>

          {place.priceInfo && (
            <p className="text-sm text-orange-600 mt-2 font-medium truncate">
              💰 {place.priceInfo}
            </p>
          )}
        </div>
      </div>
    </a>
  );
}
