/* eslint-disable @next/next/no-img-element -- Fixed-size WebP assets preserve the reviewed layout. */
import type { Metadata } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./company.css";

/** 약관과 처리방침을 처음 알리는 날. 공개하는 날로 맞춘다. */
export const EFFECTIVE = "2026년 12월 26일";
/** 전부터 쓰던 이용자에게 새 약관을 적용하는 날. 알린 날에서 30일 넘게 뒤로 둔다. */
export const EXISTING = "2027년 1월 26일";
export const company = "주식회사 하나알씨피에스";

// 주소를 공유할 때 보이는 그림. 첫 화면과 같은 회사 그림을 쓴다.
const shareImage = { url: "/renewal/assets/home-v3/share.png", width: 1200, height: 630, alt: "하나알씨피에스" };

export const legalMeta = (title: string, description: string, path: string): Metadata => ({
  title: `${title} | 하나알씨피에스`,
  description,
  alternates: { canonical: `https://hanarcps.com${path}` },
  openGraph: { type: "article", url: `https://hanarcps.com${path}`, siteName: "하나알씨피에스", locale: "ko_KR", title, description, images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
});

export function Table({ label, head, rows }: { label: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <table aria-label={label}>
      <thead><tr>{head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((row, r) => <tr key={r}>{row.map((cell, i) => <td key={i} data-label={head[i]}>{cell}</td>)}</tr>)}</tbody>
    </table>
  );
}

export const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>;

export const Google = ({ where }: { where: string }) => (
  <>Google LLC<br />{where}<br /><Out href="https://support.google.com/policies/contact/general_privacy_form">support.google.com 개인정보 문의</Out></>
);

export const termsDate = `시행일 ${EFFECTIVE} (전부터 쓰던 분은 ${EXISTING})`;

export function Contact({ title }: { title: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{company} 고객지원</p>
      <ul>
        <li>전화 <a href="tel:031-344-0808">031-344-0808</a></li>
        <li>메일 <a href="mailto:help@ping.ai.kr">help@ping.ai.kr</a></li>
        <li>주소 경기도 수원시 영통구 광교중앙로248번길 7-3, 3층 16호</li>
      </ul>
    </section>
  );
}

export function Help() {
  return (
    <ul>
      <li>개인정보 분쟁조정위원회: 1833-6972, <Out href="https://www.kopico.go.kr">www.kopico.go.kr</Out></li>
      <li>개인정보침해 신고센터: 국번 없이 118, <Out href="https://privacy.kisa.or.kr">privacy.kisa.or.kr</Out></li>
    </ul>
  );
}

const pages = {
  아이코치: [["이용약관", "/icoach/terms"], ["개인정보처리방침", "/icoach/privacy"]],
  북퀘스트: [["이용약관", "/bookquest/terms"], ["개인정보처리방침", "/bookquest/privacy"]],
};

export function Legal({ app, title, date, children }: { app: keyof typeof pages; title: string; date?: string; children: React.ReactNode }) {
  return (
    <div className="company-site">
      <a className="skip-link" href="#main">본문 바로가기</a>
      <header className="site-header">
        <div className="shell">
          <Link className="brand" href="/" prefetch={false}><img src="/renewal/assets/home-v3/symbol.webp" width="38" height="38" alt="" />하나알씨피에스</Link>
          <nav aria-label={`${app} 문서`}>{pages[app].map(([name, href]) => <a href={href} key={href}>{name}</a>)}</nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="legal shell">
        <h1>{title}</h1>
        <p className="date">{date ?? `시행일 ${EFFECTIVE}`}</p>
        {children}
      </main>
      <footer><div className="shell"><p>© 2026 {company}</p></div></footer>
    </div>
  );
}
