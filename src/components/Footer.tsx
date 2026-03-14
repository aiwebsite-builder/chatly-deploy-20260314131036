import { Instagram, Twitter, Facebook, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <span className="font-[var(--font-heading)] font-bold text-xl uppercase tracking-tighter">Züri Bean</span>
          <span className="text-[var(--muted-foreground)] text-xs font-mono">© 2024</span>
        </div>

        <div className="flex gap-8">
          <a href="#" className="group flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:text-[var(--primary)] transition-colors">
            Instagram <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a href="#" className="group flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:text-[var(--primary)] transition-colors">
            Twitter <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a href="#" className="group flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:text-[var(--primary)] transition-colors">
            Journal <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        <div className="text-[var(--muted-foreground)] text-[10px] uppercase tracking-[0.2em]">
          Designed for Excellence in Zurich
        </div>
      </div>
    </footer>
  );
}
