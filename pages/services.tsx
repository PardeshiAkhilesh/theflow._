import { motion } from "framer-motion";
import { Paintbrush, Sparkles, PartyPopper } from "lucide-react";
import Link from "next/link";
import { Star } from "@/components/DoodleElements";
import serviceFp from "@/assets/service-face-painting.jpg";
import serviceTattoo from "@/assets/service-tattoo.jpg";
import serviceEvent from "@/assets/service-event.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  {
    icon: <Paintbrush size={32} />,
    title: "Face Painting",
    image: serviceFp,
    desc: "Transform faces into works of art! From delicate butterflies and flowers to fierce tigers and superheroes — we create stunning designs that bring smiles to every face. Perfect for college fests, birthday parties, and festivals.",
    features: ["Custom designs for all ages", "Safe, skin-friendly paints", "Quick turnaround time", "Wide range of styles"],
  },
  {
    icon: <Sparkles size={32} />,
    title: "Temporary Tattoos",
    image: serviceTattoo,
    desc: "Beautiful temporary tattoo art that lasts! We specialize in intricate designs — peacock feathers, butterflies, florals, mandalas, and custom art. No pain, all beauty!",
    features: ["Lasts 2-5 days", "Waterproof designs", "Custom artwork available", "Safe & hypoallergenic"],
  },
  {
    icon: <PartyPopper size={32} />,
    title: "Event Stall Setup",
    image: serviceEvent,
    desc: "We come to you! Our fully equipped, decorated stall is ready to set up at your event. We handle everything — setup, art, cleanup — so you can focus on having fun.",
    features: ["Full stall setup included", "All materials provided", "Available for large events", "Custom packages"],
  },
];

export default function Services() {
  return (
    <div className="pt-20 md:pt-24 pb-20">
      <section className="py-12 px-4 text-center">
        <Star className="text-3xl" />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">Our Services</h1>
        <div className="section-divider mb-6" />
        <p className="font-body text-muted-foreground max-w-xl mx-auto">
          From face painting to temporary tattoos — we bring art and joy to every event!
        </p>
      </section>

      <div className="container mx-auto px-4 space-y-20">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-10 items-center max-w-5xl mx-auto`}
          >
            <div className="flex-1">
              <img src={service.image.src} alt={service.title} className="rounded-2xl shadow-lg w-full max-w-md mx-auto" />
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-light text-primary mb-4">
                {service.icon}
              </div>
              <h2 className="font-display text-3xl font-bold mb-4">{service.title}</h2>
              <p className="font-body text-muted-foreground mb-6 leading-relaxed">{service.desc}</p>
              <ul className="space-y-2">
                {service.features.map((f, j) => (
                  <li key={j} className="font-body text-sm flex items-center gap-2">
                    <span className="text-primary">✦</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <section className="mt-20 py-16 px-4 bg-primary text-primary-foreground text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-script text-4xl mb-4">Interested in our services?</h2>
          <p className="font-body text-lg mb-8 opacity-90">Let&apos;s make your event colorful and unforgettable!</p>
          <Link href="/contact" className="inline-flex bg-primary-foreground text-primary px-8 py-3 rounded-full font-body font-bold text-lg hover:opacity-90 transition-opacity">
            Get in Touch ✨
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
