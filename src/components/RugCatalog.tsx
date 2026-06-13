import React, { useState } from 'react';
import { Rug, Language } from '../types';
import { PREMIUM_RUGS } from '../data';
import { Search, SlidersHorizontal, Eye, Heart, ShoppingCart, MessageSquareCode, Clock, Compass, ShieldCheck, Check, Sparkles } from 'lucide-react';

interface RugCatalogProps {
  lang: Language;
  onAddToCart: (rug: Rug) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function RugCatalog({
  lang,
  onAddToCart,
  favorites,
  onToggleFavorite
}: RugCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [selectedRug, setSelectedRug] = useState<Rug | null>(null);
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  const isAr = lang === 'ar';

  const categories = [
    { key: 'all', labelAr: 'كل المنتجات والتشكيلات', labelEn: 'All Furnishings' },
    { key: 'salons', labelAr: 'صالونات مغربية راقية', labelEn: 'Premium Moroccan Salons' },
    { key: 'carpets', labelAr: 'زرابي عصرية وتقليدية', labelEn: 'Modern & Traditional Carpets' },
    { key: 'covers', labelAr: 'أغطية وأفرشة غرف النوم', labelEn: 'Bedsheet & Cover Suites' },
    { key: 'pillows', labelAr: 'وسائد وتلميطات تزيينية', labelEn: 'Decorative Pillows & Cushions' }
  ];

  // Filtering logic
  const filteredRugs = PREMIUM_RUGS.filter((rug) => {
    const matchesSearch =
      rug.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rug.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rug.descriptionAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rug.descriptionEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rug.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rug.originAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rug.originEn.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || rug.category === selectedCategory;
    const matchesStock = !showInStockOnly || rug.inStock;

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Sorting logic
  const sortedRugs = [...filteredRugs].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'weaving-days') return b.weavingTimeDays - a.weavingTimeDays;
    // Default: Popularity
    return b.reviewsCount - a.reviewsCount;
  });

