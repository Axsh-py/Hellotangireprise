import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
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

  return (
    <div>
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}>
              
              <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-4">Contact</p>
              <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight mb-6 text-tangi-moss">
                Let's fix your marketing.
              </h1>
              <p className="text-muted-foreground text-lg mb-12 max-w-sm">
                Tell us what's broken. We'll tell you how to fix it. No obligations.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-tangi-orange/10 flex items-center justify-center">
                    <Mail size={18} className="text-tangi-orange" />
                  </div>
                  <a href="mailto:hello@hellotangi.com" className="text-sm font-medium hover:text-tangi-orange transition-colors">info@hellotangi.com</a>
                </div>
                




                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-tangi-orange/10 flex items-center justify-center">
                    <MapPin size={18} className="text-tangi-orange" />
                  </div>
                  <span className="text-sm font-medium">Dubai, United Arab Emirates</span>
                </div>
              </div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}>
              
              {submitted ?
              <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-tangi-orange/10 flex items-center justify-center mx-auto mb-6">
                      <ArrowUpRight size={28} className="text-tangi-orange" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold mb-2">Message sent.</h3>
                    <p className="text-muted-foreground text-sm">We'll get back within 24 hours.</p>
                  </div>
                </div> :

              <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Name</label>
                    <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors text-sm"
                    placeholder="Your name" />
                  
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Email</label>
                    <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors text-sm"
                    placeholder="you@company.com" />
                  
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Company</label>
                    <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors text-sm"
                    placeholder="Your company" />
                  
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Message</label>
                    <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-border text-foreground placeholder:text-muted-foreground/50 focus:border-tangi-orange focus:outline-none transition-colors resize-none text-sm"
                    placeholder="What's not working?" />
                  
                  </div>
                  <button
                  type="submit" disabled={loading} className="bg-tangi-orange text-white px-8 py-4 text-sm font-semibold uppercase tracking-wide rounded-[40px] group w-full flex items-center justify-center gap-3 hover:bg-tangi-orange/90 transition-all disabled:opacity-70">
                  
                  
                    {loading ? "Sending..." : "Send message"}
                    <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                  {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                </form>
              }
            </motion.div>
          </div>
        </div>
      </section>
    </div>);

}
