import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles, Sprout, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface HeroProps {
  lang: Language;
  onExploreClick: () => void;
}

const slides = [
  {
    image: 'https://i.ibb.co/Nnn9gnjL/IMG20260611185706.jpg',
    tagAr: 'زربية أسكوان كلاسيكية فاخرة',
    tagEn: 'Premium Classic Carpet',
    titleAr: 'زربية أسكوان بنقش مبهج دافئ',
    titleEn: 'Askouan Ornate Warm Carpet',
    descAr: 'تتميز بجاذبية ملمسها المنسوج بدقة متناهية ونقوشها الأصيلة التي تعبر عن الفخامة التراثية في كل تفصيل من تفاصيل صالونك.',
    descEn: 'Boasting rich geometric beauty and authentic textures crafted with extreme precision to elevate your daily home styling.',
    code: 'ASK-202'
  },
  {
    image: 'https://i.ibb.co/Y4JfrDPC/IMG20260611185709.jpg',
    tagAr: 'مفرش سرير مخملي وثير',
    tagEn: 'Premium Cozy Bedspread',
    titleAr: 'مفرش أسكوان الفردي الدافئ والناعم',
    titleEn: 'Askouan Single Cozy Bedspread',
    descAr: 'نعومة مخملية مخمل طبي وثير مريح للغاية في الاستعمال كغطاء رائع دافئ في الصالون أو غرف النوم الفاخرة.',
    descEn: 'Hypoallergenic lightweight construction offering peaceful tactile relaxation coupled with premium visual style.',
    code: 'ASK-302'
  },
  {
    image: 'https://i.ibb.co/Y7KsLZGL/IMG20260611185723.jpg',
    tagAr: 'وسائد صالون منقوشة بلمسات بربرية',
    tagEn: 'Accent Hand-spun Pillows',
    titleAr: 'وسائد صوفة تزيينية أمازيغية منوعة',
    titleEn: 'Tribal Border Accent Pillow Set',
    descAr: 'وسائد أنيقة منسوجة يدويًا بألوان متناغمة تمنح أثاث الصالونات لمسة عصرية فريدة تعكس فخر وعراقة الحرف اليدوية.',
    descEn: 'Traditional hand-guided accent pillows that instantly refresh the spatial energy of your luxury Moroccan seating.',
    code: 'ASK-402'
  }
];

