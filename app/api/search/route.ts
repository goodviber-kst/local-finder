import { NextRequest, NextResponse } from 'next/server';
import { searchPlaces } from '@/lib/scraper';

export async function GET(request: NextRequest) {
  const keyword = request.nextUrl.searchParams.get('keyword');

  if (!keyword || keyword.trim().length === 0) {
    return NextResponse.json(
      { error: '검색어를 입력해주세요.' },
      { status: 400 }
    );
  }

  const result = await searchPlaces(keyword.trim());
  return NextResponse.json(result);
}
