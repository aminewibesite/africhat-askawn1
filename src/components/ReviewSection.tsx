import React, { useState } from 'react';
import { Language, ClientReview } from '../types';
import { CLIENT_REVIEWS } from '../data';
import { MessageSquare, Star, PlusSquare, Quote, Globe, Sparkles } from 'lucide-react';

interface ReviewSectionProps {
  lang: Language;
}

export default function ReviewSection({ lang }: ReviewSectionProps) {
  const isAr = lang === 'ar';
  const [reviews, setReviews] = useState<ClientReview[]>(CLIENT_REVIEWS);

  // Review Form States
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [city, setCity] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newReview: ClientReview = {
      id: `rev-${Date.now()}`,
      nameAr: isAr ? name : name,
      nameEn: isAr ? name : name,
      rating,
      date: new Date().toISOString().split('T')[0],
      commentAr: isAr ? comment : comment,
      commentEn: isAr ? comment : comment,
      countryAr: isAr ? city : 'Global Devotee',
      countryEn: isAr ? 'Rabat, Morocco' : city
    };

    setReviews([newReview, ...reviews]);
    setName('');
    setComment('');
    setCity('');
    setRating(5);
    setShowForm(false);
  };

  return (
    <section className="py-16 bg-stone-100 text-stone-900 border-t border-stone-200 select-none" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-600/10 border border-amber-600/30 text-amber-800 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <MessageSquare size={14} />
            <span>{isAr ? 'صدى ثقة عملائنا الكرام' : 'DEVOTIONALS FROM HOME CURATORS'}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">
            {isAr ? 'آراء وتجارب عملاء أفرشة أسكوان' : 'Elegance Approved Worldwide'}
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded"></div>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm">
            {isAr
              ? 'نهتم بتأثيث بيوتكم بالحب ونفخر بمشاركة قصص الأناقة والراحة التي يعبر عنها زوارنا وعملائنا.'
              : 'We take pride in furnishing your home with care, sharing stories of elegance and comfort custom styled for you.'}
          </p>
        </div>

        {/* Dynamic Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
              dir={isAr ? 'rtl' : 'ltr'}
            >
              <Quote className="absolute top-4 left-4 h-8 w-8 text-stone-100 rotate-180" />
              
              <div className="space-y-4 relative z-10">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'}
                    />
                  ))}
                </div>

                {/* Comment body */}
                <p className="text-stone-650 text-xs sm:text-sm leading-relaxed font-light italic">
                  {isAr ? rev.commentAr : rev.commentEn}
                </p>
              </div>

              {/* Author footer specs */}
              <div className="border-t border-stone-100 pt-4 mt-6 flex items-center justify-between text-xs">
                <div>
                  <strong className="font-bold text-stone-900 block">
                    {isAr ? rev.nameAr : rev.nameEn}
                  </strong>
                  <span className="text-stone-400 text-[10px] uppercase font-semibold flex items-center gap-1.5 mt-0.5">
                    <Globe size={11} className="text-amber-500" />
                    <span>{isAr ? rev.countryAr : rev.countryEn}</span>
                  </span>
                </div>
                <span className="text-stone-400 text-[10px] font-mono">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Form Activation Box */}
        <div className="mt-12 flex flex-col items-center">
          
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-stone-950 hover:bg-amber-600 text-stone-100 hover:text-stone-950 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow border border-transparent"
            >
              <PlusSquare size={16} />
              <span>{isAr ? 'شاركنا تقييم زربيتك الفريدة' : 'Submit Review For Your Purchase'}</span>
            </button>
          ) : (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-md max-w-xl w-full" dir={isAr ? 'rtl' : 'ltr'}>
              <h3 className="font-serif font-bold text-lg text-stone-900 mb-4 border-b border-stone-100 pb-2 text-center">
                {isAr ? 'فخورون بخدمتك • دوّن تقييمك' : 'Review Form • We Are Honored!'}
              </h3>
              
              <form onSubmit={handleSubmitReview} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">{isAr ? 'اسمك الكريم' : 'Full Name'}</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isAr ? 'الاسم واللقب...' : 'Name...'}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">{isAr ? 'المدينة / الدولة' : 'City, Country'}</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={isAr ? 'مثل: الرباط، المغرب' : 'e.g. London, UK...'}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">{isAr ? 'درجة الرضا والتقييم' : 'Evaluation Rating'}</label>
                  <div className="flex gap-2 justify-start items-center">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setRating(num)}
                        className="text-stone-300 hover:text-amber-500 transition-colors"
                      >
                        <Star
                          size={22}
                          className={num <= rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-stone-500 font-mono font-bold ml-2">({rating}/5)</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">{isAr ? 'تجربتك بكلمات صادقة' : 'Your Experience comment'}</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={isAr ? 'الرجاء وصف ملمس الصوف، دقة النقش، وتجاوب الشحن...' : 'Provide detail on premium texture, wool thickness and delivery feel...'}
                    rows={3}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-amber-500 focus:bg-white resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-grow py-2.5 bg-stone-900 border border-stone-900 hover:bg-amber-600 hover:border-amber-600 hover:text-stone-950 text-stone-100 text-xs font-black uppercase rounded-lg transition-all cursor-pointer text-center"
                  >
                    {isAr ? 'نشر التقييم فوراً' : 'Publish Review'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-bold rounded-lg border border-stone-200 transition-all cursor-pointer text-center"
                  >
                    {isAr ? 'إلغاء' : 'Cancel'}
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
