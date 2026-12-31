/* eslint-disable @next/next/no-img-element -- Fixed-size WebP assets preserve the reviewed layout. */
import type { Metadata } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./company.css";

// robots 를 따로 적지 않으면 기본 틀의 「index, follow」 가 자동 noindex 와 함께 나간다(코덱스 지적).
// 공유 정보도 따로 적는다. 안 적으면 첫 화면의 제목·주소·그림이 그대로 붙어, 없는 주소가 첫 화면처럼 보인다(제미나이 지적).
const nfTitle = "찾는 화면이 없습니다";
const nfDescription = "주소가 바뀌었거나 잘못 적힌 것 같습니다.";
export const metadata: Metadata = {
  title: `${nfTitle} | 하나알씨피에스`,
  description: nfDescription,
  robots: { index: false, follow: true },
  openGraph: { type: "website", siteName: "하나알씨피에스", locale: "ko_KR", title: nfTitle, description: nfDescription },
  twitter: { card: "summary", title: nfTitle, description: nfDescription },
};

// 없는 주소로 들어왔을 때 보이는 화면. 법 문서와 같은 틀을 쓴다.
export default function NotFound() {
  return (
    <div className="company-site">
      <a className="skip-link" href="#main">본문 바로가기</a>
      <header className="site-header">
        <div className="shell">
          <Link className="brand" href="/" prefetch={false}><img src="/renewal/assets/home-v3/symbol.webp" width="38" height="38" alt="" />하나알씨피에스</Link>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="legal shell">
        <h1>찾는 화면이 없습니다</h1>
        <p>주소가 바뀌었거나 잘못 적힌 것 같습니다.</p>
        <p><Link href="/" prefetch={false}>첫 화면으로 가기</Link></p>
      </main>
      <footer><div className="shell"><p>© 2026 주식회사 하나알씨피에스</p></div></footer>
    </div>
  );
}
