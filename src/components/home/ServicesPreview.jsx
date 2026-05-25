import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
{ name: "Brand Strategy", outcome: "A brand people remember." },
{ name: "Performance Marketing", outcome: "Spend less. Earn more." },
{ name: "Social Media Management", outcome: "Followers that buy." },
{ name: "Content Creation", outcome: "Stories that sell." },
{ name: "SEO & Organic Growth", outcome: "Found first. Chosen first." },
{ name: "Web Development and Design", outcome: "Sites that convert." }];



export default function ServicesPreview() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="font-heading text-tangi-moss text-3xl font-bold lg:text-5xl">Six things. Done right.</h2>
          </div>
          <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground/60 hover:text-foreground transition-colors">
            All services <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid gap-0 divide-y divide-border">
          {services.map((service, i) =>
          <motion.div
            key={service.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group py-7 lg:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-default">
            
              <div className="flex items-baseline gap-4">
                <span className="text-xs text-muted-foreground font-mono">0{i + 1}</span>
                <h3 className="text-xl lg:text-2xl font-heading font-semibold group-hover:text-tangi-orange transition-colors">{service.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground sm:text-right">{service.outcome}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}