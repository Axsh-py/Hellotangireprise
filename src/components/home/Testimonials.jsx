import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "Hello Tangi turned our marketing around in 60 days. We went from guessing to growing.",
    name: "Priya Mehta",
    title: "Founder, Luxe Skincare",
  },
  {
    quote: "They don't just run ads — they build systems. Our CAC dropped 62% and stayed there.",
    name: "Arjun Shah",
    title: "CEO, UrbanBite",
  },
  {
    quote: "The SEO strategy they built compounded for months. We're now ranking #1 for our top keywords.",
    name: "Rohan Verma",
    title: "Head of Growth, FinStack",
  },
  {
    quote: "Took us from zero to ₹50L in six months. Incredible work, incredible team.",
    name: "Leila Nair",
    title: "Co-founder, Nomad Apparel",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 lg:py-32 bg-tangi-moss text-tangi-platinum overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-16">What Clients Say</p>

        <div className="relative min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center px-4"
            >
              <p className="font-heading text-2xl lg:text-4xl font-medium leading-snug text-tangi-platinum mb-10 max-w-2xl">
                "{testimonials[current].quote}"
              </p>
              <div>
                <p className="text-sm font-semibold text-tangi-orange">{testimonials[current].name}</p>
                <p className="text-xs text-tangi-platinum/50 mt-1 tracking-wide">{testimonials[current].title}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-6 h-1.5 bg-tangi-orange" : "w-1.5 h-1.5 bg-tangi-platinum/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}