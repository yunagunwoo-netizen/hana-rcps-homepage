/* eslint-disable @next/next/no-img-element -- Fixed-size WebP assets preserve the reviewed layout. */
import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./company.css";

const title = "하나알씨피에스 — 가족의 생활과 아이의 배움을 돕는 앱";
const description = "핑, 댕이톡, 뚜방방, 뚜방워즈, 북퀘스트, 아이코치. 하나알씨피에스(하나RCPS)는 가족 소통과 학습, 운동을 위한 앱을 직접 기획하고 개발합니다.";
const ogImage = { url: "/renewal/assets/home-v3/og.png", width: 1200, height: 630, alt: "하나알씨피에스, 가족의 생활과 아이의 배움을 돕는 앱" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://hanarcps.com/" },
  openGraph: { type: "website", url: "https://hanarcps.com/", siteName: "하나알씨피에스", locale: "ko_KR", title, description, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

// 앱 화면 그림의 원본과 다시 만드는 방법은 design/home-v3 에 있다.
const asset = "/renewal/assets/home-v3";
const email = "help@ping.ai.kr";

type App = {
  name: string;
  kind: string;
  line: string;
  image: string;
  /** 옆에 크게 보여 주는 판의 세로 길이(가로 624 기준). */
  detailHeight: number;
  alt: string;
  href?: string;
  status?: "준비 중" | "테스트 중";
};

const apps: App[] = [
  { name: "핑", kind: "가족 안부", line: "하루 한 장, 사진으로 가족의 안부를 나눕니다.", image: "ping", detailHeight: 620, href: "https://ping.ai.kr/", alt: "핑 화면 예시. 가족이 오늘 올린 사진과 사진이 모인 달력" },
  { name: "댕이톡", kind: "가족 메신저", line: "가족끼리만 쓰는 대화방에서 이야기하고 약속을 잡습니다.", image: "dang", detailHeight: 566, href: "https://talk.ping.ai.kr/about", alt: "댕이톡 화면 예시. 가족 대화방과 저녁 산책 약속" },
  { name: "뚜방방", kind: "수학 숙제", line: "사진으로 찍은 숙제를 채점하고 틀린 문제를 다시 풀도록 돕습니다.", image: "math", detailHeight: 812, status: "준비 중", alt: "뚜방방 화면 예시. 채점한 숙제와 틀린 문제 풀이" },
  { name: "뚜방워즈", kind: "영어 단어", line: "캐릭터에게 가르치면서 영어 단어를 익힙니다.", image: "word", detailHeight: 790, status: "준비 중", alt: "뚜방워즈 화면 예시. 오늘의 단어와 가르친 단어 목록" },
  { name: "북퀘스트", kind: "독서와 토론", line: "책을 읽고 AI와 생각을 주고받습니다.", image: "book", detailHeight: 610, href: "https://bookquest.co.kr", alt: "북퀘스트 화면 예시. 책 토론과 내 생각 정리" },
  { name: "아이코치", kind: "야구 훈련", line: "휴대폰으로 찍은 야구 폼을 AI로 살펴봅니다.", image: "coach", detailHeight: 618, href: "https://icoach.ai.kr", status: "테스트 중", alt: "아이코치 화면 예시. 투구 폼의 관절 위치와 각도 변화" },
];

function AppCard({ app }: { app: App }) {
  return (
    <article>
      <div className="tile">
        <img className="phone" src={`${asset}/${app.image}.webp`} width="768" height="1626" alt={app.alt} loading="lazy" decoding="async" />
        <img className="detail" src={`${asset}/${app.image}-detail.webp`} width="624" height={app.detailHeight} alt="" loading="lazy" decoding="async" />
      </div>
      <h3>{app.name} <span>{app.kind}</span>{app.status && <>{" "}<small>{app.status}</small></>}</h3>
      <p>{app.line}</p>
      {app.href && <a className="more" href={app.href} aria-label={`${app.name}${app.status ? ` (${app.status})` : ""} 자세히 보기`}>자세히 보기</a>}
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
          <a className="brand" href="#top"><img src={`${asset}/symbol.webp`} width="38" height="38" alt="" />하나알씨피에스</a>
          <nav aria-label="주 메뉴"><a href="#apps">서비스</a><a href="#about">회사</a><a href="#contact">문의</a></nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="shell">
            <div className="hero-text">
              <h1>가족의 생활과 아이의 배움을 돕는 앱</h1>
              <p>하나알씨피에스는 가족 소통과 학습, 운동을 위한 앱 여섯 가지를 직접 기획하고 개발합니다.</p>
              <a className="button" href="#apps">서비스 보기</a>
            </div>
            <figure>
              <div className="devices">
                <img className="tablet" src={`${asset}/tablet.webp`} srcSet={`${asset}/tablet-small.webp 960w, ${asset}/tablet.webp 1680w`} sizes="(max-width: 600px) calc(172vw - 69px), (max-width: 1100px) calc(88vw - 35px), 840px" width="1680" height="1204" alt="투구 폼을 관절과 각도로 살펴보는 아이코치 화면 예시" fetchPriority="high" />
                <img className="phone" src={`${asset}/ping.webp`} width="768" height="1626" alt="가족이 오늘 올린 사진을 보는 핑 화면 예시" />
              </div>
              <figcaption>아이코치(테스트 중)와 핑의 예시 화면입니다.</figcaption>
            </figure>
          </div>
        </section>
        <section className="services" id="apps" aria-labelledby="apps-title">
          <div className="shell">
            <h2 id="apps-title">여섯 가지 서비스</h2>
            <p>네 가지는 지금 만나볼 수 있고, 두 가지는 준비하고 있습니다.</p>
            <div className="apps">{apps.map((app) => <AppCard app={app} key={app.name} />)}</div>
            <p className="note">앱 화면은 기능을 설명하기 위해 만든 예시로, 실제 화면과 다를 수 있습니다.</p>
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="shell">
            <div id="contact">
              <h2 id="about-title">기획부터 운영까지 직접 합니다</h2>
              <p>서비스 이용과 제휴 문의를 메일로 받습니다.</p>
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
