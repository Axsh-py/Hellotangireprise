import { useState } from "react";
import { Link } from "react-router-dom";
import ContactModal from "./ContactModal";

const LOGO_URL = "https://media.base44.com/images/public/user_68cfe1a47649fb35fca5f8ab/e79bd8af7_BlackandWhiteBoldCleanSimpleMinimalFashionFontLogo1.png";

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <footer className="bg-tangi-moss text-tangi-platinum">
      {/* Big CTA Band */}
      <div className="bg-[hsl(var(--background))] border-b border-tangi-platinum/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <h2 className="font-heading text-4xl lg:text-6xl font-bold leading-tight text-tangi-moss">
            Ready to grow?
          </h2>
          <button
            onClick={() => setModalOpen(true)}
            className="bg-tangi-orange text-white px-8 py-4 text-sm font-semibold uppercase tracking-wide rounded-[40px] group inline-flex items-center gap-3 hover:bg-tangi-orange/90 transition-all">START A PROJECT
          </button>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src="https://media.base44.com/images/public/69da62febb5e687d8a591027/1efd95a28_Black_and_White_Bold_Clean_Simple_Minimal_Fashion_Font_Logo_1__1__1_.jpg" alt="Hello Tangi" className="h-20 w-auto mb-4" />
            <p className="text-tangi-platinum/60 text-sm leading-relaxed max-w-xs">
              Marketing that moves numbers,<br />not just impressions.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-5 text-tangi-orange">Pages</h4>
            <div className="flex flex-col gap-3">
              {[
              { label: "Home", path: "/" },
              { label: "About", path: "/about" },
              { label: "Services", path: "/services" },
              { label: "Case Studies", path: "/case-studies" },
              { label: "Contact", path: "/contact" }].
              map((link) =>
              <Link key={link.path} to={link.path} className="text-sm text-tangi-platinum/60 hover:text-tangi-platinum transition-colors">
                  {link.label}
                </Link>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-5 text-tangi-orange">Services</h4>
            <div className="flex flex-col gap-3">
              {["Brand Strategy", "Performance Marketing", "Social Media Management", "Content Creation", "SEO & Organic Growth", "Web Development and Design"].map((s) =>
              <span key={s} className="text-sm text-tangi-platinum/60">{s}</span>
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-5 text-tangi-orange">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-sm text-tangi-platinum/60">
              <a href="mailto:hello@hellotangi.com" className="hover:text-tangi-platinum transition-colors">info@hellotangi.com</a>
              <span>Dubai, United Arab Emirates</span>
              
            </div>
            <div className="flex gap-4 mt-6">
              <a href="https://www.instagram.com/hellotangi/" target="_blank" rel="noopener noreferrer" className="text-xs font-medium tracking-wide uppercase text-tangi-platinum/40 hover:text-tangi-orange transition-colors">Instagram</a>
              <a href="https://www.linkedin.com/company/hello-tangi/" target="_blank" rel="noopener noreferrer" className="text-xs font-medium tracking-wide uppercase text-tangi-platinum/40 hover:text-tangi-orange transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-tangi-platinum/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-tangi-platinum/40">
            © {new Date().getFullYear()} Hello Tangi. All rights reserved.
          </p>
          <p className="text-xs text-tangi-platinum/40">
            Built to convert.
          </p>
        </div>
      </div>
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </footer>);

}
