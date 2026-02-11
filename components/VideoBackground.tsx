
import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoBackgroundProps {
  src: string;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ src }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsLoading(false);
    video.addEventListener('playing', handlePlay);

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(e => console.error("Autoplay prevented:", e));
      });

      return () => {
        hls.destroy();
        video.removeEventListener('playing', handlePlay);
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(e => console.error("Autoplay prevented:", e));
      });
      return () => {
        video.removeEventListener('playing', handlePlay);
      };
    }
  }, [src]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#070612]">
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center bg-[#070612]"
          >
            <Loader2 className="w-8 h-8 text-white/20 animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="w-full h-full object-cover opacity-60"
        style={{ transform: 'scale(1.05)' }} // Subtle scale to prevent edge gaps
      />
      {/* Dark vignette overlay for depth */}
      <div className="absolute inset-0 bg-radial-gradient(circle, transparent 20%, #070612 100%) pointer-events-none" />
    </div>
  );
};
