/* eslint-disable @next/next/no-img-element -- Fixed-size WebP assets preserve the reviewed layout. */
import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./company.css";

const title = "하나알씨피에스 — 가족의 생활과 아이의 배움을 돕는 앱";
const description = "핑, 댕이톡, 뚜방방, 뚜방워즈, 북퀘스트, 아이코치. 하나알씨피에스(하나RCPS)는 가족 소통과 학습, 운동을 위한 앱을 직접 기획하고 개발합니다.";
const ogImage = { url: "/renewal/assets/home-v3/share.png", width: 1200, height: 630, alt: "하나알씨피에스, 가족의 생활과 아이의 배움을 돕는 앱" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://hanarcps.com/" },
  openGraph: { type: "website", url: "https://hanarcps.com/", siteName: "하나알씨피에스", locale: "ko_KR", title, description, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

// 앱 화면은 여섯 앱에서 찍은 실제 화면이다. 원본과 다시 찍는 방법은 design/home-v3 에 있다.
const asset = "/renewal/assets/home-v3";
const email = "help@ping.ai.kr";

type App = {
  name: string;
  kind: string;
  line: string;
  image: string;
  /** 두 화면(image, image-2)이 각각 무엇인지. */
  alts: [string, string];
  href?: string;
  status?: "준비 중" | "테스트 중";
};

const apps: App[] = [
  { name: "핑", kind: "가족 안부", line: "하루 한 장, 사진으로 가족의 안부를 나눕니다.", image: "ping", href: "https://ping.ai.kr/", alts: ["핑의 오늘 화면. 가족이 올린 사진이 모여 있다", "핑의 강아지 방 화면"] },
  { name: "댕이톡", kind: "가족 메신저", line: "가족끼리만 쓰는 대화방에서 이야기하고 강아지도 함께 돌봅니다.", image: "dang", href: "https://talk.ping.ai.kr/about", alts: ["댕이톡 가족 방의 대화 화면", "댕이톡에서 오늘 강아지 돌보기를 나누는 화면"] },
  { name: "뚜방방", kind: "수학 숙제", line: "사진으로 찍은 숙제를 채점하고 틀린 문제를 다시 풀도록 돕습니다.", image: "math", status: "준비 중", alts: ["뚜방방의 오늘 숙제 화면", "뚜방방의 채점 결과와 다시 풀 문제 화면"] },
  { name: "뚜방워즈", kind: "영어 단어", line: "캐릭터에게 가르치면서 영어 단어를 익힙니다.", image: "word", status: "준비 중", alts: ["뚜방워즈의 캐릭터 방 화면", "뚜방워즈의 단어 뜻 고르기 화면"] },
  { name: "북퀘스트", kind: "독서와 토론", line: "책을 읽고 토론하며 생각을 키웁니다.", image: "book", href: "https://bookquest.co.kr", alts: ["북퀘스트에서 책 이야기를 시작하는 화면", "북퀘스트의 토론 배틀 화면"] },
  { name: "아이코치", kind: "야구 훈련", line: "휴대폰으로 찍은 야구 폼을 AI로 살펴봅니다.", image: "coach", href: "https://icoach.ai.kr", status: "테스트 중", alts: ["아이코치의 투구 분석 점수와 조언 화면", "아이코치의 또래 비교 화면"] },
];

function Phone({ name, alt, sizes, eager }: { name: string; alt: string; sizes: string; eager?: boolean }) {
  return <img className="phone" src={`${asset}/app-${name}.webp`} srcSet={`${asset}/app-${name}-small.webp 414w, ${asset}/app-${name}.webp 828w`} sizes={sizes} width="828" height="1674" alt={alt} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />;
}

const tileSizes = "(max-width: 600px) 64vw, (max-width: 900px) 34vw, 220px";
const heroSizes = "(max-width: 600px) 56vw, (max-width: 1100px) 32vw, 270px";

function AppCard({ app }: { app: App }) {
  return (
    <article>
      <div className="tile">
        <Phone name={app.image} alt={app.alts[0]} sizes={tileSizes} />
        <Phone name={`${app.image}-2`} alt={app.alts[1]} sizes={tileSizes} />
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
  { name: "핑", terms: "https://ping.ai.kr/terms.html", privacy: "https://ping.ai.kr/privacy.html" },
  { name: "댕이톡", terms: "https://talk.ping.ai.kr/terms.html", privacy: "https://talk.ping.ai.kr/privacy.html" },
  { name: "아이코치", terms: "/icoach/terms", privacy: "/icoach/privacy" },
  { name: "북퀘스트", terms: "/bookquest/terms", privacy: "/bookquest/privacy" },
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
                <Phone name="book" alt="북퀘스트에서 책 이야기를 시작하는 화면" sizes={heroSizes} eager />
                <Phone name="ping" alt="핑의 오늘 화면. 가족이 올린 사진이 모여 있다" sizes={heroSizes} eager />
                <Phone name="coach" alt="아이코치의 투구 분석 점수와 조언 화면" sizes={heroSizes} eager />
              </div>
              <figcaption>북퀘스트, 핑, 아이코치(테스트 중)의 실제 화면이며 내용은 예시입니다.</figcaption>
            </figure>
          </div>
        </section>
        <section className="services" id="apps" aria-labelledby="apps-title">
          <div className="shell">
            <h2 id="apps-title">여섯 가지 서비스</h2>
            <p>네 가지는 지금 만나볼 수 있고, 두 가지는 준비하고 있습니다.</p>
            <div className="apps">{apps.map((app) => <AppCard app={app} key={app.name} />)}</div>
            <p className="note">모두 실제 앱 화면이며, 화면 속 이름과 사진, 대화, 기록은 예시입니다. 준비 중이거나 테스트 중인 앱의 화면은 바뀔 수 있습니다.</p>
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
            {policies.map(({ name, terms, privacy }) => (
              <li key={name}>{name} <a href={terms} aria-label={`${name} 이용약관`}>이용약관</a> <a href={privacy} aria-label={`${name} 개인정보처리방침`}>개인정보처리방침</a></li>
            ))}
          </ul>
          <p><a className="more" href="/icoach/notice">아이코치 개인정보 노출 안내</a></p>
          <p>© 2026 주식회사 하나알씨피에스</p>
        </div>
      </footer>
    </div>
  );
}