export default function Hero({ lang, onExploreClick }: HeroProps) {
  const isAr = lang === 'ar';
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative bg-stone-950 text-stone-100 overflow-hidden py-12 md:py-20 lg:py-28" id="app-hero">
      {/* Background Decorative Rug image with modern dark overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/berber_rug_hero_1781281295867.jpg"
          alt="Premium Berber Rug"
          className="w-full h-full object-cover object-center opacity-30 transform scale-102 hover:scale-105 transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/85 to-stone-900/60"></div>
        {/* Subtle decorative geometric overlay pattern */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,#b45309_1px,transparent_1px),linear-gradient(-45deg,#b45309_1px,transparent_1px)] bg-[size:30px_30px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isAr ? 'lg:flex-row-reverse' : ''}`} dir={isAr ? 'rtl' : 'ltr'}>
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-start">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-500 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase animate-pulse">
              <Sparkles size={14} />
              <span>
                {isAr ? 'رواق الزرابي البربرية والشرقية النادرة' : 'EXQUISITE ARTISANAL HERITAGE'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight">
              {isAr ? (
                <>
                  اقتنِ <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">تاريخاً منقوشاً</span> باليد لصالون بيتك
                </>
              ) : (
                <>
                  Drape Your Space in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">Handwoven</span> History
                </>
              )}
            </h1>

            <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              {isAr 
                ? 'مجموعتنا المتفردة تُنسج يدوياً عبر شهور من الحب والصبر بواسطة أمهاتنا الحرفيات في جبال الأطلس المغربي ومشاغل الشرق العتيق. صوف مغزول طبيعي وألوان مستوحاة من البيئة البكر تدوم لأجيال.'
                : 'Every thread in our catalog is hand-spun and masterfully tied across months of dedicated craft by legendary weavers in the Moroccan High Atlas and Persia. Authentically sourced organic dyes and heirloom fibers that age beautifully for generations.'}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-500 text-stone-950 text-base font-bold rounded-lg shadow-lg hover:shadow-amber-500/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>{isAr ? 'تصفح كنز المجموعات' : 'Explore the Royal Gallery'}</span>
                {isAr ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </button>
              
              <a
                href="https://wa.me/212669733463"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-stone-900 border border-stone-700 hover:border-amber-500/50 hover:bg-stone-850 text-stone-205 text-stone-200 hover:text-amber-400 text-base font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isAr ? 'تواصل معنا عبر واتساب' : 'WhatsApp Contact'}</span>
              </a>
            </div>

            {/* Quick trust assurances */}
            <div className={`grid grid-cols-3 gap-3 md:gap-6 pt-6 border-t border-stone-800/60 max-w-lg mx-auto lg:mx-0 ${isAr ? 'text-right' : 'text-left'}`}>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-serif font-bold text-amber-500">100%</span>
                <span className="text-stone-400 text-[10px] md:text-xs">
                  {isAr ? 'صوف جبلي أصلي بكر' : 'Pure Virgin Wool'}
                </span>
              </div>
              <div className="flex flex-col border-x border-stone-800 px-3 md:px-6">
                <span className="text-2xl md:text-3xl font-serif font-bold text-amber-500">240+</span>
                <span className="text-stone-400 text-[10px] md:text-xs">
                  {isAr ? 'يوم عمل لكل قطعة' : 'Weaving Days / Rug'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-serif font-bold text-amber-500">1500+</span>
                <span className="text-stone-400 text-[10px] md:text-xs">
                  {isAr ? 'بيت مفعم بالجمال' : 'Luxury Homes Draped'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Floating Card Panel with interactive slider window */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="relative group w-full max-w-sm sm:max-w-md bg-stone-900 border border-stone-800 p-5 rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
              
              {/* Sliding Image Container */}
              <div className="relative rounded-xl overflow-hidden aspect-4/3 mb-4 border border-stone-800 bg-stone-950 group/slider">
                <img
                  src={slide.image}
                  alt={isAr ? slide.titleAr : slide.titleEn}
                  className="w-full h-full object-cover transition-all duration-700 ease-in-out transform hover:scale-105"
                  referrerPolicy="no-referrer"
                  key={currentSlide}
                />
                
                {/* Active Tag Overlay */}
                <div className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur border border-amber-500/40 px-2.5 py-1 rounded-md text-[10px] text-amber-400 font-bold tracking-wider font-mono">
                  {isAr ? slide.tagAr : slide.tagEn}
                </div>

                {/* Left/Right Arrows for manual sliding */}
                <button
                  type="button"
                  onClick={prevSlide}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-stone-950/75 hover:bg-amber-600 hover:text-stone-950 border border-stone-800 flex items-center justify-center text-stone-200 transition-all duration-200 cursor-pointer hover:scale-105"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-stone-950/75 hover:bg-amber-600 hover:text-stone-950 border border-stone-800 flex items-center justify-center text-stone-200 transition-all duration-200 cursor-pointer hover:scale-105"
                  aria-label="Next image"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Bullet Indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-stone-950/60 backdrop-blur px-2 py-1 rounded-full border border-stone-800/40">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentSlide ? 'w-4 bg-amber-500' : 'w-1.5 bg-stone-500'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Dynamic Information of Active Slide */}
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-base sm:text-lg text-stone-100 group-hover:text-amber-400 transition-colors">
                      {isAr ? slide.titleAr : slide.titleEn}
                    </h3>
                    <p className="text-xs text-stone-400">
                      {isAr ? `منتجات أسكوان الراقية • كود ${slide.code}` : `Askouan Signature • Code ${slide.code}`}
                    </p>
                  </div>
                  <div className="text-end shrink-0">
                    <span className="text-amber-500 font-bold text-sm sm:text-base block">
                      {isAr ? 'ابتداءً من 80 درهم' : 'Starts from 80 DH'}
                    </span>
                    <p className="text-[10px] text-stone-500 uppercase">{isAr ? 'توصيل مجاني' : 'Free Delivery'}</p>
                  </div>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed italic border-l-2 border-amber-500/50 pl-2">
                  {isAr ? `« ${slide.descAr} »` : `"${slide.descEn}"`}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] text-stone-400">
                  <div className="flex items-center gap-1.5 bg-stone-950 px-2.5 py-1.5 rounded-lg border border-stone-800">
                    <ShieldCheck size={12} className="text-amber-500" />
                    <span>{isAr ? 'جودة وتأثيث مثالي' : 'Premium Standard'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-stone-950 px-2.5 py-1.5 rounded-lg border border-stone-800">
                    <Sprout size={12} className="text-emerald-500" />
                    <span>{isAr ? 'خامات صحية أصيلة' : 'Cozy Materials'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
