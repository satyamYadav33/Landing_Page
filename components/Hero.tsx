
import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { VideoBackground } from './VideoBackground';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#070612] flex items-center">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <VideoBackground src="https://customer-cbeadsgr09pnsezs.cloudflarestream.com/df176a2fb2ea2b64bd21ae1c10d3af6a/manifest/video.m3u8" />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070612] via-[#070612]/40 to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#070612] to-transparent z-10 pointer-events-none" />

      {/* Content Layer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col gap-10">
          
          {/* Badge & Typography Group */}
          <div className="flex flex-col gap-6">
            <BlurIn duration={0.6} delay={0.1}>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md w-fit cursor-default"
              >
                <Sparkles className="w-3.5 h-3.5 text-white/80 fill-white/10" />
                <span className="text-xs font-semibold text-white/70 uppercase tracking-widest">
                  Evolutionizing workflows
                </span>
              </motion.div>
            </BlurIn>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-medium leading-[1.1] text-white tracking-tight max-w-4xl">
              <div className="block overflow-hidden pb-2">
                <SplitText text="Empower Your Future" delay={0.06} />
              </div>
              <div className="block overflow-hidden">
                <SplitText text="With Advanced" delay={0.06} />{" "}
                <span className="font-serif-italic bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent italic">
                  <SplitText text="AI Systems." delay={0.06} />
                </span>
              </div>
            </h1>

            {/* Subtitle */}
            <BlurIn duration={0.8} delay={0.5}>
              <p className="text-white/60 text-lg md:text-xl font-normal leading-relaxed max-w-2xl balance">
                Automate complex tasks, gain predictive insights, and scale your operations 
                with the world's most intuitive AI integration platform.
              </p>
            </BlurIn>
          </div>

          {/* CTA Buttons */}
          <BlurIn duration={0.6} delay={0.8}>
            <div className="flex flex-wrap gap-5 items-center">
              <motion.a 
                href="#book-call" 
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#070612] font-bold transition-all"
              >
                <span>Book A Free Call</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
              </motion.a>
              
              <motion.a 
                href="#learn-more" 
                whileHover={{ backgroundColor: "rgba(255,255,255,0.15)", borderColor: "rgba(255,255,255,0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white font-semibold transition-all"
              >
                Explore platform
              </motion.a>
            </div>
          </BlurIn>

        </div>
      </div>
    </section>
  );
};
