
import React from 'react';
import { motion } from 'framer-motion';

interface BlurInProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
}

export const BlurIn: React.FC<BlurInProps> = ({ 
  children, 
  duration = 0.6, 
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration, 
        delay, 
        ease: [0.22, 1, 0.36, 1] 
      }}
    >
      {children}
    </motion.div>
  );
};
