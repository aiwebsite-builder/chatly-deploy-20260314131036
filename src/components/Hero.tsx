import { useEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./ui/Button";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      
      tl.from(".hero-title span", {
        y: 100,
        stagger: 0.1,
        duration: 1.2,
      })
      .from(".hero-image", {
        scale: 1.1,
        opacity: 0,
        duration: 1.5,
      }, "-=0.8")
      .from(".hero-sub", {
        opacity: 0,
        y: 20,
        duration: 1,
      }, "-=1");

      gsap.to(".hero-image", {
        yPercent: 15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] opacity-10 bg-[var(--primary)] blur-[120px] rounded-full" />
      
      <div className="relative z-10 text-center max-w-5xl">
        <p className="hero-sub text-xs font-bold uppercase tracking-[0.4em] mb-6 text-[var(--muted-foreground)]">
          Est. 2024 • Zurich, CH
        </p>
        <h1 className="hero-title text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] uppercase tracking-tighter mb-8 italic">
          <span className="block overflow-hidden">Swiss Soul</span>
          <span className="block overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">Roasted Dark</span>
        </h1>
        
        <div className="hero-sub flex flex-col md:flex-row gap-4 items-center justify-center">
          <Button size="lg" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>View the Menu</Button>
          <Button variant="outline" size="lg" onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}>Visit Us</Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <ArrowDown size={20} />
      </div>

      {/* Hero Image Preview - Floating */}
      <div className="hero-image absolute -right-20 top-1/3 w-[30vw] aspect-[3/4] hidden xl:block border border-[var(--border)] p-2 bg-[var(--background)] shadow-2xl">
        <img 
          src="https://images.pexels.com/photos/33573900/pexels-photo-33573900.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
          alt="Coffee Detail" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>
    </section>
  );
}
