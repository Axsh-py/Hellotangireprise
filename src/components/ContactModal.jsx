import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error("Message could not be sent.");
      }
      setSubmitted(true);
    } catch (error) {
      setError(error.message || "Message could not be sent.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setError("");
      setForm({ name: "", email: "", company: "", message: "" });
    }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative bg-background rounded-sm w-full max-w-lg p-8 lg:p-10 shadow-2xl z-10"
          >
            <button onClick={handleClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
              <X size={20} />
            </button>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-tangi-orange/10 flex items-center justify-center mx-auto mb-6">
                  <ArrowUpRight size={28} className="text-tangi-orange" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-2">Message sent.</h3>
                <p className="text-muted-foreground text-sm">We'll get back within 24 hours.</p>
              </div>
            ) : (
              <>
                <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-2">Contact</p>
                <h2 className="font-heading text-2xl lg:text-3xl font-bold text-tangi-moss mb-8">Let's fix your marketing.</h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Name</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors text-sm"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Email</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors text-sm"
                      placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Company</label>
                    <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors text-sm"
                      placeholder="Your company" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Message</label>
                    <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors resize-none text-sm"
                      placeholder="What's not working?" />
                  </div>
                  <button type="submit" disabled={loading}
                    className="bg-tangi-orange text-white px-8 py-4 text-sm font-semibold uppercase tracking-wide rounded-[40px] w-full flex items-center justify-center gap-3 hover:bg-tangi-orange/90 transition-all disabled:opacity-70">
                    {loading ? "Sending..." : "Send message"}
                    <ArrowUpRight size={18} />
                  </button>
                  {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
