import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  User,
  MapPin,
  MessageSquareQuote,
  Send,
  CheckCircle2,
  Sparkles,
  PenLine,
  X,
  ArrowLeft,
  ShieldCheck,
  Award,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductsGridSection from '../components/ProductsGridSection';
import { useReviews } from '../context/ReviewsContext';

function PromoBannerSection({
  badge = 'إصدارات مختارة بعناية',
  title = 'هل أنت مستعد لاقتناء ساعة تعبّر عن حضورك؟',
  subtitle = 'اكتشف تشكيلة MAGD WATCHES الفاخرة بتفاصيل دقيقة وخامات موثوقة مع تغليف أنيق يليق بالإهداء وتوصيل سريع لجميع المحافظات.',
  primaryCtaLabel = 'تسوّق التشكيلة الآن',
  primaryCtaTo = '/shop?filter=offers',
  secondaryCtaLabel = 'تصفح جميع الساعات',
  secondaryCtaTo = '/shop',
  watchImageSrc = '/hero-banner.jpg',
  watchImageAlt = 'ساعة MAGD WATCHES الذهبية بالمينا الأخضر',
}) {
  const [imgSrc, setImgSrc] = useState(watchImageSrc);

  return (
    <section
      dir="rtl"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pb-20"
    >
      <div className="relative overflow-hidden rounded-3xl bg-[#112A1E] text-[#FAF7F2] border border-[#C89D54]/35 shadow-[0_18px_45px_rgba(17,42,30,0.18)]">
        {/* خلفية البنر بصورة الساعة المندمجة على اليسار */}
        <img
          src={imgSrc}
          alt={watchImageAlt}
          onError={() => setImgSrc('/logo-magd.png')}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-left sm:object-[22%_center] opacity-85"
        />

        {/* تدرج أخضر داكن يحافظ على وضوح النصوص والأزرار */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#112A1E] via-[#112A1E]/88 to-[#112A1E]/25"
        />

        <div className="relative z-10 px-6 py-9 sm:px-10 sm:py-12">
          <div className="max-w-2xl space-y-4 text-right">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#112A1E]/75 border border-[#C89D54]/40 text-[#E8C98A] text-xs font-bold backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C89D54]" />
              <span>{badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-snug text-white">
              {title}
            </h2>

            <p className="text-xs sm:text-sm text-[#FAF7F2]/85 max-w-xl leading-relaxed">
              {subtitle}
            </p>

            {/* الزراران تحت الوصف مباشرة بعيداً عن الساعة */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to={primaryCtaTo}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C89D54] hover:bg-[#B88933] text-[#112A1E] font-extrabold text-xs sm:text-sm px-5 py-3 shadow-sm transition-colors"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>

              <Link
                to={secondaryCtaTo}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#112A1E]/75 hover:bg-[#1A3D2C] border border-white/25 text-white font-bold text-xs sm:text-sm px-5 py-3 backdrop-blur-xs transition-colors"
              >
                <span>{secondaryCtaLabel}</span>
                <ArrowLeft className="w-4 h-4 text-[#C89D54]" />
              </Link>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A1A12]/75 border border-white/15 text-[11px] font-semibold text-[#FAF7F2]/90 backdrop-blur-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C89D54]" />
                <span>تغليف فاخر جاهز للإهداء</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A1A12]/75 border border-white/15 text-[11px] font-semibold text-[#FAF7F2]/90 backdrop-blur-xs">
                <Award className="w-3.5 h-3.5 text-[#C89D54]" />
                <span>جودة وتفاصيل دقيقة</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeReviewsSection() {
  const { settings, approvedReviews, addReview } = useReviews();

  const [formExpanded, setFormExpanded] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!settings?.isSectionVisible) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!settings?.isFormOpen) return;

    const ok = addReview({
      customerName,
      city,
      rating,
      comment,
    });

    if (ok) {
      setCustomerName('');
      setCity('');
      setRating(5);
      setComment('');
      setSubmitted(true);
    }
  };

  const visibleReviews = (approvedReviews || []).slice(0, 3);

  return (
    <section
      dir="rtl"
      id="reviews-section"
      className="border-t border-[#EAE3D5] bg-[#FAF7F2]/65 py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#E6DEC8] text-xs font-bold text-[#112A1E] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B88933]" />
            <span>تجارب حقيقية</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#112A1E] leading-snug">
            ماذا يقول عملاؤنا عن{' '}
            <span className="font-serif-en text-[#B88933]">MAGD WATCHES</span>؟
          </h2>
        </div>

        {visibleReviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleReviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-white border border-[#EAE3D5] rounded-2xl px-6 py-7 shadow-[0_8px_24px_rgba(17,42,30,0.04)] flex flex-col justify-between text-center space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? 'fill-[#C89D54] text-[#C89D54]'
                            : 'text-[#E5DFD3]'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm text-[#1E2E26] leading-relaxed font-medium">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F2ECE0] space-y-0.5">
                  <h3 className="text-sm font-extrabold text-[#112A1E]">
                    {rev.customerName}
                  </h3>
                  {rev.city && (
                    <p className="text-xs text-[#6E7D74]">{rev.city}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="max-w-xl mx-auto w-full">
          {!settings?.isFormOpen ? (
            <div className="bg-white border border-[#E6DEC8] rounded-2xl px-6 py-4 text-center shadow-2xs">
              <p className="text-xs sm:text-sm font-bold text-[#4A5D53]">
                عذراً، استقبال آراء وتقييمات العملاء موقوف حالياً من قبل الإدارة.
              </p>
            </div>
          ) : !formExpanded ? (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormExpanded(true);
                }}
                className="inline-flex items-center gap-2 bg-[#112A1E] hover:bg-[#1C4230] text-white px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <PenLine className="w-4 h-4 text-[#C89D54]" />
                <span>أضف رأيك وتقييمك الآن</span>
              </button>
            </div>
          ) : (
            <div className="bg-white border border-[#EAE3D5] rounded-2xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(17,42,30,0.05)]">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#F2ECE0]">
                <h3 className="text-base font-extrabold text-[#112A1E]">
                  شاركنا رأيك في MAGD WATCHES
                </h3>
                <button
                  type="button"
                  onClick={() => setFormExpanded(false)}
                  aria-label="إغلاق النموذج"
                  className="p-1 rounded-lg text-[#6E7D74] hover:text-[#112A1E] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="py-6 px-4 text-center space-y-3 bg-[#FAF7F2] rounded-xl border border-[#EFE9DC]">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                  <p className="font-extrabold text-sm text-[#112A1E]">
                    تم إرسال تقييمك بنجاح
                  </p>
                  <p className="text-xs text-[#5C6F64]">
                    سيظهر تقييمك بعد مراجعته واعتماده من لوحة التحكم.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#112A1E] text-white text-xs font-bold hover:bg-[#1C4230] transition-colors cursor-pointer"
                  >
                    إضافة رأي آخر
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 text-right">
                  <div>
                    <label className="block text-xs font-bold text-[#112A1E] mb-1">
                      التقييم *
                    </label>
                    <div className="flex items-center justify-between bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl px-4 py-2">
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="cursor-pointer transition-transform hover:scale-105"
                            aria-label={`${star} نجوم`}
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= rating
                                  ? 'fill-[#C89D54] text-[#C89D54]'
                                  : 'text-[#D6CFC0]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-[#9E7322]">{rating} / 5</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1">
                        <User className="w-3.5 h-3.5 text-[#B88933]" />
                        <span>الاسم الكامل *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="الاسم الكامل"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#B88933]" />
                        <span>المحافظة</span>
                      </label>
                      <input
                        type="text"
                        placeholder="مثال: القاهرة"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1">
                      <MessageSquareQuote className="w-3.5 h-3.5 text-[#B88933]" />
                      <span>رأيك *</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="اكتب رأيك في جودة الساعة والتغليف والتوصيل..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#112A1E] hover:bg-[#1C4230] text-white py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C89D54]" />
                    <span>إرسال الرأي</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySection />

      <ProductsGridSection
        title="الأكثر مبيعاً"
        subtitle="الساعات الأكثر طلباً واختياراً من عملاء MAGD WATCHES"
        filterType="best"
        limit={4}
        viewAllLink="/shop?filter=best"
      />

      <div className="border-t border-[#EFEAE0]">
        <ProductsGridSection
          title="وصل حديثاً"
          subtitle="أحدث الإصدارات المضافة لتشكيلتنا"
          filterType="new"
          limit={8}
          viewAllLink="/shop?filter=new"
        />
      </div>

      <HomeReviewsSection />

      <PromoBannerSection watchImageSrc="/hero-banner.jpg" />
    </main>
  );
}