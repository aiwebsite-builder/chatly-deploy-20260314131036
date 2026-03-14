import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "../lib/utils";

gsap.registerPlugin(ScrollTrigger);

const MENU_ITEMS = {
  coffee: [
    { name: "Flat White", price: "6.50", desc: "Double shot, silky microfoam" },
    { name: "Single Origin Batch", price: "5.50", desc: "Rotating seasonal roasts" },
    { name: "Cold Brew Tonic", price: "8.00", desc: "12hr steep, elderflower tonic" },
    { name: "Cortado", price: "5.00", desc: "Equal parts espresso and steamed milk" },
  ],
  pastries: [
    { name: "Butter Croissant", price: "4.50", desc: "Laminated with Swiss butter" },
    { name: "Cardamom Bun", price: "5.50", desc: "Freshly ground cardamom, sea salt" },
    { name: "Vegan Brownie", price: "6.00", desc: "70% dark chocolate, walnuts" },
  ],
  seasonal: [
    { name: "Pumpkin Spice Chai", price: "7.50", desc: "House-made spice blend" },
    { name: "Maple Cortado", price: "6.50", desc: "Grade A syrup, cinnamon" },
  ]
};

export default function Menu() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".menu-header", {
        opacity: 0,
        y: 40,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="menu" ref={containerRef} className="py-24 px-6 bg-[var(--muted)]">
      <div className="max-w-4xl mx-auto">
        <div className="menu-header text-center mb-16">
          <h2 className="text-5xl font-bold uppercase tracking-tighter mb-4 italic">The Daily Ritual</h2>
          <p className="text-[var(--muted-foreground)] uppercase tracking-widest text-xs font-semibold">Carefully sourced. Locally roasted.</p>
        </div>

        <Tabs.Root defaultValue="coffee" className="flex flex-col">
          <Tabs.List className="flex justify-center gap-8 mb-12 border-b border-[var(--border)] pb-4">
            {Object.keys(MENU_ITEMS).map((cat) => (
              <Tabs.Trigger
                key={cat}
                value={cat}
                className={cn(
                  "uppercase text-xs font-bold tracking-[0.2em] transition-all relative pb-2 px-2",
                  "data-[state=active]:text-[var(--primary)] data-[state=active]:after:content-[''] data-[state=active]:after:absolute data-[state=active]:after:bottom-[-1px] data-[state=active]:after:left-0 data-[state=active]:after:w-full data-[state=active]:after:h-[2px] data-[state=active]:after:bg-[var(--primary)]"
                )}
              >
                {cat}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {Object.entries(MENU_ITEMS).map(([cat, items]) => (
            <Tabs.Content key={cat} value={cat} className="grid md:grid-cols-2 gap-x-12 gap-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
              {items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start group">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg uppercase tracking-tight group-hover:text-[var(--primary)] transition-colors">{item.name}</h3>
                    <p className="text-sm text-[var(--muted-foreground)] italic">{item.desc}</p>
                  </div>
                  <span className="font-mono text-sm ml-4 pt-1">CHF {item.price}</span>
                </div>
              ))}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
