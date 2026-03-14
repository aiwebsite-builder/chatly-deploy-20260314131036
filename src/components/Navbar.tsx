import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import gsap from "gsap";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 lg:px-12 flex justify-between items-center",
        scrolled ? "bg-[var(--background)]/80 backdrop-blur-md py-4 border-b border-[var(--border)]" : "bg-transparent"
      )}
    >
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Sparkles className="w-5 h-5 text-[var(--primary)]" />
        <span className="font-[var(--font-heading)] font-bold text-xl tracking-tighter uppercase">
          Züri Bean
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-10 items-center">
        {["menu", "story", "location"].map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className="text-xs font-semibold uppercase tracking-widest hover:text-[var(--primary)] transition-colors"
          >
            {item}
          </button>
        ))}
        <button 
          onClick={() => scrollTo('location')}
          className="bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-2.5 text-xs font-bold uppercase tracking-widest"
        >
          Book a Table
        </button>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 bg-[var(--background)] z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 md:hidden",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {["menu", "story", "location"].map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            className="text-3xl font-[var(--font-heading)] font-bold uppercase tracking-tighter"
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}
