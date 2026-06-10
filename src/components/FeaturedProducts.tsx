import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';
import { products } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturedProductsProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  activeCategory: 'all' | 'mac' | 'iphone' | 'ipad' | 'watch';
  onResetCategory: () => void;
  isDarkMode: boolean;
}

export default function FeaturedProducts({
  onSelectProduct,
  onAddToCart,
  activeCategory,
  onResetCategory,
  isDarkMode,
}: FeaturedProductsProps) {
  
  // Show filtered products based on the navbar or category selection
  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.98 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 1.5, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.97,
      y: 10,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    }
  };

  return (
    <section id="products-section" className="w-full max-w-6xl mx-auto px-4 sm:px-12 py-16 scroll-mt-24">
      
      {/* Header Area with Majestic Presentation Grid */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 select-none">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#0071e3] uppercase block mb-1.5 font-mono">
            FLAGSHIP MODELS
          </span>
          <h2 className={`text-2.5xl sm:text-3.5xl font-extrabold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#1d1d1f]'
          }`}>
            {activeCategory === 'all' ? 'The Complete Hardware Lineup' : `Discover ${activeCategory.toUpperCase()}`}
          </h2>
        </motion.div>

        {activeCategory !== 'all' && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            id="reset-filter-btn"
            onClick={onResetCategory}
            className="text-xs font-bold text-[#0071e3] hover:text-[#147ce5] transition-colors flex items-center gap-1 cursor-pointer bg-[#0071e3]/5 px-4.5 py-2 rounded-full border border-[#0071e3]/10"
          >
            Show All Premium Offers
          </motion.button>
        )}
      </div>

      {/* Grid of Product Cards with high fidelity transitions and staggers */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((p) => (
            <motion.article
              key={p.id}
              layout
              variants={cardVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              id={`product-card-${p.id}`}
              className={`card-shine group rounded-2xl overflow-hidden select-none border flex flex-col justify-between transition-premium relative shadow-premium-md hover:shadow-premium-lg hover:-translate-y-1.5 ${
                isDarkMode
                  ? 'bg-[#000000] border-zinc-900'
                  : 'bg-white border-gray-150'
              }`}
            >
              {/* Background gradient hint */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-500/[0.015] dark:to-white/[0.005] pointer-events-none" />

              {/* Top Product Image Container (Compact Photo Box with reflection mechanics) */}
              <div 
                className={`relative h-[210px] rounded-xl m-4 mb-2 flex items-center justify-center cursor-pointer overflow-hidden transition-premium ${
                  isDarkMode ? 'bg-[#050507]' : 'bg-gray-50/70'
                }`}
                onClick={() => onSelectProduct(p)}
              >
                {/* Visual Glare Ring behind product images */}
                <div className="absolute w-44 h-44 rounded-full bg-[#0071e3]/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Quick view overlay card action indicator */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 dark:bg-zinc-900/95 shadow-md backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Eye className="w-4 h-4 text-[#0071e3]" />
                </div>

                {/* Tag/Badge indicators depending on product features */}
                <span className="absolute top-4 left-4 z-10 text-[8.5px] font-black tracking-widest text-[#0071e3] bg-[#0071e3]/10 px-3.5 py-1 rounded-full uppercase font-mono border border-[#0071e3]/20">
                  {p.category}
                </span>

                <img
                  src={p.img}
                  alt={p.name}
                  referrerPolicy="no-referrer"
                  className="h-full max-h-[150px] w-auto object-contain transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] p-2 z-10"
                />
              </div>

              {/* Bottom Content Body */}
              <div className="p-6 pt-2.5 flex-grow flex flex-col justify-between z-10">
                <div>
                  {/* Header detail */}
                  <h3 
                    className={`font-bold text-base cursor-pointer hover:text-[#0071e3] transition-colors ${
                      isDarkMode ? 'text-zinc-100' : 'text-[#1d1d1f]'
                    }`}
                    onClick={() => onSelectProduct(p)}
                  >
                    {p.name}
                  </h3>
                  
                  {/* Product tagline */}
                  <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed min-h-[36px] font-medium ${
                    isDarkMode ? 'text-zinc-400' : 'text-[#6e6e73]'
                  }`}>
                    {p.tagline}
                  </p>
                </div>

                {/* Interaction Details and Purchasing Grid */}
                <div className="flex items-center justify-between gap-4 mt-5 pt-4.5 border-t border-zinc-800/10 dark:border-zinc-800/30">
                  <div className="flex flex-col select-none">
                    <span className="text-[8.5px] font-black uppercase tracking-widest text-zinc-400 font-mono">
                      STARTING AT
                    </span>
                    <span className={`text-[15px] font-extrabold tracking-tight ${
                      isDarkMode ? 'text-white' : 'text-[#1d1d1f]'
                    }`}>
                      ${p.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id={`buy-btn-${p.id}`}
                      onClick={() => onAddToCart(p)}
                      className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#0071e3] hover:bg-[#147ce5] text-white transition-premium active:scale-95 shadow-[0_4px_14px_rgba(0,113,227,0.25)] flex items-center gap-1.5 cursor-pointer hover:shadow-[0_8px_20px_rgba(0,113,227,0.35)]"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>

            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}
