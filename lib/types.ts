export interface SearchInput {
  keyword: string; // e.g. "위례 미용실", "강남 맛집"
  category: '미용실' | '음식점' | '카페' | '전체';
}

export interface PlaceItem {
  name: string;
  category: string;
  address: string;
  rating: string;
  reviewCount: string;
  priceInfo: string;
  imageUrl: string;
  naverUrl: string;
  tags: string[];
}

export interface SearchResult {
  keyword: string;
  totalCount: number;
  places: PlaceItem[];
  searchedAt: string;
}
