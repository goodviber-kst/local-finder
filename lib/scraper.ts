import { PlaceItem, SearchResult } from './types';

// Naver Search API (공식) - https://developers.naver.com/docs/serviceapi/search/local/local.md
const NAVER_LOCAL_API = 'https://openapi.naver.com/v1/search/local.json';

interface NaverLocalItem {
  title: string;
  link: string;
  category: string;
  description: string;
  telephone: string;
  address: string;
  roadAddress: string;
  mapx: string;
  mapy: string;
}

interface NaverLocalResponse {
  lastBuildDate: string;
  total: number;
  start: number;
  display: number;
  items: NaverLocalItem[];
}

function stripHtml(str: string): string {
  return str.replace(/<\/?b>/g, '').replace(/<[^>]*>/g, '');
}

export async function searchPlaces(keyword: string): Promise<SearchResult> {
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      'NAVER_CLIENT_ID와 NAVER_CLIENT_SECRET 환경변수를 설정해주세요.'
    );
  }

  const url = `${NAVER_LOCAL_API}?query=${encodeURIComponent(keyword)}&display=20&sort=comment`;

  const response = await fetch(url, {
    headers: {
      'X-Naver-Client-Id': clientId,
      'X-Naver-Client-Secret': clientSecret,
    },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    const text = await response.text();
    console.error('Naver API error:', response.status, text);
    throw new Error(`네이버 API 오류 (${response.status})`);
  }

  const data: NaverLocalResponse = await response.json();

  const places: PlaceItem[] = data.items.map((item) => ({
    name: stripHtml(item.title),
    category: item.category,
    address: item.roadAddress || item.address,
    rating: '',
    reviewCount: '',
    priceInfo: '',
    imageUrl: '',
    naverUrl: item.link,
    tags: item.category.split('>').map((t) => t.trim()),
  }));

  return {
    keyword,
    totalCount: data.total,
    places,
    searchedAt: new Date().toISOString(),
  };
}