  const handleWhatsappInquiry = (rug: Rug) => {
    const msg = isAr 
      ? `مرحباً أفرشة أسكوان، استفسر عن السجادة/الفراش: ${rug.nameAr} (كود: ${rug.code}) بثمن يبدأ من 80 درهم. هل يمكنني الحصول على تفاصيل إضافية للطلب؟`
      : `Hello Askouan Furnishings! I am inquiring about this rug: ${rug.nameEn} (Code: ${rug.code}), starting from 80 DH. Could you share more information on placing an order?`;
    window.open(`https://wa.me/212669733463?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section className="py-16 bg-stone-100 text-stone-900" id="catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">
            {isAr ? 'رواق القطع الفريدة الجاهزة' : 'The Signature Rug Collection'}
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded"></div>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? 'كل سجادة بالأسفل نُسجت بالكامل يدوياً، وهي قطعة متفردة لا تتكرر قط لتمنح بيتك طابعاً تاريخياً نادراً. نقوم بشحنها مباشرة من قلب جبال الأطلس المغربي ومشاغلنا المرموقة بالشرق.'
              : 'Each rug presented below is an unrepeatable, masterfully knotted piece of heritage art. Sourced directly from local high-atlas artisan workshops and imperial oriental loomhouses.'}
          </p>
        </div>

        {/* Filter Toolbar controls */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-stone-200/60 mb-8 space-y-4">
          <div className={`flex flex-col md:flex-row gap-4 items-center justify-between ${isAr ? 'md:flex-row-reverse' : ''}`} dir={isAr ? 'rtl' : 'ltr'}>
            
            {/* Search Bar input */}
            <div className="relative w-full md:max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-stone-400">
                <Search size={18} />
              </span>
              <input
                type="text"
                placeholder={isAr ? 'ابحث باسم السجادة، المنشأ، أو كود النسيج (مثال: BO-4091)...' : 'Search name, origin, material, or unique code (e.g. BO-4091)...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors ${isAr ? 'text-right' : ''}`}
              />
            </div>

            {/* Sort Dropdowns & Checks */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              
              {/* Checkbox for In Stock */}
              <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer bg-stone-50 hover:bg-stone-100 border border-stone-200/75 px-3 py-2 rounded-xl transition-all select-none">
                <input
                  type="checkbox"
                  checked={showInStockOnly}
                  onChange={(e) => setShowInStockOnly(e.target.checked)}
                  className="rounded border-stone-300 text-amber-600 focus:ring-amber-500 w-4 h-4"
                />
                <span>{isAr ? 'المتوفر في المخزن فقط' : 'Available Instock Only'}</span>
              </label>

              {/* Sort By selection */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-stone-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-stone-50 border border-stone-200/90 rounded-xl p-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500 text-stone-700 font-sans cursor-pointer"
                >
                  <option value="popular">{isAr ? 'الأكثر طلباً وشهرة' : 'Popularity'}</option>
                  <option value="rating">{isAr ? 'الأعلى تقييماً' : 'Artisan Rating 5★'}</option>
                  <option value="weaving-days">{isAr ? 'الأطول حياكةً يدوية' : 'Longevity: Days Woven'}</option>
                </select>
              </div>

            </div>
          </div>

          {/* Categories Grid Ribbon horizontal scroll */}
          <div className="border-t border-stone-100 pt-4 overflow-x-auto select-none scrollbar-thin">
            <div className={`flex gap-2 min-w-max pb-1 justify-start ${isAr ? 'flex-row-reverse' : 'flex-row'}`}>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-amber-600 text-stone-950 shadow-md font-bold'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900 border border-transparent'
                    }`}
                  >
                    {isAr ? cat.labelAr : cat.labelEn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Catalog Grid Cards */}
        {sortedRugs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200/60 p-6 space-y-4">
            <p className="text-stone-500 font-medium">
              {isAr ? 'لم نجد أي سجادة تطابق كلمات البحث هذه.' : 'We could not find any exquisite rugs matching your filters.'}
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setShowInStockOnly(false);
              }}
              className="px-4 py-2 bg-stone-950 text-stone-100 text-xs font-bold rounded-lg hover:bg-stone-850 cursor-pointer"
            >
              {isAr ? 'إعادة ضبط عوامل التصفية' : 'Reset Search Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedRugs.map((rug) => {
              const isFavorite = favorites.includes(rug.id);
              return (
                <div
                  key={rug.id}
                  className="group bg-white rounded-2xl border border-stone-200/70 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                >
                  {/* Photo area */}
                  <div className="relative aspect-4/3 overflow-hidden bg-stone-900">
                    <img
                      src={rug.image}
                      alt={isAr ? rug.nameAr : rug.nameEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Stock badge */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                      {rug.inStock ? (
                        <span className="bg-emerald-500/90 text-white backdrop-blur text-[10px] font-bold px-2.5 py-1 rounded-full uppercase shadow">
                          {isAr ? 'قطعة فريدة متوفرة' : 'Unique In Stock'}
                        </span>
                      ) : (
                        <span className="bg-stone-800/95 text-stone-400 backdrop-blur text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase">
                          {isAr ? 'مقتناة ورائجة (اطلب مثيلة)' : 'Sold Out / Commissionable'}
                        </span>
                      )}
                    </div>

                    {/* Left overlay badge for code */}
                    <span className="absolute bottom-3 left-3 bg-stone-950/80 backdrop-blur text-[10px] text-amber-500 font-mono font-bold px-2 py-0.5 rounded border border-stone-800">
                      {rug.code}
                    </span>

                    {/* Hover controls bar */}
                    <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button
                        onClick={() => setSelectedRug(rug)}
                        className="bg-white hover:bg-amber-500 text-stone-950 hover:text-stone-950 p-3 rounded-full shadow-lg transition-colors cursor-pointer"
                        title={isAr ? 'معاينة تفصيلية للحبكة' : 'Examine Weaving Details'}
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => onToggleFavorite(rug.id)}
                        className={`p-3 rounded-full shadow-lg transition-colors cursor-pointer ${
                          isFavorite ? 'bg-rose-500 text-white' : 'bg-white hover:bg-rose-500 text-stone-950 hover:text-white'
                        }`}
                        title={isAr ? 'أضف للمفضلة' : 'Add to Wishlist'}
                      >
                        <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
                      </button>
                    </div>
                  </div>

                  {/* Info area */}
                  <div className={`p-5 flex-grow flex flex-col justify-between ${isAr ? 'text-right' : 'text-left'}`} dir={isAr ? 'rtl' : 'ltr'}>
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center text-xs text-amber-700 font-semibold uppercase tracking-wider">
                        <span>{isAr ? rug.originAr : rug.originEn}</span>
                        <span className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded font-mono">{rug.size}</span>
                      </div>

                      <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-amber-800 transition-colors">
                        {isAr ? rug.nameAr : rug.nameEn}
                      </h3>

                      <p className="text-stone-605 text-xs line-clamp-2 leading-relaxed">
                        {isAr ? rug.descriptionAr : rug.descriptionEn}
                      </p>

                      {/* Specs pills indicator */}
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100 text-[10px] text-stone-500">
                        <div className="flex items-center gap-1.5">
                          <Clock size={12} className="text-amber-600 flex-shrink-0" />
                          <span>{isAr ? `حياكة ${rug.weavingTimeDays} يوم` : `${rug.weavingTimeDays} weaving days`}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Compass size={12} className="text-amber-600 flex-shrink-0" />
                          <span>{isAr ? `${rug.thicknessMm} ملم سمك` : `${rug.thicknessMm}mm depth`}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-stone-150">
                      <div>
                        <span className="text-stone-400 text-[10px] block font-medium tracking-wide uppercase">
                          {isAr ? 'السعر' : 'PRICE'}
                        </span>
                        <span className="text-sm font-semibold text-amber-700">
                          {isAr ? 'ابتداءً من 80 درهم' : 'Starts from 80 DH'}
                        </span>
                      </div>

                      {rug.inStock ? (
                        <button
                          onClick={() => onAddToCart(rug)}
                          className="px-4 py-2 bg-stone-950 hover:bg-amber-600 text-stone-100 hover:text-stone-950 text-xs font-bold rounded-lg transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingCart size={14} />
                          <span>{isAr ? 'اقتناء السجادة' : 'Acquire Rug'}</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleWhatsappInquiry(rug)}
                          className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-amber-800 hover:text-amber-900 text-[11px] font-bold rounded-lg border border-stone-200 transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquareCode size={13} />
                          <span>{isAr ? 'اطلب مطابقة يدوية' : 'Commission replica'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Custom Rug CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-stone-900 to-stone-950 border border-stone-800 text-stone-100 rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
          <div className="relative z-10 max-w-3xl space-y-4 text-center mx-auto" dir={isAr ? 'rtl' : 'ltr'}>
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase">
              <Sparkles size={12} />
              <span>{isAr ? 'تفصيل وتخصيص حسب قياس صالونك' : 'MADE-TO-MEASURE ORDER COMMISSION'}</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-100">
              {isAr ? 'هل تبحث عن مقاسات دقيقة لصالونك أو ألوان وتناسق خاص؟' : 'Seeking specific dimensions or contrasting custom patterns for your salon?'}
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed max-w-2xl mx-auto font-light">
              {isAr
                ? 'أفرشة أسكوان تفتح لك المجال لتفصيل صالونات مريحة وزرابي أنيقة بحسب الملمس والطلب والمقاس المرغوب. تواصل معنا لمشاركة التفاصيل والبدء فوراً.'
                : 'Askouan Furnishings helps you customize comfortable salons and premium carpets to fit your specific room requirements and aesthetic. Contact us to start your custom layout now.'}
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/212669733463"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs sm:text-sm font-black tracking-wider uppercase rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-amber-900/10 inline-flex items-center gap-2"
              >
                <span>{isAr ? 'تواصل معنا واطلب تفصيلك المخصص الآن' : 'Order Custom Salon & Carpets'}</span>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Product Details overlay Modal */}
      {selectedRug && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
          <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden border border-stone-200" dir={isAr ? 'rtl' : 'ltr'}>
            <button
              onClick={() => setSelectedRug(null)}
              className="absolute top-4 right-4 z-10 p-2 text-stone-400 hover:text-stone-900 bg-white/90 backdrop-blur rounded-full shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Product Preview photo */}
              <div className="relative bg-stone-900 aspect-square md:aspect-auto md:h-full">
                <img
                  src={selectedRug.image}
                  alt={isAr ? selectedRug.nameAr : selectedRug.nameEn}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-4 bg-stone-950/80 backdrop-blur text-xs text-amber-400 font-mono font-bold px-3 py-1 rounded shadow">
                  {isAr ? `كود القطعة: ${selectedRug.code}` : `Unique Code: ${selectedRug.code}`}
                </span>
              </div>

              {/* Product Specifications body */}
              <div className="p-6 md:p-8 space-y-5 max-h-[80vh] overflow-y-auto flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs text-amber-700 font-bold uppercase tracking-wider">
                    <span>{isAr ? selectedRug.originAr : selectedRug.originEn}</span>
                    <span className="bg-stone-100 text-stone-700 px-3 py-1 rounded-full font-mono">{selectedRug.size}</span>
                  </div>

                  <h3 className="font-serif font-black text-2xl text-stone-900">
                    {isAr ? selectedRug.nameAr : selectedRug.nameEn}
                  </h3>

                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-light">
                    {isAr ? selectedRug.descriptionAr : selectedRug.descriptionEn}
                  </p>

                  {/* Features detailed bullets checklist */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-stone-800 tracking-wider uppercase border-b border-stone-100 pb-1">
                      {isAr ? 'مزايا القطعة الملحمية' : 'HEIRLOOM ADVANTAGES'}
                    </h4>
                    <ul className="space-y-1.5 text-xs text-stone-600">
                      {(isAr ? selectedRug.featuresAr : selectedRug.featuresEn).map((feat, i) => (
                        <li key={i} className="flex gap-2 items-start">
                          <Check size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Complete specification listing */}
                  <div className="grid grid-cols-2 gap-3 bg-stone-50 p-4 rounded-xl text-xs text-stone-700 border border-stone-100">
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-semibold">{isAr ? 'خامة الغزل الرئيسية' : 'THREADS MATERIAL'}</span>
                      <strong className="font-medium text-stone-900">{isAr ? selectedRug.materialAr : selectedRug.materialEn}</strong>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-semibold">{isAr ? 'أيام التفصيل العقدية' : 'TIME SPENT WEAVING'}</span>
                      <strong className="font-medium text-stone-900">{isAr ? `${selectedRug.weavingTimeDays} يوماً كاملاً` : `${selectedRug.weavingTimeDays} Days`}</strong>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-semibold">{isAr ? 'سمك وبطانة الوبرة' : 'CARPET DEPTH'}</span>
                      <strong className="font-medium text-stone-900">{selectedRug.thicknessMm} ملم</strong>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-semibold">{isAr ? 'ضمان وثيقة الموثوقية' : 'AUTHENTICITY SEAL'}</span>
                      <strong className="font-medium text-emerald-700">{isAr ? 'مرفقة مع المعاينة' : 'Included with Certificate'}</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-stone-400 text-[10px] block font-bold">{isAr ? 'السعر التقديري' : 'ESTIMATED PRICE'}</span>
                    <span className="text-base sm:text-lg font-serif font-black text-amber-700">
                      {isAr ? 'ابتداءً من 80 درهم' : 'Starting from 80 DH'}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {selectedRug.inStock ? (
                      <button
                        onClick={() => {
                          onAddToCart(selectedRug);
                          setSelectedRug(null);
                        }}
                        className="px-5 py-3 bg-stone-950 hover:bg-amber-600 text-stone-100 hover:text-stone-950 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow"
                      >
                        <ShoppingCart size={15} />
                        <span>{isAr ? 'شراء القطعة' : 'Purchase Heirloom'}</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleWhatsappInquiry(selectedRug)}
                        className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow"
                      >
                        <MessageSquareCode size={15} />
                        <span>{isAr ? 'اطلب عمولة مثيلة عبر واتساب' : 'Inquire Commission on WhatsApp'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
}
