import React from 'react';
import { Laptop, Smartphone, Tablet, Watch } from 'lucide-react';
import { motion } from 'motion/react';

interface CategoriesProps {
  onSelectCategory: (category: 'all' | 'mac' | 'iphone' | 'ipad' | 'watch') => void;
  activeCategory: 'all' | 'mac' | 'iphone' | 'ipad' | 'watch';
  isDarkMode: boolean;
}

export default function Categories({
  onSelectCategory,
  activeCategory,
  isDarkMode,
}: CategoriesProps) {
  
  const categories = [
    { id: 'mac', name: 'Mac Architecture', icon: Laptop, color: 'bg-indigo-500/10 text-indigo-500', label: 'Workstation' },
    { id: 'iphone', name: 'iPhone Flagships', icon: Smartphone, color: 'bg-emerald-500/10 text-emerald-500', label: 'Handset' },
    { id: 'ipad', name: 'iPad Multi-touch', icon: Tablet, color: 'bg-sky-500/10 text-sky-500', label: 'Slate' },
    { id: 'watch', name: 'Watch Wearables', icon: Watch, color: 'bg-amber-500/10 text-amber-500', label: 'Wrist' }
  ] as const;

  const handleCategoryClick = (id: 'mac' | 'iphone' | 'ipad' | 'watch') => {
    onSelectCategory(id);
    const targetElement = document.getElementById('products-section');
    if (targetElement) {
      // Smooth scroll to featured hardware
      const rect = targetElement.getBoundingClientRect();
      const currentPos = window.scrollY;
      window.scrollTo({
        top: rect.top + currentPos - 90,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="categories-section" className="w-full max-w-6xl mx-auto px-4 sm:px-12 py-12 select-none overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 text-center sm:text-left select-none"
      >
        <span className="text-[10px] font-bold tracking-[0.2em] text-[#0071e3] uppercase block mb-1.5 font-mono">
          EQUIPMENT LINEUP
        </span>
        <h2 className={`text-2.5xl sm:text-3xl font-bold tracking-tight ${
          isDarkMode ? 'text-white' : 'text-[#1d1d1f]'
        }`}>
          Select Architecture Lineup
        </h2>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {categories.map((cat) => {
          const IconComponent = cat.icon;
          const isSelected = activeCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              id={`cat-card-${cat.id}`}
              onClick={() => handleCategoryClick(cat.id)}
              variants={itemVariants}
              whileTap={{ scale: 0.97 }}
              className={`group flex flex-col items-center justify-center p-6 h-36 rounded-2xl border transition-premium w-full cursor-pointer relative overflow-hidden text-center shadow-premium-sm hover:shadow-premium-md hover:-translate-y-1 ${
                isSelected
                  ? 'border-[#0071e3] ring-4 ring-[#0071e3]/10 bg-[#0071e3]/5 dark:bg-[#0071e3]/5'
                  : isDarkMode
                    ? 'bg-[#000000] border-zinc-900'
                    : 'bg-white border-gray-150'
              }`}
            >
              {/* Corner spec tag that appears on hover */}
              <span className={`absolute top-2.5 right-3.5 text-[8px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-60 transition-opacity duration-300 font-mono ${
                isDarkMode ? 'text-zinc-500' : 'text-zinc-400'
              }`}>
                {cat.label}
              </span>

              {/* Pulsing visual representation with smooth hover actions */}
              <div className={`p-3 rounded-xl mb-3 transition-transform duration-[600ms] cubic-bezier(0.16,1,0.3,1) group-hover:scale-110 ${cat.color}`}>
                <IconComponent className="w-5.5 h-5.5 stroke-[1.25px]" />
              </div>

              <span className={`text-[11.5px] font-bold transition-all duration-350 ${
                isSelected 
                  ? 'text-blue-500 font-extrabold' 
                  : isDarkMode ? 'text-zinc-300' : 'text-[#1d1d1f]'
              }`}>
                {cat.name}
              </span>
            </motion.button>
          );
        })}
      </motion.div>

    </section>
  );
}
