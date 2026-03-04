import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Paintbrush, Sparkles, PartyPopper } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import { Star, Heart } from "@/components/DoodleElements";
import founders from "@/assets/founders.jpeg";
import workSamples1 from "@/assets/work-samples-1.jpeg";
import workSamples2 from "@/assets/work-samples-2.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Index = () => {
  return (
    <div>
      <HeroSlider />

      {/* Intro Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <Star className="text-3xl" />
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
              Welcome to <span className="font-script text-primary">The Flow</span>
            </h2>
            <div className="section-divider mb-6" />
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              We're a creative duo who bring art to life at college events, festivals, and celebrations.
              From stunning face paintings to beautiful temporary tattoos, we paint joy on every face! ✨
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 px-4 bg-secondary">
        <div className="container mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
            What We Do <Star className="text-2xl" />
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <Paintbrush size={36} />, title: "Face Painting", desc: "Beautiful, creative face art for all ages — butterflies, superheroes, animals, and more!" },
              { icon: <Sparkles size={36} />, title: "Temporary Tattoos", desc: "Stunning temporary tattoo designs — peacock feathers, butterflies, florals, and custom art." },
              { icon: <PartyPopper size={36} />, title: "Event Fun", desc: "We set up at college fests, birthday parties, corporate events, and festivals to spread joy." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { delay: i * 0.15, duration: 0.6 } } }}
                className="bg-card p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-light text-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{item.title}</h3>
                <p className="font-body text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Samples */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
            Our Work <Sparkles className="inline text-primary" size={28} />
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[workSamples1, workSamples2].map((img, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { delay: i * 0.2, duration: 0.6 } } }}
                className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <img src={img} alt={`Work sample ${i + 1}`} className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="inline-flex bg-primary text-primary-foreground px-6 py-3 rounded-full font-body font-semibold hover:opacity-90 transition-opacity">
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* Meet the Founders */}
      <section className="py-20 px-4 bg-secondary">
        <div className="container mx-auto max-w-5xl">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
            Meet the Founders <Heart className="text-2xl" />
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <img src={founders} alt="Founders of Flow" className="rounded-2xl shadow-lg w-full" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ ...fadeUp, visible: { ...fadeUp.visible, transition: { delay: 0.2, duration: 0.6 } } }}>
              <h3 className="font-script text-3xl text-primary mb-6">Founders of Flow</h3>
              <div className="space-y-6">
                <div className="bg-card p-6 rounded-xl shadow-sm">
                  <h4 className="font-display text-xl font-semibold mb-2">Gargi J. ✦</h4>
                  <p className="font-body text-muted-foreground text-sm">
                    Foodie 🍕 · Linguaphile 📚 · Sings Too Much 🎵
                  </p>
                  <p className="font-body text-sm mt-2">The artistic soul behind every intricate face painting design.</p>
                </div>
                <div className="bg-card p-6 rounded-xl shadow-sm">
                  <h4 className="font-display text-xl font-semibold mb-2">Samyak B. ✦</h4>
                  <p className="font-body text-muted-foreground text-sm">
                    Rap Enthusiast 🎤 · Talks Too Much 😄 · Makes People Laugh 😂
                  </p>
                  <p className="font-body text-sm mt-2">The energy and vibe behind every event — keeps the crowd entertained!</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="container mx-auto max-w-2xl">
          <h2 className="font-script text-4xl md:text-5xl mb-4">Ready to add some color?</h2>
          <p className="font-body text-lg mb-8 opacity-90">
            Book The Flow for your next college fest, birthday party, or event!
          </p>
          <Link
            to="/contact"
            className="inline-flex bg-primary-foreground text-primary px-8 py-3 rounded-full font-body font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Book Us Now ✨
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
