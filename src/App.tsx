import React, { useState, useEffect } from 'react';
import { Language, CartItem, Rug } from './types';
import { PREMIUM_RUGS } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import RugCatalog from './components/RugCatalog';
import WeavingStory from './components/WeavingStory';
import ReviewSection from './components/ReviewSection';
import CartCheckout from './components/CartCheckout';
import Footer from './components/Footer';
import { Heart, ShoppingBag, Trash2, Sparkles, X, Star } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  
  // Custom Toasts for interactive feedback
  const [toast, setToast] = useState<{ messageAr: string; messageEn: string; visible: boolean }>({
    messageAr: '',
    messageEn: '',
    visible: false
  });

  const isAr = lang === 'ar';

  // Toggle RTL/LTR dynamically
  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isAr]);

  const showToast = (messageAr: string, messageEn: string) => {
    setToast({ messageAr, messageEn, visible: true });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4000);
  };

  // Cart operations
  const handleAddToCart = (rug: Rug) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.rug.id === rug.id);
      if (existing) {
        showToast(
          `تم تحديث الكمية لسجادة ${rug.nameAr} في الصندوق`,
          `Updated quantity for ${rug.nameEn} in your chest`
        );
        return prevCart.map((item) =>
          item.rug.id === rug.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      showToast(
        `تم إضافة سجادة ${rug.nameAr} الحرفية إلى صندوق مقتنياتك`,
        `Successfully added ${rug.nameEn} to your chest`
      );
      return [...prevCart, { rug, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (rugId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.rug.id === rugId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (rugId: string) => {
    const rugName = PREMIUM_RUGS.find(r => r.id === rugId);
    if (rugName) {
      showToast(
        `تمت إزالة ${rugName.nameAr} من صندوق المقتنيات`,
        `Discarded ${rugName.nameEn} from your chest`
      );
    }
    setCart((prevCart) => prevCart.filter((item) => item.rug.id !== rugId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Favorites operations
  const handleToggleFavorite = (rugId: string) => {
    const rug = PREMIUM_RUGS.find(r => r.id === rugId);
    setFavorites((prevFavs) => {
      const isAlreadyFav = prevFavs.includes(rugId);
      if (isAlreadyFav) {
        if (rug) {
          showToast(
            `تمت إزالة ${rug.nameAr} من قائمة مفضلاتك الآمنة`,
            `Removed ${rug.nameEn} from your favorites`
          );
        }
        return prevFavs.filter((id) => id !== rugId);
      } else {
        if (rug) {
          showToast(
            `تم حفظ ${rug.nameAr} في قائمة مفضلاتك الآمنة`,
            `Bookmarked ${rug.nameEn} into your favorites`
          );
        }
        return [...prevFavs, rugId];
      }
    });
  };

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for header height
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Find actual favorited rug objects
  const favoritedRugs = PREMIUM_RUGS.filter(rug => favorites.includes(rug.id));

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-amber-600/30 overflow-x-hidden flex flex-col justify-between">
      
      {/* Header bar Navigation */}
      <Header
        lang={lang}
        setLang={setLang}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />

      {/* Main Content Layout */}
      <main className="flex-grow">
        
        {/* Banner Hero */}
        <Hero
          lang={lang}
          onExploreClick={() => handleScrollToSection('catalog')}
        />

        {/* Traditional Carpet Catalog Showcase */}
        <RugCatalog
          lang={lang}
          onAddToCart={handleAddToCart}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* Handspun Weaving heritage backstory */}
        <WeavingStory 
          lang={lang} 
        />

        {/* Customer reviews */}
        <ReviewSection 
          lang={lang} 
        />

      </main>

      {/* Footer bar */}
      <Footer 
        lang={lang} 
      />

      {/* Shopping Cart Slider panel overlay */}
      <CartCheckout
        lang={lang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Wishlist Favorites Slideover Modal */}
      {isFavoritesOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" id="favorites-overlay">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm transition-opacity" onClick={() => setIsFavoritesOpen(false)}></div>
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10" dir={isAr ? 'rtl' : 'ltr'}>
            <div className="w-screen max-w-md bg-white text-stone-900 shadow-2xl flex flex-col h-full border-l border-stone-200">
              
              {/* Header */}
              <div className="px-6 py-5 bg-stone-900 text-stone-100 flex items-center justify-between border-b border-stone-850">
                <div className="flex items-center gap-2">
                  <Heart size={18} className="text-rose-500 fill-rose-500" />
                  <h3 className="font-serif font-black text-lg">
                    {isAr ? 'معرض المقتنيات المفضلة' : 'My Curated Whishlist'}
                  </h3>
                </div>
                <button
                  onClick={() => setIsFavoritesOpen(false)}
                  className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Favorites list view */}
              <div className="flex-grow p-6 overflow-y-auto space-y-4">
                {favoritedRugs.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <Heart size={36} className="text-stone-300 mx-auto" />
                    <p className="text-stone-500 text-xs font-semibold">
                      {isAr ? 'لم تحفظ أي قطعة فريدة في مفضلتك حتى الآن.' : 'No unique masterpieces bookmarked yet.'}
                    </p>
                    <button
                      onClick={() => {
                        setIsFavoritesOpen(false);
                        handleScrollToSection('catalog');
                      }}
                      className="px-4 py-2 bg-stone-950 text-stone-100 text-[10px] font-bold rounded-lg cursor-pointer"
                    >
                      {isAr ? 'تصفح الرواق الفريد' : 'Browse Legacy Gallery'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {favoritedRugs.map((rug) => (
                      <div
                        key={rug.id}
                        className="flex gap-4 p-3 rounded-xl border border-stone-150 bg-stone-50/50 hover:bg-stone-50 relative group"
                      >
                        <div className="h-16 w-16 bg-stone-900 rounded-lg overflow-hidden border border-stone-250 shrink-0">
                          <img
                            src={rug.image}
                            alt={isAr ? rug.nameAr : rug.nameEn}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow min-w-0 flex flex-col justify-between" dir={isAr ? 'rtl' : 'ltr'}>
                          <div>
                            <span className="text-[9px] uppercase font-bold tracking-wider text-amber-700 block">{isAr ? rug.originAr : rug.originEn}</span>
                            <h4 className="text-xs font-bold font-serif text-stone-900 truncate">{isAr ? rug.nameAr : rug.nameEn}</h4>
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-sm font-bold font-mono text-stone-900">${rug.price}</span>
                            
                            <div className="flex gap-1.5">
                              {rug.inStock ? (
                                <button
                                  onClick={() => {
                                    handleAddToCart(rug);
                                    setIsFavoritesOpen(false);
                                  }}
                                  className="px-2.5 py-1 bg-stone-900 hover:bg-amber-600 text-[10px] font-bold text-stone-100 hover:text-stone-950 rounded-md cursor-pointer transition-colors"
                                >
                                  {isAr ? 'اقتناء' : 'Acquire'}
                                </button>
                              ) : (
                                <span className="text-[9px] uppercase font-extrabold text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded">
                                  {isAr ? 'مقتناة' : 'Adopted'}
                                </span>
                              )}
                              <button
                                onClick={() => handleToggleFavorite(rug.id)}
                                className="text-stone-400 hover:text-rose-500 cursor-pointer p-0.5"
                                title={isAr ? 'حذف من المفضلة' : 'Discard item'}
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Interactive Toast notification feedback alert */}
      {toast.visible && (
        <div 
          className="fixed bottom-6 left-6 z-50 max-w-sm w-full bg-stone-950 border border-amber-600/35 text-stone-100 p-4 rounded-xl shadow-2xl flex items-center gap-3.5 animate-slide-up"
          role="alert"
          dir={isAr ? 'rtl' : 'ltr'}
        >
          <div className="h-9 w-9 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500 shrink-0">
            <Sparkles size={18} className="animate-spin-slow" />
          </div>
          <div className="flex-grow">
            <p className="text-xs font-bold leading-normal">
              {isAr ? toast.messageAr : toast.messageEn}
            </p>
          </div>
          <button 
            onClick={() => setToast((prev) => ({ ...prev, visible: false }))}
            className="text-stone-500 hover:text-stone-300 p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

    </div>
  );
}
