import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import ContactModal from "../components/ContactModal";

const steps = [
{
  number: "01",
  title: "Discovery",
  description: "We audit your current marketing. Find the gaps. Spot the opportunities."
},
{
  number: "02",
  title: "Strategy",
  description: "A clear plan with channels, budgets, and KPIs. No fluff, no filler."
},
{
  number: "03",
  title: "Execution",
  description: "We launch, test, and optimize. Fast iterations, real-time adjustments."
},
{
  number: "04",
  title: "Scale",
  description: "Double down on what works. Cut what doesn't. Grow profitably."
}];


export default function Process() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div>
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20">
            
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-4">Process</p>
            <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight max-w-lg text-tangi-moss">Simple. Proven. Effective

            </h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {steps.map((step, i) =>
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="group relative p-8 lg:p-12 bg-card border border-border rounded-sm hover:border-tangi-orange/40 transition-all">
              
                <span className="font-heading text-6xl lg:text-8xl font-bold text-tangi-orange/15 absolute top-4 right-6">
                  {step.number}
                </span>
                <div className="relative">
                  <p className="text-xs font-semibold tracking-widest uppercase text-tangi-orange mb-4">Step {step.number}</p>
                  <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm lg:text-base max-w-sm">{step.description}</p>
                </div>
              </motion.div>
            )}
          </div>

          <div className="mt-20 text-center">
            <button
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-tangi-orange text-white text-sm font-semibold tracking-wide uppercase rounded-sm hover:bg-tangi-orange/90 transition-all">
              Let's start
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>);

}