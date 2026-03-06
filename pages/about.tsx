import { motion } from "framer-motion";
import { Star, Heart } from "@/components/DoodleElements";
import founders from "@/assets/founders.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <div className="pt-20 md:pt-24 pb-20">
      <section className="py-12 px-4 text-center">
        <Star className="text-3xl" />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">About Us</h1>
        <div className="section-divider mb-6" />
        <p className="font-body text-muted-foreground max-w-xl mx-auto">
          The story behind The Flow — two friends, one passion, endless creativity.
        </p>
      </section>

      {/* Story */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <img src={founders.src} alt="Gargi and Samyak - Founders of The Flow" className="rounded-2xl shadow-lg w-full" />
            </div>
            <div>
              <h2 className="font-script text-3xl text-primary mb-4">Our Story <Heart className="text-xl" /></h2>
              <div className="font-body text-muted-foreground space-y-4 leading-relaxed">
                <p>
                  The Flow was born out of a shared love for art and a desire to bring joy to people. What started as a fun idea between two college friends — <strong className="text-foreground">Samyak</strong> and <strong className="text-foreground">Gargi</strong> — quickly turned into a creative venture that lights up events across the city.
                </p>
                <p>
                  Armed with brushes, paints, and endless creativity, we set up our first stall at a college fest. The response was overwhelming — students loved getting their faces painted and sporting temporary tattoos. From that day, there was no looking back!
                </p>
                <p>
                  Today, The Flow is a trusted name for face painting and temporary tattoo services at college festivals, birthday parties, corporate events, and community celebrations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-16 px-4 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-3xl font-bold text-center mb-12">
            The People Behind The Flow
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Gargi J.",
                role: "Co-Founder & Lead Artist",
                traits: ["Foodie 🍕", "Linguaphile 📚", "Sings Too Much 🎵"],
                bio: "Gargi is the creative genius behind The Flow's most intricate face painting designs. With a natural talent for art and an eye for detail, she can transform any face into a canvas of wonder. When she's not painting, you'll find her exploring new cuisines or learning a new language!",
              },
              {
                name: "Samyak B.",
                role: "Co-Founder & Event Manager",
                traits: ["Rap Enthusiast 🎤", "Talks Too Much 😄", "Makes People Laugh 😂"],
                bio: "Samyak is the energy and soul of every event. He handles the business side, engages with customers, and keeps the vibe alive with his humor and enthusiasm. His infectious personality makes every stall visit a memorable experience!",
              },
            ].map((founder, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { delay: i * 0.2, duration: 0.6 } } }}
                className="bg-card p-8 rounded-2xl shadow-sm"
              >
                <h3 className="font-display text-2xl font-bold mb-1">{founder.name}</h3>
                <p className="font-body text-primary text-sm font-semibold mb-3">{founder.role}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {founder.traits.map((t, j) => (
                    <span key={j} className="bg-teal-light text-primary text-xs font-body font-semibold px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">{founder.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display text-3xl font-bold mb-8">What Drives Us</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { emoji: "🎨", title: "Creativity", desc: "Every design is unique and crafted with love" },
                { emoji: "😊", title: "Joy", desc: "We believe art should make people smile" },
                { emoji: "🤝", title: "Community", desc: "Connecting with people through art at events" },
              ].map((v, i) => (
                <div key={i} className="p-6">
                  <span className="text-4xl mb-3 block">{v.emoji}</span>
                  <h3 className="font-display text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="font-body text-muted-foreground text-sm">{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
