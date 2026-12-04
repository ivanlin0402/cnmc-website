import type { Metadata } from "next";
import PortfolioNav from "../components/portfolio-nav";
import ThemeToggle from "../components/theme-toggle";
import PrintButton from "../components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: "Résumé and professional experience for Lin Yen Cheng.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#13131a] text-[#e4e1eb] print:bg-white print:text-black">
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[#2a2a36]/60 bg-[#13131a]/90 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-12">
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold tracking-tight text-[#93c5fd]">林彥呈</span>
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">/ YEN CHENG</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[900px] px-5 pb-28 pt-24 md:px-12 print:px-0 print:pt-8">
        <section className="mb-8 border-b border-[#48454f] pb-6 print:border-gray-300">
          <p className="mb-2 text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">RÉSUMÉ / 2026</p>
          <h1 className="text-[36px] font-bold leading-[44px] tracking-[-0.02em] text-[#93c5fd] print:text-black md:text-[56px] md:leading-[64px]">Lin Yen Cheng</h1>
          <p className="mt-2 text-[14px] text-[#c7c5d5] print:text-black">Developer · Programmer · Creator · Taipei, Taiwan</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <PrintButton />
            <a href="mailto:ivan0402.lin@gmail.com" className="border border-[#48454f] px-4 py-2 font-mono text-[12px] text-blue-400 print:text-black">ivan0402.lin@gmail.com</a>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[220px_1fr]">
          <aside>
            <h2 className="mb-3 text-[12px] font-semibold tracking-[0.08em] text-[#918f9f]">PROFILE</h2>
            <p className="text-[14px] leading-[22px] text-[#c7c5d5] print:text-black">Software developer focused on systems architecture, developer tooling, distributed systems, and precise digital experiences.</p>
            <h2 className="mb-3 mt-8 text-[12px] font-semibold tracking-[0.08em] text-[#918f9f]">SKILLS</h2>
            <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#c7c5d5] print:text-black">
              {["Systems Architecture", "TypeScript", "Rust", "Distributed Systems", "Performance"].map((skill) => <span key={skill} className="border border-[#48454f] px-2 py-1 print:border-gray-300">{skill}</span>)}
            </div>
          </aside>
          <article>
            <h2 className="mb-4 text-[12px] font-semibold tracking-[0.08em] text-[#918f9f]">SELECTED EXPERIENCE</h2>
            <div className="border-l border-[#48454f] pl-5 print:border-gray-300">
              <p className="text-[16px] font-semibold">Detailed experience</p>
              <p className="mt-2 text-[14px] leading-[22px] text-[#c7c5d5] print:text-black">Add your real role history, education, achievements, certifications, and portfolio projects here.</p>
            </div>
          </article>
        </section>
      </main>
      <PortfolioNav active="overview" />
    </div>
  );
}
