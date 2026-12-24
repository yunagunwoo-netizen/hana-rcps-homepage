/* eslint-disable @next/next/no-img-element -- Fixed-size WebP assets preserve the reviewed layout. */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./company.css";

const title = "하나알씨피에스 — 가족의 하루에 필요한 앱";
const description = "핑, 댕이톡, 뚜방방, 뚜방워즈, 북퀘스트, 아이코치. 하나알씨피에스(하나RCPS)는 가족이 이어지고 아이가 자라는 앱을 만듭니다.";
const ogImage = { url: "/renewal/assets/home-v2/og.png", width: 1200, height: 630, alt: "하이파이브하는 두부와 절미, 가족의 하루에 필요한 앱을 만듭니다" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://hanarcps.com/" },
  openGraph: { type: "website", url: "https://hanarcps.com/", siteName: "하나알씨피에스", locale: "ko_KR", title, description, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

const asset = "/renewal/assets/home-v2";
const email = "help@ping.ai.kr";

type App = {
  name: string;
  line: string;
  image: string;
  /** 두 마리가 함께 나오는 그림은 옆 카드에 가리지 않게 조금 작게 놓는다. */
  pair?: boolean;
  href?: string;
  testing?: boolean;
  /** 실제 화면이 아니라 기능을 설명하는 예시 그림. */
  example: ReactNode;
};

const familyApps: App[] = [
  {
    name: "핑", line: "사진 한 장으로 나누는 가족의 하루", image: "ping", href: "https://ping.ai.kr/",
    example: <><b>오늘의 핑</b><span className="photos">{["fam", "dad", "kid"].map((name) => <img key={name} src={`${asset}/ping-photo-${name}.webp`} width="200" height="250" alt="" loading="lazy" decoding="async" />)}</span><span className="row on">모두 올렸어요!</span></>,
  },
  {
    name: "댕이톡", line: "우리 가족과 강아지만 있는 메신저", image: "dangitalk", pair: true, href: "https://talk.ping.ai.kr/about",
    example: <><b>우리 가족 방</b><span className="row">산책 갈 사람?</span><span className="row on mine">저요!</span><span className="row">7시에 만나요</span></>,
  },
];

const kidApps: App[] = [
  {
    name: "뚜방방", line: "숙제 사진을 채점하고 다시 풀게 돕는 수학", image: "ddubangbang",
    example: <><b>오늘 숙제</b><span className="row split">8 + 9 = 17<i>맞음</i></span><span className="row split">4 × 5 = 20<i>맞음</i></span><span className="row split on">15 ÷ 3 = 7<i>다시</i></span></>,
  },
  {
    name: "뚜방워즈", line: "강아지에게 가르치며 배우는 영어 단어", image: "words",
    example: <><b>able은 무슨 뜻이야?</b><span className="row">하기 싫은</span><span className="row on">할 수 있는</span><span className="row">준비가 된</span></>,
  },
  {
    name: "북퀘스트", line: "AI 친구와 읽고 토론하는 독서 모험", image: "bookquest", pair: true, href: "https://bookquest.co.kr",
    example: <><b>오늘의 토론</b><span className="row">토끼는 왜 낮잠을 잤을까?</span><span className="row on">이길 줄 알았으니까!</span></>,
  },
  {
    name: "아이코치", line: "휴대폰으로 찍은 야구 폼을 살펴보는 AI 코치", image: "icoach", pair: true, href: "https://icoach.ai.kr", testing: true,
    example: <><b>투구 폼 살펴보기</b>{[["중심 잡기", 84], ["팔 높이", 62], ["마무리", 74]].map(([label, value]) => <span className="meter" key={label}>{label}<span><span style={{ width: `${value}%` }} /></span></span>)}</>,
  },
];

function AppCard({ app }: { app: App }) {
  return (
    <article>
      <div className={`tile${app.pair ? " pair" : ""}`} aria-hidden="true">
        <img className="mascot" src={`${asset}/${app.image}.webp`} width="512" height="512" alt="" loading="lazy" decoding="async" />
        <div className="example">{app.example}</div>
      </div>
      <div className="app-meta">
        <h3>{app.name}{app.testing && <>{" "}<span>테스트 중</span></>}</h3>
        <p>{app.line}</p>
        {app.href
          ? <a className="button" href={app.href} aria-label={`${app.name}${app.testing ? " (테스트 중)" : ""} 만나보기`}>만나보기</a>
          : <span className="button waiting">준비 중</span>}
      </div>
    </article>
  );
}

const facts = [
  ["회사명", "주식회사 하나알씨피에스"],
  ["대표", "이지원"],
  ["사업자등록번호", "276-86-03082"],
  ["통신판매업", "2026-수원영통-1022"],
  ["주소", "경기도 수원시 영통구 광교중앙로248번길 7-3, 3층 16호"],
];

const policies = [
  { name: "핑", base: "https://ping.ai.kr" },
  { name: "댕이톡", base: "https://talk.ping.ai.kr" },
];

export default function Home() {
  return (
    <div className="company-site" id="top">
      <a className="skip-link" href="#main">본문 바로가기</a>
      <header className="site-header">
        <div className="shell">
          <a className="brand" href="#top"><img src="/renewal/assets/company-logo.webp" width="34" height="34" alt="" />하나알씨피에스</a>
          <nav aria-label="주 메뉴"><a href="#family">가족 앱</a><a href="#kids">아이 앱</a><a href="#about">회사</a><a href="#contact">문의</a></nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="shell">
            <div>
              <h1>가족의 하루에 필요한 앱을 만듭니다</h1>
              <p>안부를 나누고, 함께 이야기하고, 아이가 배우고 자라는 시간. 두부와 절미가 여섯 가지 앱을 안내합니다.</p>
              <a className="button" href="#family">앱 둘러보기</a>
            </div>
            <div className="hero-art"><img src={`${asset}/hero.webp`} width="512" height="512" alt="뛰어올라 하이파이브하는 두부와 절미" fetchPriority="high" /></div>
          </div>
        </section>
        <section className="group" id="family" aria-labelledby="family-title">
          <div className="shell">
            <h2 id="family-title">가족이 이어지는 앱</h2>
            <p>떨어져 있어도 서로의 하루를 알 수 있게 돕습니다.</p>
            <div className="apps">{familyApps.map((app) => <AppCard app={app} key={app.name} />)}</div>
            <p className="note">앱 화면은 기능을 쉽게 보여 드리려고 그린 예시입니다.</p>
          </div>
        </section>
        <section className="group" id="kids" aria-labelledby="kids-title">
          <div className="shell">
            <h2 id="kids-title">아이가 자라는 앱</h2>
            <p>북퀘스트와 아이코치를 먼저 만날 수 있고, 뚜방방과 뚜방워즈는 준비하고 있습니다.</p>
            <div className="apps">{kidApps.map((app) => <AppCard app={app} key={app.name} />)}</div>
            <p className="note">앱 화면은 기능을 쉽게 보여 드리려고 그린 예시입니다.</p>
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="shell">
            <div id="contact">
              <h2 id="about-title">작은 회사가 직접 기획하고 만듭니다</h2>
              <p>궁금한 점이나 함께할 일이 있다면 편하게 알려 주세요.</p>
              <a className="button" href={`mailto:${email}`}>{email}</a>
            </div>
            <dl>
              {facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
              <div><dt>전화</dt><dd><a href="tel:031-344-0808">031-344-0808</a></dd></div>
            </dl>
          </div>
        </section>
      </main>
      <footer>
        <div className="shell">
          <ul aria-label="앱별 약관과 개인정보처리방침">
            {policies.map(({ name, base }) => (
              <li key={name}>{name} <a href={`${base}/terms.html`} aria-label={`${name} 이용약관`}>이용약관</a> <a href={`${base}/privacy.html`} aria-label={`${name} 개인정보처리방침`}>개인정보처리방침</a></li>
            ))}
          </ul>
          <p>© 2026 주식회사 하나알씨피에스</p>
        </div>
      </footer>
    </div>
  );
}
