
import React from 'react';
import { motion } from 'framer-motion';

interface SplitTextProps {
  text: string;
  delay?: number;
  duration?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({ 
  text, 
  delay = 0.08, 
  duration = 0.6 
}) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: delay,
        delayChildren: 0.1
      },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.span
      className="inline-flex flex-wrap"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          whileHover={{ 
            scale: 1.05, 
            color: "#fff", 
            textShadow: "0 0 15px rgba(255,255,255,0.3)" 
          }}
          className="mr-[0.25em] cursor-default transition-colors duration-200 text-white/90"
          style={{ display: "inline-block" }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};
