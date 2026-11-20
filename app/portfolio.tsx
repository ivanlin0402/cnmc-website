"use client";

import { useState } from "react";
import PortfolioNav from "./components/portfolio-nav";
import { ArrowUpRight, Code2, Mail, PersonStanding, Terminal } from "lucide-react";

const translations = {
  en: {
    status: "AVAILABLE FOR Q2/Q3 ENGINEERING",
    subtitle: "DEVELOPER · PROGRAMMER · CREATOR",
    philosophyTag: "STMT // CORE_PHILOSOPHY",
    headline: "I'M A CODER.",
    philosophy: "Designing performant distributed systems, crisp developer tooling, and mathematically restrained user experiences.",
    oss: "PRODUCTION OSS",
    sla: "SLA BENCHMARK",
    latency: "P95 LATENCY",
    section: "SECTION 01",
    works: "SELECTED WORKS",
    artifacts: "8 ARTIFACTS",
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
    philosophy: "專注於高性能分散式系統架構、極簡工程開發工具，與純粹理性的使用者體驗。",
    oss: "生產級開源專案",
    sla: "服務可用性指標",
    latency: "P95 延遲響應",
    section: "第一章節",
    works: "精選作品",
    artifacts: "8 個項目",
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

const projects = [
  ["01", "CORE", "Signal Mesh", "TYPE-RUST"],
  ["02", "SYSTEM", "Edge Runtime", "WASM"],
  ["03", "DATA", "Vector Store", "POSTGRES"],
  ["04", "DEVEX", "Forge CLI", "NODE.JS"],
  ["05", "UI", "Zero UI", "REACT"],
  ["06", "NET", "Relay Grid", "GO"],
  ["07", "API", "Ledger API", "REST"],
  ["08", "OPS", "Observe", "OTEL"],
] as const;

export default function Portfolio() {
  const [lang, setLang] = useState<"en" | "tc">("en");
  const [diagnostics, setDiagnostics] = useState(false);
  const [ping, setPing] = useState(false);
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
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-500/40 bg-[#1e3a8a]">
              <PersonStanding size={18} aria-hidden="true" />
            </div>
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

        <section className="my-4 grid grid-cols-3 gap-1">
          {[
            ["08+", t.oss],
            ["99.9%", t.sla],
            ["<40ms", t.latency],
          ].map(([value, label]) => (
            <div key={label} className="flex min-h-[70px] flex-col justify-center border border-[#2a2a36] bg-[#1f1f26] p-2 transition-colors hover:border-blue-500/40">
              <span className="text-[24px] font-bold leading-[30px] text-blue-400">{value}</span>
              <span className="text-[10px] font-semibold leading-[14px] tracking-[0.08em] text-[#918f9f]">{label}</span>
            </div>
          ))}
        </section>

        <section id="projects" className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">{t.section}</span>
              <span className="text-[#918f9f]">/</span>
              <h2 className="text-[16px] font-semibold text-blue-400">{t.works}</h2>
            </div>
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">{t.artifacts}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {projects.map(([index, category, title, stack]) => (
              <article key={index} tabIndex={0} className="group relative aspect-square cursor-pointer overflow-hidden border border-[#2a2a36] bg-[#343535] transition-[background-color,border-color] duration-150 hover:border-[#555555] hover:bg-[#393939] focus-visible:border-[#555555] focus-visible:bg-[#393939]">
                <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <div className="flex justify-between text-[10px] font-semibold tracking-[0.08em] text-[#c7c5d5]"><span>{index} / {category}</span><ArrowUpRight size={16} /></div>
                  <div><h3 className="text-[20px] font-semibold">{title}</h3><p className="mt-1 text-[12px] text-[#c7c5d5]">Production system artifact</p></div>
                  <span className="self-start border border-[#48454f] bg-[#150e73] px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#c7c5d5]">{stack}</span>
                </div>
              </article>
            ))}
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

        <footer id="contact" className="mt-10 flex flex-col gap-4 pt-4">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">{t.communications}</span>
            <div className="mt-1 flex flex-col gap-2 sm:flex-row">
              <a className="group flex flex-1 items-center justify-between border border-[#2a2a36] bg-[#1f1f26] px-4 py-3 transition-colors hover:border-blue-500/40 hover:bg-[#2a2931]" href="mailto:contact@lin-yen-cheng.dev">
                <span className="flex items-center gap-2"><Mail size={18} className="text-[#918f9f] group-hover:text-blue-400" /><span className="font-mono text-[12px] text-blue-400">contact@lin-yen-cheng.dev</span></span>
                <ArrowUpRight size={16} className="text-[#918f9f] group-hover:text-blue-400" />
              </a>
              <a className="group flex flex-1 items-center justify-between border border-[#2a2a36] bg-[#1f1f26] px-4 py-3 transition-colors hover:border-blue-500/40 hover:bg-[#2a2931]" href="https://github.com/lin-yen-cheng" target="_blank" rel="noopener noreferrer">
                <span className="flex items-center gap-2"><Code2 size={18} className="text-[#918f9f] group-hover:text-blue-400" /><span className="font-mono text-[12px] text-blue-400">github.com/lin-yen-cheng</span></span>
                <ArrowUpRight size={16} className="text-[#918f9f] group-hover:text-blue-400" />
              </a>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#2a2a36]/40 pt-2">
            <button type="button" onClick={() => { setPing(true); window.setTimeout(() => setPing(false), 2500); }} className="flex cursor-pointer items-center gap-1.5 text-[10px] font-semibold tracking-[0.08em] text-[#918f9f] hover:text-blue-400">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" /><span>{ping ? t.pong : t.ping}</span>
            </button>
            <span className="max-w-[55%] text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[#918f9f]">© 2026 LIN YEN CHENG. ALL RIGHTS RESERVED.</span>
          </div>
        </footer>
      </main>

      <PortfolioNav />
    </div>
  );
}
