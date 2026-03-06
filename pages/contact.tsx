import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Phone, Send, MessageCircle } from "lucide-react";
import { Star } from "@/components/DoodleElements";
import { toast } from "sonner";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", eventType: "", date: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        toast.success("Message sent! We'll contact you soon. 🎉");
        const text = `Hi! I'm ${form.name}.%0AEvent: ${form.eventType}%0ADate: ${form.date}%0AMessage: ${form.message}`;
        window.open(`https://wa.me/918421252194?text=${text}`, "_blank");
        setForm({ name: "", phone: "", eventType: "", date: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="pt-20 md:pt-24 pb-20">
      <section className="py-12 px-4 text-center">
        <Star className="text-3xl" />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">Book Us</h1>
        <div className="section-divider mb-6" />
        <p className="font-body text-muted-foreground max-w-xl mx-auto">
          Ready to add color to your event? Fill the form below or reach out directly!
        </p>
      </section>

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display text-2xl font-bold mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: "name", label: "Your Name", type: "text", placeholder: "Enter your name" },
                { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXX XXXXX" },
                { name: "eventType", label: "Event Type", type: "text", placeholder: "College fest, birthday, corporate..." },
                { name: "date", label: "Event Date", type: "date", placeholder: "" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="font-body font-semibold text-sm block mb-1.5">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    value={form[field.name as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
              ))}
              <div>
                <label className="font-body font-semibold text-sm block mb-1.5">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your event..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-secondary border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded-full font-body font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Send size={18} /> Send via WhatsApp
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { delay: 0.2, duration: 0.6 } } }}
          >
            <h2 className="font-display text-2xl font-bold mb-6">Get in touch directly</h2>
            <div className="space-y-6">
              <a
                href="https://wa.me/918421252194"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-card p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-teal-light text-primary flex items-center justify-center">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="font-body font-semibold">WhatsApp</p>
                  <p className="font-body text-muted-foreground text-sm">+91 84212 52194</p>
                </div>
              </a>

              <a
                href="tel:+918421252194"
                className="flex items-center gap-4 bg-card p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-teal-light text-primary flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-body font-semibold">Call Us</p>
                  <p className="font-body text-muted-foreground text-sm">+91 84212 52194</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/_the.flow._?igsh=cmx5dHQ3bXBhdGZk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-card p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-pastel-pink text-accent flex items-center justify-center">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="font-body font-semibold">Instagram</p>
                  <p className="font-body text-muted-foreground text-sm">@_the.flow._</p>
                </div>
              </a>
            </div>

            <div className="mt-10 bg-secondary p-6 rounded-2xl">
              <h3 className="font-display text-lg font-semibold mb-3">Why Choose Us? ✨</h3>
              <ul className="font-body text-sm text-muted-foreground space-y-2">
                <li>✦ 50+ events successfully done</li>
                <li>✦ Safe, skin-friendly materials</li>
                <li>✦ Affordable packages for every budget</li>
                <li>✦ Fun, professional, and punctual</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
