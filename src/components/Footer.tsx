import React from 'react';
import { footerLinks } from '../data';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`w-full pt-14 pb-10 px-4 sm:px-12 transition-all duration-500 border-t ${
      isDarkMode 
        ? 'bg-[#000000] border-zinc-900 text-zinc-500' 
        : 'bg-[#f5f5f7] border-gray-200 text-[#6e6e73]'
    }`}>
      <div className="max-w-6xl mx-auto">
        
        {/* Core Multi Column Directory Layout with smaller clean text sizes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-[11px] select-none leading-relaxed">
          
          {/* Column 1: Shop and Learn */}
          <div className="space-y-4">
            <h4 className={`font-semibold text-xs ${isDarkMode ? 'text-zinc-200' : 'text-[#1d1d1f]'}`}>
              Shop and Learn
            </h4>
            <ul className="space-y-2">
              {footerLinks.shopLearn.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:underline transition-all duration-300 hover:text-zinc-300 dark:hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-4">
            <h4 className={`font-semibold text-xs ${isDarkMode ? 'text-zinc-200' : 'text-[#1d1d1f]'}`}>
              Services
            </h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:underline transition-all duration-300 hover:text-zinc-300 dark:hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Apple Store */}
          <div className="space-y-4">
            <h4 className={`font-semibold text-xs ${isDarkMode ? 'text-zinc-200' : 'text-[#1d1d1f]'}`}>
              Apple Store
            </h4>
            <ul className="space-y-2">
              {footerLinks.appleStore.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:underline transition-all duration-300 hover:text-zinc-300 dark:hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: About Apple */}
          <div className="space-y-4">
            <h4 className={`font-semibold text-xs ${isDarkMode ? 'text-zinc-200' : 'text-[#1d1d1f]'}`}>
              About Apple
            </h4>
            <ul className="space-y-2">
              {footerLinks.aboutApple.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:underline transition-all duration-300 hover:text-zinc-300 dark:hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Corporate Notes & copyright info */}
        <div className="mt-12 pt-8 border-t dark:border-zinc-900 border-gray-200/65 text-[10px] space-y-4">
          <p className="leading-normal">
            More ways to shop: <a href="#" className="text-blue-500 hover:underline">Find an Apple Store</a> or <a href="#" className="text-blue-500 hover:underline">other retailer</a> near you. Or call 1-800-MY-APPLE.
          </p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-zinc-400 dark:text-zinc-500 pt-1 select-none">
            <span className="text-[10px]">Copyright © {currentYear} Apple Inc. All rights reserved.</span>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-zinc-400 dark:text-zinc-500">
              <a href="#" className="hover:underline hover:text-zinc-700 dark:hover:text-zinc-300">Privacy Policy</a>
              <span className="text-zinc-300 dark:text-zinc-800">|</span>
              <a href="#" className="hover:underline hover:text-zinc-700 dark:hover:text-zinc-300">Terms of Use</a>
              <span className="text-zinc-300 dark:text-zinc-800">|</span>
              <a href="#" className="hover:underline hover:text-zinc-700 dark:hover:text-zinc-300">Sales and Refunds</a>
              <span className="text-zinc-300 dark:text-zinc-800">|</span>
              <a href="#" className="hover:underline hover:text-zinc-700 dark:hover:text-zinc-300">Legal</a>
              <span className="text-zinc-300 dark:text-zinc-800">|</span>
              <a href="#" className="hover:underline hover:text-zinc-700 dark:hover:text-zinc-300">Site Map</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
