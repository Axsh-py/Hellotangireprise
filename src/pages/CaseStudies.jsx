import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const caseStudies = [
{
  id: "beauty-wellness",
  industry: "Beauty & Wellness",
  stat: "3.8x ROAS",
  summary: "Scaled from AED 8K to AED 65K monthly revenue in 90 days.",
  image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
},
{
  id: "fashion-lifestyle",
  industry: "Fashion & Lifestyle",
  stat: "4.2x ROAS",
  summary: "Built brand from zero to AED 180K revenue in 6 months.",
  image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
},
{
  id: "food-beverage",
  industry: "Food & Beverage",
  stat: "3.1x ROAS",
  summary: "Grew revenue to AED 120K monthly across dine-in and delivery.",
  image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
},
{
  id: "hospitality-travel",
  industry: "Hospitality & Travel",
  stat: "55% Occupancy Uplift",
  summary: "Drove direct bookings and reduced OTA dependency within 4 months.",
  image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
},
{
  id: "fintech-finance",
  industry: "Fintech & Finance",
  stat: "210% Growth",
  summary: "Organic traffic surge through content-led SEO strategy.",
  image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80"
},
{
  id: "technology-saas",
  industry: "Technology & SaaS",
  stat: "5.4x Pipeline Growth",
  summary: "Scaled inbound leads from AED 0 to AED 200K pipeline in 5 months.",
  image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
},
{
  id: "healthcare-medtech",
  industry: "Healthcare & MedTech",
  stat: "3.2x Lead Volume",
  summary: "Tripled qualified leads through targeted digital campaigns.",
  image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
},
{
  id: "energy-sustainability",
  industry: "Energy & Sustainability",
  stat: "180% Brand Reach",
  summary: "Built category awareness and generated AED 90K in qualified pipeline.",
  image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80"
}];


export default function CaseStudies() {
  return (
    <div>
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20">
            
            <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-4">Case Studies</p>
            <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight max-w-xl text-tangi-moss">
              Proof, not promises.
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {caseStudies.map((cs, i) =>
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}>
              
                <Link
                to={`/case-study/${cs.id}`}
                className="group block bg-card border border-border rounded-sm overflow-hidden hover:border-tangi-orange/50 transition-all">
                
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={cs.image} alt={cs.industry} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 lg:p-8">
                   <div className="flex items-center justify-between mb-3">
                     <h3 className="text-xl lg:text-2xl font-heading font-bold">{cs.industry}</h3>
                     <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-tangi-orange transition-colors" />
                   </div>
                    <p className="text-2xl lg:text-3xl font-heading font-bold text-tangi-orange mb-2">{cs.stat}</p>
                    <p className="text-sm text-muted-foreground">{cs.summary}</p>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>);

}