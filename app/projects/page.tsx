"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import PortfolioNav from "../components/portfolio-nav";
import ThemeToggle from "../components/theme-toggle";

const projects = [
  { index: "01", category: "CORE", title: "Signal Mesh", stack: "TYPE-RUST", description: "A resilient service mesh built for low-latency communication and predictable failover." },
  { index: "02", category: "SYSTEM", title: "Edge Runtime", stack: "WASM", description: "A lightweight WebAssembly runtime for deploying isolated workloads close to users." },
  { index: "03", category: "DATA", title: "Vector Store", stack: "POSTGRES", description: "A production vector indexing layer for semantic search and retrieval workloads." },
  { index: "04", category: "DEVEX", title: "Forge CLI", stack: "NODE.JS", description: "A fast developer workflow CLI for scaffolding, testing, and shipping services." },
  { index: "05", category: "UI", title: "Zero UI", stack: "REACT", description: "A restrained component system designed for speed, accessibility, and visual clarity." },
  { index: "06", category: "NET", title: "Relay Grid", stack: "GO", description: "A distributed relay network for reliable event delivery across unstable regions." },
  { index: "07", category: "API", title: "Ledger API", stack: "REST", description: "An audited transaction API with idempotency and strongly typed integrations." },
  { index: "08", category: "OPS", title: "Observe", stack: "OTEL", description: "An OpenTelemetry observability stack for traces, metrics, and operational insights." },
  { index: "09", category: "PLATFORM", title: "Deploy Kit", stack: "CLOUD", description: "Repeatable cloud deployment tooling for preview, production, and rollback workflows." },
] as const;

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-[#13131a] text-[#e4e1eb]">
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[#2a2a36]/60 bg-[#13131a]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-12">
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold tracking-tight text-[#93c5fd]">林彥呈</span>
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">/ YEN CHENG</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[10px] font-semibold tracking-[0.08em] text-[#918f9f] sm:inline">LOC: TPE / UTC+8</span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-28 pt-24 md:px-12">
        <section className="mb-8">
          <h1 className="text-[36px] font-bold leading-[44px] tracking-[-0.02em] text-[#93c5fd] md:text-[56px] md:leading-[64px]">精選專案</h1>
        </section>

        <section className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3" aria-label="Selected projects">
          {projects.map((project) => (
            <button
              key={project.index}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`Open details for ${project.title}`}
              className="group relative aspect-square cursor-pointer overflow-hidden border border-[#2a2a36] bg-[#343535] text-left transition-[background-color,border-color] duration-150 hover:border-[#555555] hover:bg-[#393939] focus-visible:border-blue-400 focus-visible:outline-none"
            >
              <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-100 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <div className="flex justify-between text-[10px] font-semibold tracking-[0.08em] text-[#c7c5d5]"><span>{project.index} / {project.category}</span><ArrowUpRight size={16} /></div>
                <div><h2 className="text-[20px] font-semibold">{project.title}</h2><p className="mt-1 line-clamp-2 text-[12px] text-[#c7c5d5]">{project.description}</p></div>
                <span className="self-start border border-[#48454f] bg-[#150e73] px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#c7c5d5]">{project.stack}</span>
              </div>
            </button>
          ))}
        </section>
      </main>

      <PortfolioNav active="projects" />

      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="selected-project-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative w-full max-w-[600px] border border-[#48454f] bg-[#1b1b22] p-6 shadow-2xl">
            <button type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)} className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center border border-[#2a2a36] text-[#918f9f] transition-colors hover:border-blue-500/40 hover:text-blue-400">
              <X size={18} />
            </button>
            <p className="pr-10 text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">{selectedProject.index} / {selectedProject.category}</p>
            <h2 id="selected-project-title" className="mt-2 pr-10 text-[28px] font-bold leading-[34px] text-[#93c5fd]">{selectedProject.title}</h2>
            <span className="mt-3 inline-block border border-[#48454f] bg-[#150e73] px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#c7c5d5]">{selectedProject.stack}</span>
            <p className="mt-5 text-[14px] leading-[22px] text-[#c7c5d5]">{selectedProject.description}</p>
            <div className="mt-6 flex items-center justify-between border-t border-[#48454f] pt-4">
              <span className="text-[10px] font-semibold tracking-[0.08em] text-[#918f9f]">PRODUCTION SYSTEM ARTIFACT</span>
              <a href="https://github.com/ivanlin0402" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[12px] font-semibold text-blue-400 hover:text-blue-300">
                View GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
