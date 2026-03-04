import { motion } from "framer-motion";

export const Star = ({ className = "" }: { className?: string }) => (
  <motion.span
    className={`inline-block text-primary ${className}`}
    animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
    transition={{ duration: 3, repeat: Infinity }}
  >
    ✦
  </motion.span>
);

export const Sparkle = ({ className = "" }: { className?: string }) => (
  <motion.span
    className={`inline-block text-primary opacity-60 ${className}`}
    animate={{ opacity: [0.3, 1, 0.3] }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    ✨
  </motion.span>
);

export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={`w-8 h-8 text-primary ${className}`} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M5 20C10 15 20 10 35 18" />
    <path d="M28 12L35 18L28 24" />
  </svg>
);

export const Heart = ({ className = "" }: { className?: string }) => (
  <motion.span
    className={`inline-block text-accent ${className}`}
    animate={{ scale: [1, 1.2, 1] }}
    transition={{ duration: 1.5, repeat: Infinity }}
  >
    ♥
  </motion.span>
);
