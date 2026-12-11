"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid2X2, Mail, Terminal, Timeline } from "lucide-react";

export default function PortfolioNav({ active = "overview" }: { active?: "overview" | "projects" | "timeline" | "contact" }) {
  const pathname = usePathname();

  const currentActive = active !== "overview"
    ? active
    : pathname === "/"
      ? "overview"
      : pathname === "/projects"
        ? "projects"
        : pathname === "/timeline"
          ? "timeline"
          : pathname === "/contact"
            ? "contact"
            : "overview";

  const items = [
    { id: "overview", label: "主頁", href: "/", icon: Terminal },
    { id: "projects", label: "傳案", href: "/projects", icon: Grid2X2 },
    { id: "timeline", label: "歷程", href: "/timeline", icon: Timeline },
    { id: "contact", label: "聯繫", href: "/contact", icon: Mail },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#2a2a36]/60 bg-[#13131a]/90 backdrop-blur-xl" aria-label="Portfolio navigation">
      <div className="mx-auto flex h-16 max-w-[600px] items-center justify-around px-2">
        {items.map(({ id, label, href, icon: Icon }) => {
          const isActive = currentActive === id;
          return (
            <Link
              key={id}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex min-h-11 min-w-11 flex-col items-center justify-center ${isActive ? "text-blue-400 after:absolute after:bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-blue-400" : "text-[#c7c5d5] hover:text-[#e4e1eb]"}`}
            >
              <Icon size={20} />
              <span className="mt-1 text-[10px] tracking-[0.08em]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
