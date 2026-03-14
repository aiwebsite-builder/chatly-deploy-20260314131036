import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Story() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-img", {
        clipPath: "inset(100% 0 0 0)",
        duration: 1.5,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: ".story-section",
          start: "top 60%",
        }
      });

      gsap.from(".story-text", {
        opacity: 0,
        x: 50,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".story-section",
          start: "top 60%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={containerRef} className="story-section py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square story-img bg-[var(--secondary)] overflow-hidden">
          <img 
            src="https://images.pexels.com/photos/19178342/pexels-photo-19178342.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
            alt="Coffee setup" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="space-y-8">
          <h2 className="story-text text-6xl font-black uppercase tracking-tighter leading-[0.9]">
            Precise Roasting.<br/>
            <span className="text-[var(--accent)]">Zurich Spirit.</span>
          </h2>
          <div className="story-text h-0.5 w-20 bg-[var(--primary)]" />
          <p className="story-text text-lg text-[var(--muted-foreground)] leading-relaxed max-w-lg">
            Located in the heart of Zurich, Züri Bean was born from a simple obsession: to apply Swiss watchmaking precision to the art of coffee roasting. 
          </p>
          <p className="story-text text-lg text-[var(--muted-foreground)] leading-relaxed max-w-lg">
            We source exclusively from single-origin cooperatives, roasting in small batches to preserve the unique terroir of every bean. No compromises. No shortcuts. Just the perfect cup.
          </p>
          <div className="story-text flex gap-8 pt-4">
            <div className="text-center">
              <span className="block text-4xl font-black italic">8k+</span>
              <span className="text-xs uppercase font-bold tracking-widest text-[var(--accent)]">Cups Monthly</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-black italic">12</span>
              <span className="text-xs uppercase font-bold tracking-widest text-[var(--accent)]">Roast Profiles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
