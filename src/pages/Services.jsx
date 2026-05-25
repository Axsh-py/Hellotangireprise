import Testimonials from "../components/home/Testimonials";
import { motion } from "framer-motion";

const services = [
{
  name: "Brand Strategy",
  outcome: "A clear, ownable identity that positions you to win.",
  details: ["Brand Positioning", "Visual Identity", "Messaging Framework"]
},
{
  name: "Performance Marketing",
  outcome: "Every dollar tracked. Every dollar working harder.",
  details: ["Paid Social", "Google Ads", "Retargeting"]
},
{
  name: "Social Media Management",
  outcome: "Build an audience that trusts, engages, and buys.",
  details: ["Content Calendar", "Community Management", "Influencer Partnerships"]
},
{
  name: "Content Creation",
  outcome: "Compelling content that captures attention and drives action.",
  details: ["Video Production", "Photography", "Copywriting"]
},
{
  name: "SEO & Organic Growth",
  outcome: "Organic traffic that compounds month over month.",
  details: ["Keyword Strategy", "Blog & Article Writing", "Technical SEO"]
},
{
  name: "Web Development and Design",
  outcome: "Beautiful sites built for one thing: conversions.",
  details: ["Landing Pages", "Full Websites", "Conversion Optimization"]
}];



export default function Services() {
  return (
    <div>
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20">
            
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-4">Services</p>
            <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight max-w-xl text-tangi-moss">
              What we do. And do well.
            </h1>
          </motion.div>

          <div className="grid gap-0 divide-y divide-border">
            {services.map((service, i) =>
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="py-10 lg:py-14 grid lg:grid-cols-3 gap-6 lg:gap-12">
              
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-mono text-muted-foreground">0{i + 1}</span>
                  <h3 className="text-2xl lg:text-3xl font-heading font-bold">{service.name}</h3>
                </div>
                <p className="text-muted-foreground text-base lg:text-lg">{service.outcome}</p>
                <div className="flex flex-wrap gap-2">
                  {service.details.map((d) =>
                <span key={d} className="px-3 py-1.5 bg-muted text-xs font-medium rounded-sm">{d}</span>
                )}
                </div>
              </motion.div>
            )}
          </div>

          







          
        </div>
      </section>
      <Testimonials />
    </div>);

}
