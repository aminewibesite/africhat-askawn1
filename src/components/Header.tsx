import React, { useState } from 'react';
import { ShoppingBag, Globe, Menu, X, Phone, Heart } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (id: string) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
}

export default function Header({
  lang,
  setLang,
  cartCount,
  onOpenCart,
  onScrollToSection,
  favoritesCount,
  onOpenFavorites
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAr = lang === 'ar';

  const menuItems = [
    { id: 'catalog', labelAr: 'المجموعات الراقية', labelEn: 'Royal Collections' },
    { id: 'spinning-story', labelAr: 'أصالة الحرفة', labelEn: 'Our Heritages' },
    { id: 'testimonials', labelAr: 'آراء العملاء', labelEn: 'Artisan Devotees' }
  ];

  const toggleLanguage = () => {
    setLang(isAr ? 'en' : 'ar');
  };

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 text-stone-100 font-sans" id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="relative w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-900/20">
              <span className="font-serif text-xl font-bold text-stone-100">أ</span>
              <div className="absolute inset-0.5 border border-stone-300/30 rounded"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight font-serif text-stone-100">
                {isAr ? 'أفرشة أسكوان' : 'Askouan Furnishings'}
              </h1>
              <p className="text-[10px] tracking-widest text-amber-500 uppercase">
                {isAr ? 'صالونات، زرابي، وأفرشة منزلية راقية' : 'Premium Salons, Rugs & Furnishings'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-4 items-center" dir={isAr ? 'rtl' : 'ltr'}>
            <div className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse space-x-reverse' : 'flex-row'} space-x-1 lg:space-x-3`}>
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="px-3 py-2 text-sm font-medium text-stone-300 hover:text-amber-400 hover:bg-stone-800/50 rounded-md transition-all duration-200 cursor-pointer"
                >
                  {isAr ? item.labelAr : item.labelEn}
                </button>
              ))}
            </div>
          </nav>

          {/* Actions Menu */}
          <div className="flex items-center gap-2 sm:gap-4 select-none">
            {/* Contact quicklink */}
            <a 
              href="https://wa.me/212669733463" 
              target="_blank" 
              rel="noreferrer"
              className="hidden lg:flex items-center gap-2 text-stone-300 hover:text-amber-400 text-sm bg-stone-800 hover:bg-stone-750 px-3 py-1.5 rounded-full border border-stone-700/60 transition-all duration-200"
            >
              <Phone size={14} className="text-amber-500" />
              <span>{isAr ? 'استشارة واتساب' : 'WhatsApp Guide'}</span>
            </a>

            {/* Language Selection */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 md:py-2 text-xs md:text-sm text-stone-300 hover:text-amber-400 hover:bg-stone-800 rounded-lg border border-stone-800 transition-all cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe size={16} className="text-amber-500" />
              <span className="hidden sm:inline font-medium">
                {isAr ? 'English' : 'العربية'}
              </span>
              <span className="text-[10px] bg-stone-800 px-1.5 py-0.5 rounded text-amber-300 font-mono">
                {isAr ? 'EN' : 'AR'}
              </span>
            </button>

            {/* Favorites Icon */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 text-stone-300 hover:text-rose-400 hover:bg-stone-800 rounded-full transition-all cursor-pointer"
              aria-label="Favorites"
            >
              <Heart size={20} className={favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 block h-5 w-5 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-stone-900">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Bag */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 text-stone-300 hover:text-amber-400 hover:bg-stone-800 rounded-full transition-all cursor-pointer"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 block h-5 w-5 rounded-full bg-amber-500 text-[10px] font-bold text-stone-950 flex items-center justify-center ring-2 ring-stone-900 font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-stone-300 hover:text-amber-400 hover:bg-stone-800 rounded-lg cursor-pointer"
              aria-label="Toggle main menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-900 border-t border-stone-800 animate-slide-down">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-center">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full px-4 py-3 text-base font-medium text-stone-300 hover:text-amber-400 hover:bg-stone-800 rounded-md transition-all text-center"
              >
                {isAr ? item.labelAr : item.labelEn}
              </button>
            ))}
            <a 
              href="https://wa.me/212669733463" 
              target="_blank" 
              rel="noreferrer"
              className="flex justify-center items-center gap-2 text-stone-300 hover:text-amber-400 py-3 mx-4 border-t border-stone-800/80 mt-2"
            >
              <Phone size={16} className="text-amber-500" />
              <span>{isAr ? 'استشارة عبر واتساب' : 'WhatsApp Guide Consulting'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
