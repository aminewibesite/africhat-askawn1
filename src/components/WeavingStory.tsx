import React, { useState } from 'react';
import { Language } from '../types';
import { Sprout, Users, Hammer, Award, Sparkles, BookOpen, Layers } from 'lucide-react';

interface WeavingStoryProps {
  lang: Language;
}

export default function WeavingStory({ lang }: WeavingStoryProps) {
  const isAr = lang === 'ar';
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      titleAr: 'جَز وغَسْل الصوف الأطلسي',
      titleEn: 'Atlas Shearing and Washing',
      descriptionAr: 'يُجز الصوف الطازج يدوياً من سلالات أغنام جبال الأطلس الكبير الدافئة. يتم غسله سبع مرات في مياه الأنهار العذبة وتجفيفه تحت أشعة شمس الصحراء لتخليصه من الشوائب مع الاحتفاظ بنعومته الطبيعية الفريدة ولينه الداكن.',
      descriptionEn: 'Highland wool is sheared by hand from free-roaming mountain sheep. Sourced from the cold peaks, it is purified in fresh flowing rivers and sun-dried in the Sahara desert to retain organic silkiness and ultimate warmth strength.',
      icon: <Layers size={20} />
    },
    {
      titleAr: 'الغَزل والبرم المغزلي اليدوي',
      titleEn: 'Manual Hand Spinning',
      descriptionAr: 'تقوم الجدّات الحرفيات ببرم الصوف خيطاً بخيط باستخدام المغازل الخشبية التقليدية الموروثة عبر الأجيال. هذه المرحلة الدقيقة تحدد مدى سمك السجادة ومقاومتها للتمزق عبر السنين.',
      descriptionEn: 'Passionate grandmothers spin clusters of wool into durable threads using centuries-old wooden drop spindles. This delicate slow phase dictates the distinct pile density and long generations of structural life underfoot.',
      icon: <Layers size={20} />
    },
    {
      titleAr: 'الصباغة العضوية بمستخلصات النباتات',
      titleEn: 'Organic Botanical Dyeing',
      descriptionAr: 'أرقى ميزات السجاد الشرقي والبوهيمي تكمن في صباغته المستخرجة من قشر الرمان المطحون للون الأصفر المغري، وجذور الفوّة العطرية والجرجير للون التراكوتا البراق، والنيلي الصحراوي للون الأزرق الملكي.',
      descriptionEn: 'Pure, synthetic-free vegetable baths code our wool with deep life. Sweet pomegranate skins yield soft goldens; madder roots yield rust sand terracottas; desert indigo rock powders brew breathtaking depths of blue.',
      icon: <Sprout size={20} />
    },
    {
      titleAr: 'نصب النُّول الخشبي وهندسة العقد',
      titleEn: 'Erecting the Loom and Knot Density',
      descriptionAr: 'تُشد الخيوط الطولية (السَّداة) بإحكام فائق على هيكل النول الخشبي العمودي. وتصمم الحرفية هندسة الرموز ذهنياً من وحي الطبيعة وحكايات الحياة اليومية للقبيلة دون رسم مسبق.',
      descriptionEn: 'Long-warp threads are custom tightened onto majestic vertical timber frames. Master weavers sketch highly sophisticated geometric diamond lines and spiritual clan protectors directly onto the canvas by memory.',
      icon: <Hammer size={20} />
    },
    {
      titleAr: 'الحياكة وربط العقد وصقل الوبرة',
      titleEn: 'Hand Knotting and High Pile Finishing',
      descriptionAr: 'تُربط آلاف عقد الصوف المزدوجة بمهارة خارقة كل يوم بلمسة واحدة تلو الأخرى. وبمجرد اكتمال صف كامل، تُقطع الوبرة بواسطة شفرات نصل خاصة بدقة متناهية للحصول على السُمك القطيفة المطلوب.',
      descriptionEn: 'Tens of thousands of double knots are tied singularly onto the warps. Upon completing each horizontal thread row, special curved shears trim the excess wool, sculpting three-dimensional plushness designed to endure for ages.',
      icon: <Sparkles size={20} />
    }
  ];

  return (
    <section className="py-16 bg-stone-50 border-t border-stone-200 select-none" id="spinning-story">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title describing local heritage */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-600/10 border border-amber-600/30 text-amber-800 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <BookOpen size={14} />
            <span>{isAr ? 'أصالة الحرفة والتقاليد' : 'TRADITIONAL ECO-SENSITIVE CRAFTSMANSHIP'}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">
            {isAr ? 'حكاية وتنسيق الأفرشة والزرابي: كيف تولد الجودة؟' : 'The Legacy of Askouan Comfort & Fabric'}
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded"></div>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm">
            {isAr
               ? 'كل قطعة في أفرشة أسكوان تصنع بدقة متناهية بداية من عزل الخيوط وانتقاء الصوف والصباغات الطبيعية، لتكتمل مع روعة التفصيل وتأثيث صالوناتكم الراقية دافئة ومحبوبة.'
               : 'Every item in our collection is crafted with sheer precision from threads selection, natural dye purification, to final tailored sizing to bring cozy Moroccan warmth straight to your dwelling.'}
          </p>
        </div>

        {/* Process layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Right sidebar: steps choices list */}
          <div className="lg:col-span-4 space-y-3.5 order-2 lg:order-1">
            {steps.map((st, index) => {
              const active = activeStep === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`w-full p-4 rounded-2xl border text-start flex items-center gap-4 transition-all duration-300 transform cursor-pointer ${
                    active
                      ? 'bg-stone-900 text-stone-100 border-stone-900 shadow-lg scale-102'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-305 hover:bg-stone-100/50'
                  } ${isAr ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
                >
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${active ? 'bg-amber-500 text-stone-950' : 'bg-stone-100 text-stone-600'}`}>
                    0{index + 1}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xs sm:text-sm font-bold tracking-tight">
                      {isAr ? st.titleAr : st.titleEn}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Left panel: Detailed process card with illustration */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[360px]" dir={isAr ? 'rtl' : 'ltr'}>
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>

              <div className="space-y-6">
                
                {/* Header indicators */}
                <div className={`flex items-center gap-3 ${isAr ? 'justify-start' : 'justify-start'}`}>
                  <div className="h-12 w-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-700 font-bold shadow-sm">
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-700 block font-bold uppercase tracking-widest">
                      {isAr ? `المرحلة السامية 0${activeStep + 1} من 05` : `STAGE 0${activeStep + 1} OF 05`}
                    </span>
                    <h3 className="font-serif font-black text-xl sm:text-2xl text-stone-900">
                      {isAr ? steps[activeStep].titleAr : steps[activeStep].titleEn}
                    </h3>
                  </div>
                </div>

                {/* Description details line */}
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-light">
                  {isAr ? steps[activeStep].descriptionAr : steps[activeStep].descriptionEn}
                </p>

                {/* Trust parameter bullets */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-100">
                  <div className="flex gap-2 items-center">
                    <Users size={16} className="text-amber-600" />
                    <span className="text-[11px] text-stone-500 font-medium">
                      {isAr ? 'بأيدي نساء حرفيات بالكامل' : 'Woven entirely by women partners'}
                    </span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Award size={16} className="text-emerald-600" />
                    <span className="text-[11px] text-stone-500 font-medium">
                      {isAr ? 'صديق للبيئة وطبيعي 100٪' : '100% natural organic carbon offset'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Dynamic decorative tribal layout sketch */}
              <div className="mt-8 bg-stone-50 p-4 rounded-2xl border border-stone-100 flex items-center justify-between text-xs text-stone-500 font-serif">
                <span>{isAr ? 'فخر التراث الحرفي الصباغي' : 'Ancient mountain dye & wool guild certified'}</span>
                <span className="text-amber-600 animate-pulse font-sans font-bold">★ ★ ★ ★ ★</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
