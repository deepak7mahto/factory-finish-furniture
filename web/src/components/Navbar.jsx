import React from 'react';
import { MessageCircle, PhoneCall, Sparkles, MapPin, BookOpen } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';
import { generateGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar({ activeCategory, onSelectCategory, siteSettings }) {
  const categories = [
    'All',
    'Sideboards & Consoles',
    'Display & Bar Cabinets',
    'LED Dressing Tables',
    'Fluted Wardrobes',
    'Pooja Mandirs'
  ];

  const announcement = siteSettings?.announcementBar || 'FACTORY-DIRECT SAVINGS: SAVE 40-50% VS RETAIL SHOWROOMS';
  const phoneDisplay = siteSettings?.phoneDisplay || siteConfig.phoneDisplay;
  const workshopLocation = siteSettings?.workshopLocation || 'Delhi NCR Workshop • Pan-India Delivery';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stoneWarm-200 shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold text-center flex items-center justify-center gap-x-2 sm:gap-x-3 shadow-sm">
        <span className="flex items-center justify-center gap-1.5 leading-snug">
          <Sparkles className="w-3.5 h-3.5 text-gold-200 shrink-0" />
          <span className="tracking-wide">{announcement}</span>
        </span>
        <span className="hidden md:inline text-gold-200">•</span>
        <span className="hidden md:flex items-center gap-1.5 text-gold-100 shrink-0">
          <MapPin className="w-3.5 h-3.5 text-gold-200 shrink-0" />
          <span>{workshopLocation}</span>
        </span>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 py-3 sm:py-0 sm:h-20">
          
          {/* Brand Logo & Name */}
          <div 
            onClick={() => onSelectCategory('All')} 
            className="cursor-pointer flex flex-col min-w-0 group"
          >
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-xl md:text-2xl font-bold tracking-wider sm:tracking-widest text-stoneWarm-900 font-display group-hover:text-gold-600 transition-colors whitespace-nowrap">
                FACTORY FINISH
              </span>
              <span className="hidden sm:inline-flex text-xs px-2 py-0.5 rounded-full bg-gold-100 border border-gold-300 text-gold-700 font-sans font-semibold tracking-normal whitespace-nowrap">
                DELHI ATELIER
              </span>
            </div>
            <span className="hidden sm:block text-xs text-stoneWarm-600 tracking-wider uppercase font-medium mt-0.5 truncate">
              Architectural Luxury • Direct Factory Workshop
            </span>
            <span className="sm:hidden text-[10px] text-stoneWarm-600 tracking-wider uppercase font-medium mt-0.5 truncate">
              Delhi Atelier • Direct Factory
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Design Guides Link */}
            <a
              href="/blog/"
              className="flex items-center gap-1.5 text-xs font-semibold text-stoneWarm-800 hover:text-gold-700 px-2.5 py-2 sm:px-3 rounded-lg bg-stoneWarm-100 hover:bg-stoneWarm-200 border border-stoneWarm-200 transition shadow-sm whitespace-nowrap"
              title="Design Guides & Buying Insights"
            >
              <BookOpen className="w-3.5 h-3.5 text-gold-600 shrink-0" />
              <span className="hidden sm:inline">Design Guides</span>
              <span className="sm:hidden">Guides</span>
            </a>

            {/* Phone Quick Call */}
            <a
              href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
              className="hidden md:flex items-center gap-2 text-xs font-semibold text-stoneWarm-800 hover:text-stoneWarm-950 px-3 py-2 rounded-lg border border-stoneWarm-300 bg-white hover:bg-stoneWarm-50 transition shadow-sm whitespace-nowrap"
              title="Call Workshop"
            >
              <PhoneCall className="w-3.5 h-3.5 text-gold-600 shrink-0" />
              <span>{phoneDisplay}</span>
            </a>

            {/* Direct WhatsApp CTA */}
            <a
              href={generateGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 sm:gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-emerald-900/15 transition transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white text-transparent shrink-0" />
              <span className="hidden sm:inline">WhatsApp Inquiry</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Category Filter Pills in Header */}
        <div className="flex items-center space-x-2 overflow-x-auto py-2.5 scrollbar-none border-t border-stoneWarm-200">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-stoneWarm-900 text-white shadow-sm'
                    : 'bg-white text-stoneWarm-700 hover:text-stoneWarm-950 hover:bg-stoneWarm-100 border border-stoneWarm-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
