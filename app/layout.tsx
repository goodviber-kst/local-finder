import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '동네탐색기 - 내 주변 맛집·미용실 리뷰 검색',
  description:
    '지역 키워드로 검색하면 주변 미용실, 음식점, 카페의 리뷰와 가격을 한눈에 비교할 수 있습니다.',
  keywords: ['맛집', '미용실', '리뷰', '가격비교', '네이버지도', '동네'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50">
        <div className="min-h-screen">
          <header className="bg-gradient-to-r from-green-700 via-emerald-700 to-teal-700 text-white py-8 shadow-lg">
            <div className="max-w-4xl mx-auto px-4">
              <h1 className="text-3xl font-bold mb-2">
                🗺️ 동네탐색기 - 내 주변 리뷰 검색
              </h1>
              <p className="text-green-100">
                지역 + 업종을 검색하면 리뷰, 가격, 위치를 한번에 비교!
              </p>
            </div>
          </header>

          <main className="max-w-4xl mx-auto px-4 py-12">{children}</main>

          <footer className="bg-gray-800 text-gray-300 py-8 mt-16">
            <div className="max-w-4xl mx-auto px-4 text-center text-sm">
              <p>데이터 출처: 네이버 지도. 참고용이며, 정확한 정보는 직접 확인하세요.</p>
              <p className="mt-2 opacity-75">© 2026 동네탐색기</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
