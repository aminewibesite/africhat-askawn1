import React from 'react';
import { Language } from '../types';
import { Mail, Phone, MapPin, Award, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const isAr = lang === 'ar';

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-850 pt-16 pb-8 font-sans select-none" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Footer section */}
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-stone-800/80 pb-12 ${isAr ? 'text-right' : 'text-left'}`} dir={isAr ? 'rtl' : 'ltr'}>
          
          {/* Brand/Heritage statement Column */}
          <div className="md:col-span-1.5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center font-serif text-stone-100 font-bold">
                أ
              </div>
              <h4 className="text-stone-100 font-serif font-black text-lg tracking-wide">
                {isAr ? 'أفرشة أسكوان' : 'Askouan Furnishings'}
              </h4>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed font-light">
              {isAr
                ? 'محل أفرشة أسكوان يقدم لكم أرقى وأجود الصالونات، الزرابي، والأفرشة المنزلية المريحة بأثمنة مناسبة ومنافسة ابتداءً من 80 درهم فقط. نسعد بخدمتكم وتوفير مستلزمات بيوتكم بأصالة وجودة عالية.'
                : 'Askouan Furnishings offers the finest premium salons, rugs, and comfortable home linen at highly competitive rates starting from just 80 DH. Proudly serving your home comfort styling needs.'}
            </p>
            <div className="flex gap-2">
              <span className="bg-stone-900 border border-stone-800 p-1.5 rounded text-amber-500 hover:text-amber-400 transition-colors">
                <ShieldCheck size={14} />
              </span>
              <span className="bg-stone-900 border border-stone-800 p-1.5 rounded text-amber-500 hover:text-amber-400 transition-colors">
                <Award size={14} />
              </span>
            </div>
          </div>

          {/* Operational hours column */}
          <div className="space-y-3">
            <h5 className="text-stone-100 font-bold text-xs uppercase tracking-widest">{isAr ? 'مواعيد ومعارض الاستقبال' : 'Atelier Hours'}</h5>
            <ul className="text-xs text-stone-400 space-y-2 font-mono">
              <li>{isAr ? 'السبت - الخميس: 9:00 ص - 8:00 م' : 'Sat - Thu: 09:00 AM - 08:00 PM'}</li>
              <li>{isAr ? 'الجمعة: مغرق للاستبراء والصلاة' : 'Friday: Prayers & Cleaning Cloak'}</li>
              <li className="text-amber-600 font-semibold">{isAr ? '• الشحن الجوي الدولي يعمل يومياً' : '• Continuous Airfreight Services'}</li>
            </ul>
          </div>

          {/* Contact Details column */}
          <div className="space-y-3">
            <h5 className="text-stone-100 font-bold text-xs uppercase tracking-widest">{isAr ? 'تواصل معنا مباشرة' : 'Direct Dispatch Line'}</h5>
            <ul className="text-xs text-stone-400 space-y-2">
              <li className="flex items-center gap-2.5">
                <Phone size={13} className="text-amber-500 shrink-0" />
                <a href="tel:0669733463" className="hover:text-amber-400 transition-colors font-mono">0669733463</a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={13} className="text-amber-500 shrink-0" />
                <a 
                  href="https://maps.app.goo.gl/PZjWotmFtPwYuxFv8" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-amber-400 transition-colors underline decoration-dotted"
                >
                  {isAr ? 'اضغط لفتح موقع المحل على الخريطة' : 'Click to view our shop map'}
                </a>
              </li>
            </ul>
          </div>

          {/* Elegant Map panel info */}
          <div className="space-y-3">
            <h5 className="text-stone-100 font-bold text-xs uppercase tracking-widest">{isAr ? 'موقعنا الجغرافي' : 'Store Location'}</h5>
            <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-3 text-[10px] text-stone-400 space-y-2">
              <p className="font-bold text-stone-200">{isAr ? 'أفرشة أسكوان' : 'Askouan Furnishings'}</p>
              <a 
                href="https://maps.app.goo.gl/PZjWotmFtPwYuxFv8" 
                target="_blank" 
                rel="noreferrer" 
                className="text-amber-400 hover:underline block font-semibold text-xs transition-colors"
              >
                {isAr ? '📍 فتح رابط الخريطة الجغرافية' : '📍 Open Google Maps Location'}
              </a>
              <div className="h-1 bg-amber-600/30 rounded overflow-hidden mt-1">
                <div className="w-full h-full bg-amber-500 animate-pulse"></div>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright section */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p dir={isAr ? 'rtl' : 'ltr'}>
            {isAr
              ? '© 2026 أفرشة أسكوان. صالونات، زرابي، وأفرشة منزلية راقية بجودة عالية.'
              : '© 2026 Askouan Furnishings. Salons, rugs, and high-quality home furnishings.'}
          </p>

          <div className="flex gap-1.5 items-center">
            <span>{isAr ? 'نُسج بكل حب للثقافة العربية' : 'Preserving the art of the handspun thread'}</span>
            <Heart size={10} className="text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
