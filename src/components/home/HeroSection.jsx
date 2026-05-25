import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ContactModal from "../ContactModal";

export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);
  return (<>
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-tangi-moss">
      {/* Aesthetic background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large circle top-right */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-tangi-platinum/10" />
        <div className="absolute -top-16 -right-16 w-[350px] h-[350px] rounded-full border border-tangi-orange/20" />
        {/* Small circle bottom-left */}
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full border border-tangi-platinum/10" />
        {/* Diagonal line accents */}
        <div className="absolute top-1/4 left-10 w-px h-40 bg-gradient-to-b from-transparent via-tangi-orange/40 to-transparent" />
        <div className="absolute bottom-1/4 right-10 w-px h-40 bg-gradient-to-b from-transparent via-tangi-platinum/20 to-transparent" />
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, #E8E7E3 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />
        {/* Horizontal rule accent */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-tangi-platinum/5" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 w-full py-20 lg:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-tangi-orange text-sm font-semibold tracking-widest uppercase mb-6">
            Beyond the scroll
          </motion.p>

          <h1 className="text-tangi-platinum mb-8 text-5xl font-bold leading-[0.95] md:text-7xl lg:text-8xl font-heading">
            More growth.<br />Less waste.
          </h1>

          <p className="text-tangi-platinum/70 text-lg lg:text-xl max-w-md mx-auto mb-10">
            We turn marketing spend into measurable revenue.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setModalOpen(true)}
              className="bg-tangi-orange text-white px-8 py-4 text-sm font-semibold uppercase tracking-wide rounded-[40px] inline-flex items-center justify-center gap-3 hover:bg-tangi-orange/90 transition-all">
              START A PROJECT
            </button>
            <Link
              to="/case-studies"
              className="text-tangi-platinum px-8 py-4 text-sm font-semibold uppercase tracking-wide rounded-[40px] inline-flex items-center justify-center border border-tangi-platinum/30 hover:bg-tangi-platinum/10 transition-all">
              SEE RESULTS
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
  </>);
}