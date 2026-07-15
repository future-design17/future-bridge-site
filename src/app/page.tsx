"use client";

import Image from "next/image";
import { useEffect, type CSSProperties } from "react";

const services = [
  {
    title: "AI活用サポート",
    body: "ChatGPTなどの生成AIを、文章作成・資料作成・SNS投稿・業務相談に使える形へ整えます。",
  },
  {
    title: "業務フロー改善",
    body: "日々の作業を見える化し、ムダや属人化を減らす運用ルールと仕組みを一緒に作ります。",
  },
  {
    title: "データ管理・集計",
    body: "売上、顧客、予約、請求、アンケートなどのデータを整理し、使いやすく集計・加工します。",
  },
  {
    title: "ITツール導入支援",
    body: "Google Workspace、Notion、Canva、フォーム、予約導線などを事業に合わせて設計します。",
  },
];

const supportItems = [
  "Excel / Googleスプレッドシート改善",
  "請求書・顧客管理・売上管理の仕組み化",
  "AIを使った文章・投稿・資料作成の効率化",
  "問い合わせ・申込フォームの導線整備",
  "データ入力、集計、レポート作成の自動化",
  "小さなWebサイトやLPの運用サポート",
];

const visualCards = [
  {
    src: "/images/workflow-support.png",
    alt: "AIと業務フロー整理を表す明るいワークスペース画像",
    label: "Workflow Design",
    title: "業務を、見える形に整える。",
  },
  {
    src: "/images/data-automation.png",
    alt: "データ管理と集計自動化を表す洗練された画像",
    label: "Data & Automation",
    title: "数字を、判断に使える状態へ。",
  },
];

const ambientBubbles = [
  { className: "-left-10 top-[14%] h-28 w-28 md:h-40 md:w-40", delay: "0s", duration: "22s" },
  { className: "right-[6%] top-[10%] h-14 w-14 md:h-20 md:w-20", delay: "-4s", duration: "18s" },
  { className: "left-[18%] top-[36%] h-10 w-10 md:h-14 md:w-14", delay: "-10s", duration: "17s" },
  { className: "right-[14%] top-[42%] h-20 w-20 md:h-28 md:w-28", delay: "-13s", duration: "24s" },
  { className: "left-[7%] top-[72%] h-16 w-16 md:h-24 md:w-24", delay: "-8s", duration: "20s" },
  { className: "right-[24%] bottom-[8%] h-12 w-12 md:h-20 md:w-20", delay: "-16s", duration: "23s" },
];

const contactBubbles = [
  { className: "-left-12 top-4 h-32 w-32 md:h-48 md:w-48", delay: "-2s", duration: "16s" },
  { className: "left-[26%] top-2 h-16 w-16 md:h-24 md:w-24", delay: "-9s", duration: "14s" },
  { className: "left-[5%] top-[42%] h-20 w-20 md:h-32 md:w-32", delay: "-12s", duration: "17s" },
  { className: "left-[35%] top-[50%] h-14 w-14 md:h-20 md:w-20", delay: "-5s", duration: "13s" },
  { className: "left-[15%] bottom-4 h-24 w-24 md:h-36 md:w-36", delay: "-10s", duration: "18s" },
  { className: "left-[40%] bottom-12 h-16 w-16 md:h-24 md:w-24", delay: "-15s", duration: "15s" },
];

