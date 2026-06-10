import React, { useState } from 'react';
import { ArrowRight, ShoppingCart, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface HeroProps {
  iphoneProduct: Product | undefined;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function Hero({ iphoneProduct, onSelectProduct, onAddToCart }: HeroProps) {
  if (!iphoneProduct) return null;

  // Track coordinates for the reactive interactive 3D metallic reflection and eclipse glow
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Normalize coordinates from -0.5 to 0.5
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Compute smooth spring translations based on coordinates
  const rotateXValue = coords.y * -12; // vertical rotate limits
  const rotateYValue = coords.x * 12; // horizontal rotate limits
  const glowTranslateX = coords.x * 45;
  const glowTranslateY = coords.y * 45;

  return (
    <section id="hero-banner" className="relative w-full max-w-6xl mx-auto px-4 sm:px-12 pt-4 pb-2 select-none">
      <div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="relative h-[530px] sm:h-[580px] w-full rounded-2xl overflow-hidden shadow-premium-lg bg-[#000000] flex flex-col items-center justify-between pt-14 pb-4 text-center group transition-premium border border-zinc-950 perspective-1000 bg-atmos-grid-dark cursor-crosshair"
      >
        {/* Cinematic Backdrop Atmospheric Glow (Tracks cursor state) */}
        <div className="absolute inset-0 select-none pointer-events-none overflow-hidden">
          {/* Main eclipse blue laser accent */}
          <div 
            className="w-96 h-96 bg-[#0071e3]/15 blur-[120px] rounded-full absolute top-[30%] left-[30%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translate(${glowTranslateX * 0.8}px, ${glowTranslateY * 0.8}px)`,
            }}
          />
          {/* Ambient Purple background shadow */}
          <div 
            className="w-80 h-80 bg-purple-600/10 blur-[130px] rounded-full absolute bottom-[-10%] right-[-10%] transition-transform duration-1500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translate(${glowTranslateX * -0.5}px, ${glowTranslateY * -0.5}px)`,
            }}
          />
          {/* Horizontal high-contrast glowing neon shelf */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#0071e3]/45 to-transparent shadow-[0_-10px_35px_rgba(0,113,227,0.4)]" />
        </div>

        {/* Hero Copy (Typography & Headings with Framer Motion Stagger sequence) */}
        <div className="relative z-10 px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-1.5 mb-3"
          >
            <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.25em] text-[#0071e3] font-bold uppercase font-mono bg-[#0071e3]/10 px-3.5 py-1 rounded-full border border-[#0071e3]/20">
              <Sparkles className="w-3 h-3 text-blue-400 animate-pulse" />
              TITANIUM ERA
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6.5xl font-bold text-white tracking-tighter leading-[1.03] mb-4 text-glow bg-clip-text bg-gradient-to-b from-white via-[#f5f5f7] to-[#86868b]"
          >
            {iphoneProduct.name}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-zinc-400 font-medium max-w-md mx-auto leading-relaxed tracking-tight mb-8"
          >
            {iphoneProduct.description}
          </motion.p>

          {/* Luxury Action Row: Features smooth magnetic buttons and spring micro-responses */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button
              id="hero-buy-btn"
              onClick={() => onAddToCart(iphoneProduct)}
              className="relative overflow-hidden group/btn px-8 py-3.5 rounded-full text-xs font-bold bg-[#0071e3] text-white hover:bg-[#147ce5] active:scale-[0.97] transition-premium shadow-[0_8px_24px_rgba(0,113,227,0.3)] hover:shadow-[0_12px_32px_rgba(0,113,227,0.5)] hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover/btn:translate-y-[0%] transition-transform duration-500" />
              <ShoppingCart className="w-4 h-4 shrink-0 transition-transform group-hover/btn:scale-110" />
              <span>Purchase Flagship</span>
            </button>

            <button
              id="hero-learn-more-btn"
              onClick={() => onSelectProduct(iphoneProduct)}
              className="relative overflow-hidden group/learn px-8 py-3.5 rounded-full text-xs font-bold border border-zinc-800 text-zinc-300 hover:border-[#0071e3] hover:text-white hover:bg-[#0071e3]/5 active:scale-[0.97] transition-premium hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore Directives</span>
              <ArrowRight className="w-4 h-4 text-zinc-400 transition-transform duration-500 group-hover/learn:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Hero Interactive Parallax Smartphone Asset */}
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 2.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[480px] h-[230px] sm:h-[280px] flex items-end justify-center z-10"
          style={{
            transformStyle: 'preserve-3d',
            perspective: 800
          }}
        >
          {/* Dynamic shadows below the device that stretch/squash based on hover coordinates */}
          <div 
            className="absolute bottom-[-10px] w-[260px] h-[30px] blur-[30px] bg-black/80 rounded-full transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateX(${glowTranslateX * -0.4}px) scaleX(${isHovered ? 1.15 : 1})`,
            }}
          />

          <img
            id="hero-device-img"
            src={iphoneProduct.img}
            alt={iphoneProduct.name}
            referrerPolicy="no-referrer"
            className="h-full w-auto object-contain max-h-[220px] sm:max-h-[270px] drop-shadow-[0_35px_70px_rgba(0,0,0,0.95)] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] animate-float"
            style={{
              transform: `rotateX(${rotateXValue}deg) rotateY(${rotateYValue}deg) translateZ(30px) scale(${isHovered ? 1.05 : 1})`,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
