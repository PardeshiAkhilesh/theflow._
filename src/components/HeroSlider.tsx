import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  { image: hero1, title: "We Paint Joy", subtitle: "Face Painting & Temporary Tattoos for your events" },
  { image: hero2, title: "Stunning Face Art", subtitle: "Beautiful designs for festivals, parties & celebrations" },
  { image: hero3, title: "Temporary Tattoos", subtitle: "Unique art that makes every moment special" },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrent((p) => (p + 1) % slides.length);

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img src={slides[current].image} alt={slides[current].title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/40" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center justify-center text-center z-10 px-4">
        <motion.div
          key={`text-${current}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="font-script text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-4 drop-shadow-lg">
            {slides[current].title}
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            {slides[current].subtitle}
          </p>
          <Link
            to="/contact"
            className="inline-flex bg-primary text-primary-foreground px-8 py-3 rounded-full font-body font-bold text-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            Book Us For Your Event ✨
          </Link>
        </motion.div>
      </div>

      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-primary-foreground/20 backdrop-blur-sm p-2 rounded-full hover:bg-primary-foreground/40 transition-colors">
        <ChevronLeft className="text-primary-foreground" size={24} />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-primary-foreground/20 backdrop-blur-sm p-2 rounded-full hover:bg-primary-foreground/40 transition-colors">
        <ChevronRight className="text-primary-foreground" size={24} />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-primary-foreground w-8" : "bg-primary-foreground/50"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