const revealBase = "opacity-0 translate-y-8 transition duration-700 ease-out will-change-transform";
const sectionLabelClass = "text-base font-extrabold uppercase tracking-[0.24em] text-[#167984] sm:text-lg";
const cardLabelClass = "text-sm font-extrabold uppercase tracking-[0.2em] text-[#167984] sm:text-base";
const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? ""}${path}`;

const socialLinks = [
  { name: "X", href: "#", icon: "x" },
  { name: "Instagram", href: "#", icon: "instagram" },
  { name: "YouTube", href: "#", icon: "youtube" },
];

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="16.7" cy="7.3" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
        <path
          d="M21 12s0-3.4-.44-5.02a2.7 2.7 0 0 0-1.9-1.9C16.98 4.64 12 4.64 12 4.64s-4.98 0-6.66.44a2.7 2.7 0 0 0-1.9 1.9C3 8.6 3 12 3 12s0 3.4.44 5.02a2.7 2.7 0 0 0 1.9 1.9c1.68.44 6.66.44 6.66.44s4.98 0 6.66-.44a2.7 2.7 0 0 0 1.9-1.9C21 15.4 21 12 21 12Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="m10.3 15.1 4.5-3.1-4.5-3.1v6.2Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m5 5 14 14M19 5 5 19" strokeLinecap="round" />
    </svg>
  );
}

function AmbientBubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[12] overflow-hidden opacity-45">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(159,212,208,.18),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(232,210,178,.15),transparent_26%),radial-gradient(circle_at_58%_76%,rgba(202,231,229,.13),transparent_28%)]" />
      {ambientBubbles.map((bubble, index) => (
        <span
          key={index}
          className={`ambient-bubble absolute ${bubble.className}`}
          style={{ "--float-delay": bubble.delay, "--float-duration": bubble.duration } as CSSProperties}
        />
      ))}
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => {
        target.classList.remove("opacity-0", "translate-y-8");
        target.classList.add("opacity-100", "translate-y-0");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target as HTMLElement;
          target.style.transitionDelay = target.dataset.delay ?? "0ms";
          target.classList.remove("opacity-0", "translate-y-8");
          target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -80px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fbf8f2] text-[#162033]">
      <AmbientBubbles />

      <section className="relative isolate z-10 min-h-screen overflow-hidden bg-[linear-gradient(135deg,#fffdf9_0%,#fbf8f2_45%,#eef9f7_100%)] px-6 py-6 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_22%,rgba(159,212,208,.24),transparent_28%),radial-gradient(circle_at_72%_68%,rgba(232,210,178,.22),transparent_30%)]" />

        <header className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#d8c7ad]/60 pb-5">
          <a href="#top" className="text-sm font-bold tracking-[0.24em] text-[#1d2b3f]">
            FUTURE BRIDGE
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-[#5c6470] md:flex">
            <a href="#services" className="transition hover:text-[#1d7b85]">Services</a>
            <a href="#about" className="transition hover:text-[#1d7b85]">About</a>
            <a href="#contact" className="transition hover:text-[#1d7b85]">Contact</a>
          </nav>
        </header>

        <div id="top" className="mx-auto grid max-w-7xl items-center gap-12 pb-16 pt-14 lg:min-h-[calc(100vh-92px)] lg:grid-cols-[0.9fr_1fr] lg:gap-8 lg:pt-0">
          <div data-reveal className={`${revealBase} max-w-[760px]`}>
            <p className="mb-5 inline-flex border border-[#a8d8d5] bg-white/75 px-5 py-2.5 text-sm font-extrabold uppercase tracking-[0.22em] text-[#287981] shadow-sm shadow-[#d9cbb8]/50 backdrop-blur">
              BUSINESS IMPROVEMENT / AI SUPPORT
            </p>
            <h1 className="max-w-[760px] text-[2.35rem] font-semibold leading-[1.16] tracking-normal text-[#172033] sm:text-[3rem] lg:text-[3.35rem]">
              <span className="block">小さな事業に、</span><span className="block whitespace-nowrap">頼れるITパートナーを。</span>
            </h1>
            <p className="mt-7 max-w-[620px] text-base leading-8 text-[#46505f] sm:text-lg sm:leading-9">
              Future Bridgeは、個人事業主・一人社長・女性起業家のための業務改善コンサルティングです。AI活用、データ管理、集計、ITまわりの実務まで、あきこが事業の現場に寄り添ってサポートします。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="inline-flex h-12 items-center justify-center bg-[#1d7b85] px-6 text-sm font-bold text-white shadow-lg shadow-[#9fd4d0]/40 transition hover:bg-[#172033]">
                相談してみる
              </a>
              <a href="#services" className="inline-flex h-12 items-center justify-center border border-[#bfae93] bg-white/65 px-6 text-sm font-bold text-[#172033] backdrop-blur transition hover:border-[#1d7b85] hover:text-[#1d7b85]">
                サービスを見る
              </a>
            </div>
          </div>

          <div data-reveal data-delay="120ms" className={`${revealBase} hidden lg:mt-6 lg:block`}>
            <div className="hero-visual relative ml-auto h-[368px] w-full max-w-[620px] overflow-hidden xl:max-w-[680px]">
              <Image
                src={assetPath("/images/future-bridge-hero-light.png")}
                alt="Future Bridgeの業務改善とAI活用を表す明るいビジュアル"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,255,255,.50),transparent_27%),linear-gradient(90deg,rgba(251,248,242,.42),rgba(251,248,242,.08)_32%,rgba(251,248,242,.18)_100%)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative z-10 bg-[#fffdf9]/92 px-6 py-24 backdrop-blur-sm sm:px-10 lg:px-16">
        <div data-reveal className={`${revealBase} mx-auto max-w-7xl`}>
          <div className="max-w-3xl">
            <p className={sectionLabelClass}>SERVICES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal text-[#172033] sm:text-5xl">ひとりで抱えている業務を、仕組みで前へ進める。</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <article key={service.title} data-reveal data-delay={`${index * 90}ms`} className={`${revealBase} group glass-panel p-6 transition hover:-translate-y-1 hover:border-[#9fd4d0] hover:shadow-xl`}>
                <div className="mb-5 h-1 w-10 bg-[#9fd4d0] transition group-hover:w-16" />
                <h3 className="text-xl font-semibold text-[#172033]">{service.title}</h3>
                <p className="mt-4 leading-8 text-[#566171]">{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-[#fffdf9]/92 px-6 pb-24 backdrop-blur-sm sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          {visualCards.map((card, index) => (
            <article key={card.src} data-reveal data-delay={`${index * 110}ms`} className={`${revealBase} group overflow-hidden border border-[#eadfce] bg-white shadow-xl shadow-[#e8ddd0]/50`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={assetPath(card.src)} alt={card.alt} fill className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="image-sheen absolute inset-0" />
              </div>
              <div className="p-6">
                <p className={cardLabelClass}>{card.label}</p>
                <h3 className="mt-3 text-2xl font-semibold text-[#172033]">{card.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative z-10 bg-[#f4eee4]/94 px-6 py-24 backdrop-blur-sm sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div data-reveal className={revealBase}>
            <p className={sectionLabelClass}>SUPPORT MENU</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal text-[#172033] sm:text-5xl">必要なところだけ、必要な深さで。</h2>
            <p className="mt-6 leading-8 text-[#566171]">
              単発相談から継続伴走まで、今の事業フェーズに合わせて支援します。ITが苦手でも、業務の現場で使える形になるまで丁寧に整えます。
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {supportItems.map((item, index) => (
              <div key={item} data-reveal data-delay={`${index * 70}ms`} className={`${revealBase} floating-panel border border-white/70 bg-white/78 px-5 py-4 font-semibold text-[#243047] shadow-sm shadow-[#d7c8b6]/40 backdrop-blur`}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 bg-[#fffdf9]/92 px-6 py-24 backdrop-blur-sm sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className={`${revealBase} max-w-3xl`}>
            <p className={sectionLabelClass}>APPROACH</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal text-[#172033] sm:text-5xl">事業の未来へ橋をかける。</h2>
            <p className="mt-6 leading-9 text-[#566171]">
              Future Bridgeは、難しいIT用語を並べるのではなく、日々の仕事が本当に楽になることを大切にします。現状の整理から、ツール選び、AI活用、データの整え方まで、実務目線で一つずつ形にします。
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["01", "見える化", "今の業務、情報、作業の流れを整理し、どこを軽くできるかを一緒に明確にします。"],
              ["02", "仕組み化", "スプレッドシート、フォーム、AI、管理ツールを使って、続けやすい運用へ整えます。"],
              ["03", "伴走", "一度作って終わりではなく、事業の変化に合わせて改善できる状態を目指します。"],
            ].map(([num, title, body], index) => (
              <article key={title} data-reveal data-delay={`${index * 100}ms`} className={`${revealBase} glass-panel p-6`}>
                <span className="inline-flex h-10 w-10 items-center justify-center border border-[#9fd4d0] bg-[#eaf8f6] text-base font-extrabold text-[#167984] shadow-sm shadow-[#d7c8b6]/30">{num}</span>
                <h3 className="mt-5 text-2xl font-semibold text-[#172033]">{title}</h3>
                <p className="mt-4 leading-8 text-[#566171]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 overflow-hidden bg-[linear-gradient(135deg,#fffdf9_0%,#f5ede2_48%,#eaf8f6_100%)] px-6 py-24 sm:px-10 lg:px-16">
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden opacity-90">
          {contactBubbles.map((bubble, index) => (
            <span
              key={index}
              className={`ambient-bubble contact-bubble absolute ${bubble.className}`}
              style={{ "--float-delay": bubble.delay, "--float-duration": bubble.duration, opacity: 0.86, borderColor: "rgba(255,255,255,0.95)", background: "radial-gradient(circle at 30% 26%, rgba(255,255,255,0.98), rgba(255,255,255,0.42) 30%, rgba(159,212,208,0.32) 66%, rgba(232,210,178,0.16) 100%)", boxShadow: "inset 14px 16px 32px rgba(255,255,255,0.54), inset -14px -18px 36px rgba(114,151,153,0.18), 0 26px 70px rgba(122,153,150,0.22)" } as CSSProperties}
            />
          ))}
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.9fr]">
          <div data-reveal className={revealBase}>
            <p className={sectionLabelClass}>CONTACT</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-normal text-[#172033] sm:text-5xl">まずは、今いちばん困っている業務から。</h2>
            <p className="mt-6 max-w-2xl leading-8 text-[#566171]">
              AIを使ってみたい、集計作業を減らしたい、管理表を整えたい、ITまわりを相談したい。小さな違和感からでも大丈夫です。
            </p>
            <a href="mailto:hello@example.com" className="mt-10 inline-flex h-12 items-center justify-center bg-[#1d7b85] px-7 text-sm font-bold text-white shadow-lg shadow-[#9fd4d0]/40 transition hover:bg-[#172033]">
              メールで相談する
            </a>
          </div>
          <div data-reveal data-delay="140ms" className={`${revealBase} floating-panel overflow-hidden border border-white/80 bg-white/70 shadow-2xl shadow-[#d7c8b6]/40 backdrop-blur`}>
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image src={assetPath("/images/consultation-bridge.png")} alt="初回相談とIT伴走をイメージした明るいビジュアル" fill className="object-cover transition duration-700 hover:scale-105" />
              <div className="image-sheen absolute inset-0" />
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#d8c7ad]/60 bg-[#fbf8f2]/95 px-6 py-10 backdrop-blur sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <a href="#top" className="text-sm font-bold tracking-[0.24em] text-[#1d2b3f]">
            FUTURE BRIDGE
          </a>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#d8c7ad]/80 bg-white/72 text-[#167984] shadow-sm shadow-[#d7c8b6]/30 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#9fd4d0] hover:bg-[#eaf8f6] hover:text-[#172033] hover:shadow-lg hover:shadow-[#9fd4d0]/35"
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}


















