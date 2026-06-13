import React, { useState } from 'react';
import { Rug, CartItem, Language } from '../types';
import { ShoppingBag, Trash2, X, Plus, Minus, MapPin, Send, Gift, ShieldAlert, CreditCard } from 'lucide-react';

interface CartCheckoutProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (rugId: string, delta: number) => void;
  onRemoveItem: (rugId: string) => void;
  onClearCart: () => void;
}

export default function CartCheckout({
  lang,
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartCheckoutProps) {
  const isAr = lang === 'ar';
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Checkout inputs
  const [shippingName, setShippingName] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCountry, setShippingCountry] = useState('Morocco');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'wire'>('cod');
  const [includeGiftWrap, setIncludeGiftWrap] = useState(false);

  if (!isOpen) return null;

  const handleDispatchOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingPhone || !shippingAddress) return;

    // Package item list without static prices
    const itemsDescription = cartItems
      .map(
        (item) =>
          `• ${isAr ? item.rug.nameAr : item.rug.nameEn} (Code: ${item.rug.code}) x${item.quantity}`
      )
      .join('\n');

    const msg = isAr
      ? `طلب اقتناء أفرشة وسجاد من أفرشة أسكوان!\n` +
        `اسم العميل: **${shippingName}** | هاتف: ${shippingPhone}\n` +
        `العنوان: ${shippingAddress} (${shippingCountry})\n` +
        `طريقة الدفع المقترحة: ${paymentMethod === 'cod' ? 'الدفع عند الاستلام' : 'تحويل بنكي'}\n` +
        `تغليف كهدية: ${includeGiftWrap ? 'نعم' : 'لا'}\n\n` +
        `المنتجات المطلوبة:\n${itemsDescription}\n\n` +
        `الطلب بأثمنة تبدأ من 80 درهم. يرجى التواصل لتأكيد المقاسات وتحديد السعر النهائي النهائي.\n` +
        `شكراً لكم أفرشة أسكوان.`
      : `Furnishing & Rug Order from Askouan Furnishings!\n` +
        `Customer Name: **${shippingName}** | Phone: ${shippingPhone}\n` +
        `Delivery Address: ${shippingAddress} (${shippingCountry})\n` +
        `Preferred Payment: ${paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Direct Bank Wire'}\n` +
        `Luxury Gift Wrap: ${includeGiftWrap ? 'Yes' : 'No'}\n\n` +
        `Acquired Items:\n${itemsDescription}\n\n` +
        `Order at rates starting from 80 DH. Please contact us to confirm dimensions and the final price quote. Thank you!`;

    window.open(`https://wa.me/212669733463?text=${encodeURIComponent(msg)}`, '_blank');
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      {/* Blurred backdrop with close action */}
      <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10" dir={isAr ? 'rtl' : 'ltr'}>
        <div className="w-screen max-w-md bg-white text-stone-900 shadow-2xl flex flex-col h-full border-l border-stone-200">
          
          {/* Header */}
          <div className="px-6 py-5 bg-stone-900 text-stone-100 flex items-center justify-between border-b border-stone-800">
            <div className="flex items-center gap-2.5">
              <ShoppingBag size={20} className="text-amber-500" />
              <h2 className="text-lg font-serif font-bold" id="slide-over-title">
                {isAr ? 'صندوق اقتناء الزرابي' : 'Aquisition Chest'}
              </h2>
              <span className="text-xs bg-stone-800 px-2.5 py-0.5 rounded text-amber-500 font-mono">
                {cartItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Stepper indicators */}
          <div className="grid grid-cols-3 text-center text-[10px] uppercase font-bold tracking-wider py-3 border-b border-stone-100 bg-stone-50 select-none text-stone-400">
            <span className={`pb-1 ${step === 1 ? 'text-amber-600 border-b-2 border-amber-600' : ''}`}>
              {isAr ? '1. مراجعة السجاد' : '1. Catalog Room'}
            </span>
            <span className={`pb-1 ${step === 2 ? 'text-amber-600 border-b-2 border-amber-600' : ''}`}>
              {isAr ? '2. الشحن والتأكيد' : '2. Dispatching'}
            </span>
            <span className={`pb-1 ${step === 3 ? 'text-amber-600 border-b-2 border-amber-600' : ''}`}>
              {isAr ? '3. اكتمال الحجز' : '3. Completed!'}
            </span>
          </div>

          {/* Body */}
          <div className="flex-grow p-6 overflow-y-auto space-y-6">
            {step === 1 && (
              <>
                {cartItems.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="h-16 w-16 bg-stone-50 border border-stone-200 rounded-full flex items-center justify-center mx-auto text-stone-400">
                      <ShoppingBag size={24} />
                    </div>
                    <p className="text-stone-500 text-sm font-medium">
                      {isAr ? 'صندوق المقتنيات فارغ حالياً.' : 'Your acquisition chest is empty.'}
                    </p>
                    <button
                      onClick={onClose}
                      className="px-5 py-2.5 bg-stone-900 text-stone-100 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      {isAr ? 'تصفح سجاد الرواق' : 'Return to Gallery'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.rug.id}
                        className="flex gap-4 p-3 rounded-xl border border-stone-200/65 bg-stone-50/50 hover:bg-stone-50"
                      >
                        {/* image thumbnail */}
                        <div className="h-16 w-16 flex-shrink-0 bg-stone-900 rounded-lg overflow-hidden border border-stone-200">
                          <img
                            src={item.rug.image}
                            alt={isAr ? item.rug.nameAr : item.rug.nameEn}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* info name/price */}
                        <div className="flex-grow min-w-0 flex flex-col justify-between">
                          <div>
                            <h4 className="text-xs font-bold font-serif text-stone-900 truncate">
                              {isAr ? item.rug.nameAr : item.rug.nameEn}
                            </h4>
                            <div className="flex gap-2 text-[10px] text-stone-500 mt-0.5">
                              <span>{isAr ? item.rug.originAr : item.rug.originEn}</span>
                              <span>•</span>
                              <span>{item.rug.size}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-1">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-1.5 bg-stone-200/60 rounded-lg p-1">
                              <button
                                onClick={() => onUpdateQty(item.rug.id, -1)}
                                className="p-0.5 rounded hover:bg-white text-stone-600 transition-colors cursor-pointer"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="text-xs font-bold font-mono px-1">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQty(item.rug.id, 1)}
                                className="p-0.5 rounded hover:bg-white text-stone-600 transition-colors cursor-pointer"
                              >
                                <Plus size={10} />
                              </button>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-xs font-semibold text-amber-700">
                                {isAr ? 'تبدأ من 80 درهم' : 'From 80 DH'}
                              </span>
                              <button
                                onClick={() => onRemoveItem(item.rug.id)}
                                className="text-stone-400 hover:text-rose-500 transition-colors cursor-pointer"
                                title={isAr ? 'إزالة' : 'Discard'}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Clear button */}
                    <div className="flex justify-between items-center text-xs">
                      <button
                        onClick={onClearCart}
                        className="text-stone-400 hover:text-stone-900 transition-colors cursor-pointer underline"
                      >
                        {isAr ? 'تفريغ السلة بالكامل' : 'Empty chest'}
                      </button>
                    </div>

                    {/* Gifts wrapping option */}
                    <div className="p-3 bg-amber-50/50 border border-amber-200/50 rounded-xl flex items-start gap-2.5">
                      <Gift size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-stone-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={includeGiftWrap}
                            onChange={(e) => setIncludeGiftWrap(e.target.checked)}
                            className="rounded border-stone-300 text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
                          />
                          <span>{isAr ? 'ضم علبة هدايا وحبل ريفي للتغليف (+$15)' : 'Add rustic wax & premium gift wraps (+$15)'}</span>
                        </label>
                        <p className="text-[10px] text-stone-500 mt-0.5 leading-normal">
                          {isAr
                            ? '* نقوم بربط السجادة يدوياً بألياف النخيل مع بطاقة تهنئة مكتوبة بخط عربي فخم حسب اسم مهدى السجادة.'
                            : '* Your rug will be lovingly bound using real natural fibers and sealed with customized calligraphic greeting cards.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {step === 2 && (
              <form onSubmit={handleDispatchOrder} className="space-y-4">
                <h3 className="font-serif font-bold text-sm text-stone-900 uppercase tracking-wide border-b pb-1.5 flex items-center gap-1.5">
                  <MapPin size={14} className="text-amber-600" />
                  <span>{isAr ? 'بيانات الشحن الجوي والاتصال' : 'Air Shipping & Dispatching coordinates'}</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700">{isAr ? 'الاسم الكريم بالكامل' : 'Full Consignee Name'}</label>
                    <input
                      type="text"
                      required
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      placeholder={isAr ? 'الاسم واللقب...' : 'Name...'}
                      className="w-full bg-stone-50 border border-stone-200 p-2.5 rounded-lg focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700">{isAr ? 'رقم الهاتف (واتساب جاهز)' : 'Active WhatsApp Phone'}</label>
                    <input
                      type="tel"
                      required
                      value={shippingPhone}
                      onChange={(e) => setShippingPhone(e.target.value)}
                      placeholder="+212 600..."
                      className="w-full bg-stone-50 border border-stone-200 p-2.5 rounded-lg focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-stone-750">{isAr ? 'دولة المستقبل' : 'Destination'}</label>
                      <select
                        value={shippingCountry}
                        onChange={(e) => setShippingCountry(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 p-2.5 rounded-lg font-sans text-stone-700 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Saudi Arabia">{isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</option>
                        <option value="Morocco">{isAr ? 'المملكة المغربية' : 'Morocco'}</option>
                        <option value="UAE">{isAr ? 'الإمارات العربية المتحدة' : 'UAE'}</option>
                        <option value="Kuwait">{isAr ? 'دولة الكويت' : 'Kuwait'}</option>
                        <option value="Global">{isAr ? 'الولايات المتحدة وأوروبا' : 'US & Europe'}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-stone-750">{isAr ? 'طريقة السداد المفضلة' : 'Method'}</label>
                      <div className="flex gap-1.5 p-1 bg-stone-100 rounded-lg border border-stone-200">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('cod')}
                          className={`flex-1 py-1 rounded text-[10px] font-bold text-center cursor-pointer transition-all ${
                            paymentMethod === 'cod' ? 'bg-amber-600 text-stone-950 font-extrabold shadow' : 'text-stone-500'
                          }`}
                        >
                          {isAr ? 'عند الاستلام' : 'COD'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('wire')}
                          className={`flex-1 py-1 rounded text-[10px] font-bold text-center cursor-pointer transition-all ${
                            paymentMethod === 'wire' ? 'bg-amber-600 text-stone-950 font-extrabold shadow' : 'text-stone-500'
                          }`}
                        >
                          {isAr ? 'تحويل بنكي' : 'Wire'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-705">{isAr ? 'عنوان التوصيل السكني المفصل' : 'Full Residential Address lines'}</label>
                    <textarea
                      required
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder={isAr ? 'مثال: حي الرياض، شارع النخيل، فيلا رقم 4، الرياض، المملكة العربية السعودية' : 'e.g. Street, villa/apartment, block code, city...'}
                      rows={3}
                      className="w-full bg-stone-50 border border-stone-200 p-2.5 rounded-lg focus:outline-none focus:border-amber-500 focus:bg-white resize-none"
                    />
                  </div>
                </div>

                <div className="p-3 bg-stone-50/70 border border-stone-200 rounded-xl space-y-1.5 text-xs text-stone-600">
                  <div className="flex gap-2 items-start text-[11px]">
                    <CreditCard size={13} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'بعد إعلان رغبتك بالحجز، سيقوم ممثل متجرنا بمراجعة عقد النقاش وضمان سلامة السداة من عثرات الشحن للوصول الآمن.'
                        : 'Upon launching checkout details, we lock in your unique rug commission slot immediately.'}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                >
                  <Send size={14} />
                  <span>{isAr ? 'تأكيد وحجز طلبي عبر واتساب' : 'Reserve & Dispatch via WhatsApp'}</span>
                </button>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-10 space-y-4">
                <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  ✓
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-xl text-stone-900">
                    {isAr ? 'مبارك! تم إرسال حجز سجادتك الفريدة' : 'Your Masterwork Has Been Locked!'}
                  </h3>
                  <p className="text-stone-500 text-xs leading-normal max-w-sm mx-auto">
                    {isAr
                      ? 'تم رص وتغليف السجادة في مستودع دار الزربية وفتحنا نافذة التخاطب بواتساب معك. يرجى إملاء التأكيد من خلال الدردشة لإكمال الشحن الجوي الآمن إليك.'
                      : 'We verified the loom knot dimensions and exported client documentation. Follow up with our custom support on WhatsApp to complete tracking codes.'}
                  </p>
                </div>

                <div className="pt-4 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      onClearCart();
                      setStep(1);
                      onClose();
                    }}
                    className="px-5 py-3 bg-stone-950 text-stone-100 hover:bg-amber-600 hover:text-stone-950 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    {isAr ? 'إتمام الرحلة والتسوق' : 'Close and Return Shopping'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Receipt Summary */}
          {cartItems.length > 0 && step !== 3 && (
            <div className="px-6 py-5 bg-stone-50 border-t border-stone-200 space-y-3.5 select-none shrink-0" dir={isAr ? 'rtl' : 'ltr'}>
              <div className="space-y-1.5 text-xs text-stone-605">
                <div className="flex justify-between border-b border-stone-150 pb-2 mb-2 font-bold font-serif text-sm">
                  <span>{isAr ? 'الأسعار التقديرية للطلب' : 'Estimated Pricing'}</span>
                  <span className="text-amber-700 font-bold">{isAr ? 'تبدأ من 80 درهم' : 'Starts from 80 DH'}</span>
                </div>
                <p className="text-[11px] text-stone-500 leading-normal">
                  {isAr 
                    ? '* نظرًا لأن السعر يعتمد على المقاس ونوع الفراش، فإن أسعارنا تبدأ من 80 درهم. وسنقوم بالاتفاق معكم على الأبعاد والتأكيد النهائي عبر واتساب.'
                    : '* Since carpet pricing depends on custom sizing and fabrics, our rates start from 80 DH. Final quote will be confirmed with you via WhatsApp.'}
                </p>
              </div>

              {step === 1 && (
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3 bg-stone-950 hover:bg-amber-600 text-stone-100 hover:text-stone-950 text-xs font-black tracking-widest uppercase rounded-xl transition-all duration-200 cursor-pointer text-center flex items-center justify-center gap-1.5 shadow"
                >
                  <span>{isAr ? 'الانتقال لبيانات التوصيل' : 'Proceed to shipping window'}</span>
                </button>
              )}

              {step === 2 && (
                <button
                  onClick={() => setStep(1)}
                  className="w-full py-2 bg-stone-100 text-stone-600 text-[10px] font-bold rounded-lg border border-stone-200 transition-all cursor-pointer text-center"
                >
                  {isAr ? 'الرجوع لمراجعة المقتنيات' : 'Go back to review Items'}
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
