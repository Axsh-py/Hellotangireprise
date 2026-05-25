import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const cases = [
  { id: "beauty-wellness", industry: "Beauty & Wellness", stat: "3.8x", statLabel: "ROAS", summary: "Scaled to AED 65K monthly in 90 days." },
  { id: "fashion-lifestyle", industry: "Fashion & Lifestyle", stat: "4.2x", statLabel: "ROAS", summary: "Zero to AED 180K revenue in 6 months." },
  { id: "food-beverage", industry: "Food & Beverage", stat: "3.1x", statLabel: "ROAS", summary: "Grew revenue to AED 120K monthly." },
  { id: "hospitality-travel", industry: "Hospitality & Travel", stat: "55%", statLabel: "Occupancy Uplift", summary: "Direct bookings up 38% in 4 months." },
  { id: "fintech-finance", industry: "Fintech & Finance", stat: "210%", statLabel: "Growth", summary: "Organic traffic surge via SEO." },
  { id: "technology-saas", industry: "Technology & SaaS", stat: "5.4x", statLabel: "Pipeline Growth", summary: "AED 200K pipeline in 5 months." },
  { id: "healthcare-medtech", industry: "Healthcare & MedTech", stat: "3.2x", statLabel: "Lead Volume", summary: "Tripled qualified leads in 90 days." },
  { id: "energy-sustainability", industry: "Energy & Sustainability", stat: "180%", statLabel: "Brand Reach", summary: "AED 90K qualified pipeline generated." },
];

export default function CaseStudiesScroll() {
  const scrollRef = useRef(null);
  const isPaused = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const speed = 1; // px per frame — increase to scroll faster
    let frame;

    const step = () => {
      if (!isPaused.current && el) {
        el.scrollLeft += speed;
        // Loop back to start when reaching the end
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
          el.scrollLeft = 0;
        }
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="py-20 lg:py-28 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12 flex items-end justify-between">
        <div>
          <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-3">Case Studies</p>
          <h2 className="font-heading text-tangi-moss text-3xl lg:text-5xl font-bold">Work that speaks.</h2>
        </div>
        <Link to="/case-studies" className="group hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-tangi-moss transition-colors">
          See all <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      <div
        ref={scrollRef}
        onMouseEnter={() => { isPaused.current = true; }}
        onMouseLeave={() => { isPaused.current = false; }}
        className="flex gap-6 overflow-x-auto no-scrollbar pl-6 lg:pl-10 pr-6 pb-4"
      >
        {cases.map((c) => (
          <div key={c.id} className="flex-shrink-0 w-[300px] lg:w-[360px]">
            <Link
              to={`/case-study/${c.id}`}
              className="group block h-full relative overflow-hidden rounded-sm bg-card border border-border p-8 lg:p-10 hover:border-tangi-orange/50 transition-all"
            >
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-sm font-semibold font-heading text-foreground">{c.industry}</h3>
                <ArrowUpRight size={15} className="text-muted-foreground group-hover:text-tangi-orange transition-colors" />
              </div>

              <p className="font-heading text-5xl lg:text-6xl font-bold text-tangi-orange leading-none mb-1">{c.stat}</p>
              <p className="text-xs font-semibold tracking-widest uppercase text-tangi-orange/60 mb-6">{c.statLabel}</p>
              <p className="text-sm text-muted-foreground">{c.summary}</p>
            </Link>
          </div>
        ))}
      </div>

      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none;}`}</style>
    </section>
  );
}