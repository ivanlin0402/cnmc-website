import type { Metadata } from "next";
import { ArrowUpRight, Code2, Mail, MapPin } from "lucide-react";
import PortfolioNav from "../components/portfolio-nav";
import ThemeToggle from "../components/theme-toggle";

export const metadata: Metadata = {
  title: "Contact — Lin Yen Cheng",
  description: "Contact Lin Yen Cheng for engineering collaborations.",
};

export default function ContactPage() {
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
          <p className="mb-2 text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">SECTION 03 / COMMUNICATIONS</p>
          <h1 className="text-[36px] font-bold leading-[44px] tracking-[-0.02em] text-[#93c5fd] md:text-[56px] md:leading-[64px]">Start a conversation.</h1>
          <p className="mt-3 max-w-xl text-[16px] leading-[26px] text-[#c7c5d5]">Available for Q2/Q3 engineering collaborations, systems architecture, and developer platform work.</p>
        </section>

        <section className="grid gap-3 md:grid-cols-2" aria-label="Contact channels">
          <a className="group flex min-h-32 flex-col justify-between border border-[#48454f] bg-[#1f1f26] p-5 transition-colors hover:border-[#555555] hover:bg-[#393939]" href="mailto:ivan0402.lin@gmail.com">
            <Mail size={22} className="text-[#918f9f] group-hover:text-blue-400" />
            <div className="flex items-end justify-between">
              <div><p className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">EMAIL</p><p className="mt-1 font-mono text-[14px] text-blue-400">ivan0402.lin@gmail.com</p></div>
              <ArrowUpRight size={18} className="text-[#918f9f] group-hover:text-blue-400" />
            </div>
          </a>

          <a className="group flex min-h-32 flex-col justify-between border border-[#48454f] bg-[#1f1f26] p-5 transition-colors hover:border-[#555555] hover:bg-[#393939]" href="https://github.com/ivanlin0402" target="_blank" rel="noopener noreferrer">
            <Code2 size={22} className="text-[#918f9f] group-hover:text-blue-400" />
            <div className="flex items-end justify-between">
              <div><p className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">GITHUB</p><p className="mt-1 font-mono text-[14px] text-blue-400">https://github.com/ivanlin0402</p></div>
              <ArrowUpRight size={18} className="text-[#918f9f] group-hover:text-blue-400" />
            </div>
          </a>
        </section>

        <div className="mt-6 flex items-center gap-2 border-t border-[#48454f] pt-4 text-[12px] text-[#918f9f]">
          <MapPin size={16} />
          <span>Taipei, Taiwan · UTC+8</span>
        </div>
      </main>
      <PortfolioNav active="contact" />
    </div>
  );
}
