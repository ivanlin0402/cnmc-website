"use client";

import { useState } from "react";
import PortfolioNav from "./components/portfolio-nav";
import ThemeToggle from "./components/theme-toggle";
import { Terminal } from "lucide-react";

const translations = {
  en: {
    status: "AVAILABLE FOR Q2/Q3 ENGINEERING",
    subtitle: "DEVELOPER · PROGRAMMER · CREATOR",
    philosophyTag: "STMT // CORE_PHILOSOPHY",
    headline: "I'M A CODER.",
    philosophy: "MAINLY A GAME DEVELOPER. STILL STUDYING FURTHER ABOUT CODING",
    oss: "PRODUCTION OSS",
    sla: "SLA BENCHMARK",
    latency: "P95 LATENCY",
    section: "SECTION 01",
    works: "SELECTED WORKS",
    artifacts: "9 ARTIFACTS",
    capabilities: "CAPABILITIES",
    communications: "COMMUNICATIONS",
    ping: "PING SERVERS",
    pong: "PONG 200 OK (14ms)",
    overview: "OVERVIEW",
    projects: "PROJECTS",
    timeline: "TIMELINE",
    contact: "CONTACT",
  },
  tc: {
    status: "接受 Q2/Q3 工程合作預約",
    subtitle: "開發者 · 程式設計師 · 創作者",
    philosophyTag: "理念 // 核心思維",
    headline: "我是一名程式設計師。",
    philosophy: "主要為一位遊戲開發者，仍在深入學習程式設計。",
    oss: "生產級開源專案",
    sla: "服務可用性指標",
    latency: "P95 延遲響應",
    section: "第一章節",
    works: "精選作品",
    artifacts: "9 個項目",
    capabilities: "專業技能",
    communications: "聯絡方式",
    ping: "伺服器在線",
    pong: "在線響應 200 OK (14ms)",
    overview: "總覽",
    projects: "作品",
    timeline: "歷程",
    contact: "聯絡",
  },
} as const;

export default function Portfolio() {
  const [lang, setLang] = useState<"en" | "tc">("en");
  const [diagnostics, setDiagnostics] = useState(false);
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#13131a] text-[#e4e1eb]">
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[#2a2a36]/60 bg-[#13131a]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-12">
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold tracking-tight text-[#93c5fd]">林彥呈</span>
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">/ YEN CHENG</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-[#2a2a36] bg-[#0e0e14] p-0.5 text-xs">
              <button
                type="button"
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
                className={`cursor-pointer px-2.5 py-1 font-medium transition-colors ${lang === "en" ? "rounded-md border border-blue-500/30 bg-[#1e3a8a] text-white" : "text-[#918f9f] hover:text-[#e4e1eb]"}`}
              >EN</button>
              <button
                type="button"
                aria-pressed={lang === "tc"}
                onClick={() => setLang("tc")}
                className={`cursor-pointer px-2.5 py-1 font-medium transition-colors ${lang === "tc" ? "rounded-md border border-blue-500/30 bg-[#1e3a8a] text-white" : "text-[#918f9f] hover:text-[#e4e1eb]"}`}
              >繁中</button>
            </div>
            <div className="flex h-8 min-w-14 items-center justify-center rounded-md border border-blue-400/50 bg-blue-950 px-2 font-mono text-[10px] font-bold tracking-[0.12em] text-blue-300 shadow-[0_0_12px_rgba(96,165,250,0.12)]" aria-label="CNMC">
              CNMC
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-24 pt-16 md:px-12">
        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center gap-1.5 rounded border border-[#2a2a36] bg-[#1b1b22] px-2 py-1">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#c7c5d5]">{t.status}</span>
          </div>
          <span className="hidden text-[10px] font-semibold tracking-[0.08em] text-[#918f9f] sm:inline">LOC: TPE / UTC+8</span>
        </div>

        <section id="overview" className="py-4">
          <div className="mb-4">
            <div className="flex items-baseline gap-2">
              <h1 className="text-[36px] font-bold leading-[44px] tracking-[-0.02em] text-[#93c5fd]">林彥呈</h1>
              <span className="text-[12px] font-semibold tracking-[0.12em] text-[#918f9f]">LIN YEN CHENG</span>
            </div>
            <p className="text-[12px] uppercase leading-[18px] tracking-[0.08em] text-[#c7c5d5]">{t.subtitle}</p>
          </div>

          <div className="flex flex-col gap-2 border border-[#2a2a36] bg-[#1b1b22] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#918f9f]">{t.philosophyTag}</span>
              <button
                type="button"
                onClick={() => setDiagnostics((value) => !value)}
                aria-expanded={diagnostics}
                className="flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-blue-400 hover:text-blue-300"
              >
                <Terminal size={14} aria-hidden="true" />
                <span>{diagnostics ? "SYS_DIAG_ON" : "v2.6.0"}</span>
              </button>
            </div>
            <div className="text-[36px] font-bold leading-[44px] tracking-[-0.02em] text-[#93c5fd]">{t.headline}</div>
            <p className="text-[14px] leading-[22px] text-[#c7c5d5]">{t.philosophy}</p>
            {diagnostics && (
              <div className="mt-1 border border-[#2a2a36] bg-[#0e0e14] p-2 font-mono text-[11px] text-[#c7c5d5]">
                <div className="flex justify-between pb-1"><span className="text-[#918f9f]">&gt; STACK_STATUS</span><span className="font-semibold text-blue-400">100% HEALTHY</span></div>
                <div className="grid grid-cols-2 gap-2 text-[#918f9f]"><span>UPTIME: 99.98%</span><span>LATENCY: 18ms</span><span>MEMORY: OPTIMAL</span><span>LOC: ~140k shipped</span></div>
              </div>
            )}
          </div>
        </section>
        <section className="mt-6 flex flex-col gap-2 border border-[#2a2a36] bg-[#1b1b22] p-4">
          <div className="flex items-center justify-between"><span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">{t.capabilities}</span><span className="font-mono text-[10px] font-medium text-blue-400">SPEC_V4</span></div>
          <div className="flex flex-wrap gap-1.5">
            {["Systems Architecture", "TypeScript / Rust", "Distributed consensus", "Zero-overhead UI", "Performance Profiling"].map((item) => (
              <span key={item} className="border border-[#2a2a36] bg-[#1f1f26] px-2.5 py-1 font-mono text-[10px] text-[#c7c5d5]">{item}</span>
            ))}
          </div>
        </section>
      </main>

      <PortfolioNav />
    </div>
  );
}
