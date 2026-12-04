import type { Metadata } from "next";
import PortfolioNav from "../components/portfolio-nav";
import ThemeToggle from "../components/theme-toggle";

export const metadata: Metadata = {
  title: "Timeline — Lin Yen Cheng",
  description: "Engineering experience, shipped work, and selected milestones.",
};

const timeline = [
  { date: "2026", role: "Systems Architecture Lead", organization: "Distributed Infrastructure", detail: "Designing high-throughput distributed systems and resilient developer platforms." },
  { date: "2024—26", role: "Principal Software Engineer", organization: "Open Systems Collective", detail: "Led production infrastructure, Rust tooling, and performance engineering initiatives." },
  { date: "2022—24", role: "Senior Full-Stack Engineer", organization: "Edge Computing Platform", detail: "Built low-latency interfaces and server infrastructure across TypeScript and Go." },
  { date: "2020—22", role: "Software Engineer", organization: "Developer Tooling Lab", detail: "Created CLI workflows, internal libraries, and observability foundations." },
];

export default function TimelinePage() {
  return (
    <div className="min-h-screen bg-[#13131a] text-[#e4e1eb]">
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[#2a2a36]/60 bg-[#13131a]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-12">
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold tracking-tight text-[#93c5fd]">林彥呈</span>
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">/ YEN CHENG</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">LOC: TPE / UTC+8</span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-28 pt-24 md:px-12">
        <section className="mb-8">
          <p className="mb-2 text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">SECTION 02 / HISTORY</p>
          <h1 className="text-[36px] font-bold leading-[44px] tracking-[-0.02em] text-[#93c5fd] md:text-[56px] md:leading-[64px]">Engineering Timeline</h1>
        </section>

        <section className="border-t border-[#48454f]" aria-label="Career timeline">
          {timeline.map((item, index) => (
            <article key={item.date} className="grid gap-3 border-b border-[#48454f] py-5 transition-colors hover:bg-[#150e73] sm:grid-cols-[120px_1fr_220px] sm:items-start sm:px-3">
              <time className="text-[12px] font-medium tracking-[0.04em] text-[#c7c5d5]">{item.date}</time>
              <div>
                <h2 className="text-[16px] font-semibold text-[#e4e1eb]">{item.role}</h2>
                <p className="mt-1 max-w-xl text-[14px] leading-[22px] text-[#c7c5d5]">{item.detail}</p>
              </div>
              <div className="text-[12px] text-[#918f9f] sm:text-right">{item.organization}</div>
              <span className="sr-only">Milestone {index + 1}</span>
            </article>
          ))}
        </section>
      </main>
      <PortfolioNav active="timeline" />
    </div>
  );
}
