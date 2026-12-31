import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://hanarcps.com"),
  title: "하나알씨피에스 — 가족의 생활과 아이의 배움을 돕는 앱",
  description: "핑, 댕이톡, 뚜방방, 뚜방워즈, 북퀘스트, 아이코치. 하나알씨피에스(하나RCPS)는 가족 소통과 학습, 운동을 위한 앱을 직접 기획하고 개발합니다.",
  robots: { index: true, follow: true },
  // 메타(페이스북) 비즈니스 도메인 확인용. 지우면 확인이 풀릴 수 있다.
  verification: { other: { "facebook-domain-verification": "2vxrhksowo7oq8l4biu6ouxtbmd35k" } },
  openGraph: {
    type: "website", url: "https://hanarcps.com/", siteName: "하나알씨피에스",
    title: "하나알씨피에스 — 가족의 생활과 아이의 배움을 돕는 앱",
    description: "핑, 댕이톡, 뚜방방, 뚜방워즈, 북퀘스트, 아이코치. 가족 소통과 학습, 운동을 위한 앱을 직접 기획하고 개발합니다.",
    locale: "ko_KR", images: [{ url: "/renewal/assets/home-v3/share.png", width: 1200, height: 630, alt: "하나알씨피에스, 가족의 생활과 아이의 배움을 돕는 앱" }],
  },
  twitter: {
    card: "summary_large_image", title: "하나알씨피에스 — 가족의 생활과 아이의 배움을 돕는 앱",
    description: "핑, 댕이톡, 뚜방방, 뚜방워즈, 북퀘스트, 아이코치. 가족 소통과 학습, 운동을 위한 앱을 직접 기획하고 개발합니다.", images: ["/renewal/assets/home-v3/share.png"],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
