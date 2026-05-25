import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "./ContactModal";

const LOGO_URL = "https://media.base44.com/images/public/user_68cfe1a47649fb35fca5f8ab/e79bd8af7_BlackandWhiteBoldCleanSimpleMinimalFashionFontLogo1.png";

const navLinks = [
{ label: "Home", path: "/" },
{ label: "About", path: "/about" },
{ label: "Services", path: "/services" },
{ label: "Case Studies", path: "/case-studies" },
{ label: "Process", path: "/process" }];


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-background opacity-100 fixed top-0 left-0 right-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
        <Link to="/" className="flex-shrink-0">
          <img src="https://media.base44.com/images/public/69da62febb5e687d8a591027/a3cc8f5ab_Black_and_White_Bold_Clean_Simple_Minimal_Fashion_Font_Logo__1__1_.png" alt="Hello Tangi" className="h-14 lg:h-16 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) =>
          <Link
            key={link.path}
            to={link.path}
            className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
            location.pathname === link.path ?
            "text-tangi-orange" :
            "text-foreground/70 hover:text-foreground"}`
            }>
            
              {link.label}
            </Link>
          )}
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="bg-tangi-orange text-white px-6 py-2.5 text-sm font-semibold uppercase tracking-wide rounded-[40px] hidden lg:inline-flex hover:bg-tangi-orange/90 transition-colors">LET'S TALK
        </button>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-foreground">
          
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open &&
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-background border-b border-border overflow-hidden">
          
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`text-lg font-medium ${
              location.pathname === link.path ?
              "text-tangi-orange" :
              "text-foreground/70"}`
              }>
              
                  {link.label}
                </Link>
            )}
              <button
              onClick={() => { setOpen(false); setModalOpen(true); }}
              className="mt-2 px-6 py-3 bg-tangi-orange text-white text-sm font-semibold tracking-wide uppercase text-center rounded-sm w-full">
                Let's Talk
              </button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </nav>);

}