"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="cursor-pointer border border-blue-500/40 bg-[#1e3a8a] px-4 py-2 text-[12px] font-semibold text-white print:hidden"
    >
      PRINT / SAVE PDF
    </button>
  );
}
