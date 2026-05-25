import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { target: 3.2, suffix: "x", label: "Average ROAS", decimals: 1 },
  { target: 140, suffix: "%", label: "Revenue Growth", decimals: 0 },
  { target: 47, suffix: "%", label: "Lower CAC", decimals: 0 },
  { target: 50, suffix: "+", label: "Brands Scaled", decimals: 0 },
];

function CountUp({ target, suffix, decimals, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(parseFloat(start.toFixed(decimals)));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target, decimals, duration]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}{suffix}
    </span>
  );
}

export default function ResultsSnapshot() {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-3">Results</p>
        <h2 className="font-heading text-tangi-moss text-3xl lg:text-5xl font-bold mb-16">Numbers don't lie.</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-heading text-4xl lg:text-6xl font-bold text-tangi-orange mb-2">
                <CountUp target={stat.target} suffix={stat.suffix} decimals={stat.decimals} />
              </p>
              <p className="text-muted-foreground text-sm tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}