import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

export default function Faq({ items, light = false }: { items: { q: string; a: string }[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`divide-y ${light ? "divide-slate-300" : "divide-white/10"}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={i} delay={Math.min(i, 3) as 0 | 1 | 2 | 3}>
            <div>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 py-5 text-left group">
                <span className={`font-display text-lg sm:text-xl font-semibold uppercase tracking-wide transition-colors ${light ? "text-slate-900 group-hover:text-perfblue" : "text-white group-hover:text-electric"}`}>{f.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center border transition-all duration-300 ${isOpen ? "bg-perfblue border-perfblue text-white rotate-45" : light ? "border-slate-400 text-slate-700" : "border-white/20 text-white"}`}><Plus size={17} /></span>
              </button>
              <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className={`pb-6 pr-10 text-[15px] leading-relaxed ${light ? "text-slate-600" : "text-mutedtext"}`}>{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
