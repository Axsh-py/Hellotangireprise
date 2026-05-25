import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function CountUp({ value }) {
  const num = parseFloat(value);
  const suffix = value.replace(/[0-9.]/g, "");
  const isNumber = !isNaN(num);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || !isNumber) return;
    let start = 0;
    const steps = 50;
    const increment = num / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 30);
    return () => clearInterval(timer);
  }, [inView, num, isNumber]);

  return <span ref={ref}>{isNumber ? count : value}{suffix}</span>;
}

const beliefs = [
  "Clarity over complexity.",
  "Results over reports.",
  "Speed over perfection.",
  "Data over assumptions.",
  "Partnerships over projects.",
];

const stats = [
  { value: "20+", label: "Team Members" },
  { value: "50+", label: "Brands Scaled" },
  { value: "5+", label: "Years in Market" },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 lg:py-44 overflow-hidden bg-tangi-moss text-tangi-platinum text-center">
        <div className="absolute -top-24 -left-24 w-[400px] h-[400px] rounded-full border border-tangi-platinum/10 pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full border border-tangi-orange/10 pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #E8E7E3 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-6">About Us</p>
            <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-[1.0] mb-8">
              We make marketing profitable.
            </h1>
            <p className="text-tangi-platinum/60 text-lg max-w-xl mx-auto">
              Most agencies sell activity. We sell outcomes. Hello Tangi was built for brands tired of wasted spend and empty dashboards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-3 gap-10 text-center">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <p className="font-heading text-4xl lg:text-5xl font-bold text-tangi-orange mb-1"><CountUp value={s.value} /></p>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 lg:py-28 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-4">Our Vision</p>
            <h2 className="font-heading text-tangi-moss text-3xl lg:text-5xl font-bold leading-snug">
              To be the agency that brands actually grow with — not just work with.
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex flex-col gap-6 text-muted-foreground text-base lg:text-lg leading-relaxed pt-2">
            <p>We believe marketing should be a growth engine — measurable, scalable, and tied directly to revenue. Not impressions. Not vanity metrics.</p>
            <p>Hello Tangi was founded to close the gap between creative ambition and commercial results. Every strategy we build, every campaign we run, is designed to move one thing: your bottom line.</p>
          </motion.div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="py-20 lg:py-28 bg-tangi-moss text-tangi-platinum border-b border-tangi-platinum/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-3">What We Believe</p>
          <h2 className="font-heading text-tangi-platinum text-3xl lg:text-5xl font-bold mb-16">Our Principles.</h2>
          <div className="grid gap-0 divide-y divide-tangi-platinum/20">
            {beliefs.map((belief, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="py-6 lg:py-8 flex items-baseline gap-6"
              >
                <span className="text-xs font-mono text-tangi-orange">0{i + 1}</span>
                <p className="text-xl lg:text-2xl font-heading font-semibold">{belief}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Words */}
      <section className="py-20 lg:py-28 bg-background border-b border-border">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-10">A Word from Our Founders</p>
            <blockquote className="font-heading text-2xl lg:text-4xl font-semibold text-tangi-moss leading-snug mb-10">
              "We started Tangi because we believed marketing could be better than this — more honest, more human, and far more effective when it treats people like people."
            </blockquote>
            <div>
              <p className="font-bold text-sm text-foreground">Hello Tangi</p>
              <p className="text-xs text-muted-foreground tracking-wide uppercase mt-1">Founders & CEO</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}