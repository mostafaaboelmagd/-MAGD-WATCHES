import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  User,
  MapPin,
  Watch,
  MessageSquareQuote,
  Send,
  Lock,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductsGridSection from '../components/ProductsGridSection';
import { useReviews } from '../context/ReviewsContext';

function HomeReviewsSection() {
  const { settings, approvedReviews, addReview } = useReviews();

  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [watchName, setWatchName] = useState('');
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
      watchName,
      rating,
      comment,
    });

    if (ok) {
      setCustomerName('');
      setCity('');
      setWatchName('');
      setRating(5);
      setComment('');
      setSubmitted(true);
    }
  };

  const visibleReviews = (approvedReviews || []).slice(0, 4);

  return (
    <section
      dir="rtl"
      id="reviews-section"
      className="border-t border-[#EAE3D5] bg-[#FAF7F2]/60 py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* رأس القسم في المنتصف */}
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="inline-block text-[11px] font-bold tracking-wider text-[#B88933]">
            CUSTOMER FEEDBACK
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112A1E]">
            آراء وتقييمات عملائنا
          </h2>
          <p className="text-xs sm:text-sm text-[#5C6F64]">
            تجارب حقيقية لعملاء MAGD WATCHES ومساحة لمشاركة رأيك بكل سهولة
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1 rounded-full bg-white border border-[#EAE3D5] text-[#112A1E]">
              <Star className="w-3.5 h-3.5 fill-[#C89D54] text-[#C89D54]" />
              <span>{(approvedReviews || []).length} تقييم معتمد</span>
            </span>
          </div>
        </div>

        {/* الفورم في المنتصف */}
        <div className="max-w-2xl mx-auto w-full bg-white border border-[#EAE3D5] rounded-2xl p-6 sm:p-8 shadow-2xs">
          <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#F1ECE1]">
            <div className="text-right">
              <h3 className="text-base sm:text-lg font-extrabold text-[#112A1E]">
                اكتب رأيك الآن
              </h3>
              <p className="text-xs text-[#5C6F64] mt-0.5">
                شاركنا انطباعك عن الساعة والتغليف وسرعة التوصيل
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full shrink-0 ${
                settings?.isFormOpen
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                  : 'bg-[#FAF7F2] text-[#9E7322] border border-[#E2D5B8]'
              }`}
            >
              {settings?.isFormOpen ? 'استقبال التقييمات متاح' : 'مغلق مؤقتاً'}
            </span>
          </div>

          {!settings?.isFormOpen ? (
            <div className="py-8 px-5 sm:px-8 text-center space-y-4 bg-[#FAF7F2] rounded-2xl border border-[#E9E1CE]">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2D5B8] text-[#B88933] flex items-center justify-center mx-auto shadow-2xs">
                <Lock className="w-5 h-5" />
              </div>

              <div className="space-y-1.5 max-w-md mx-auto">
                <h4 className="font-extrabold text-sm sm:text-base text-[#112A1E]">
                  استقبال التقييمات الجديدة مغلق حالياً
                </h4>
                <p className="text-xs sm:text-sm text-[#5C6F64] leading-relaxed">
                  تم إيقاف نموذج إضافة الآراء مؤقتاً من قِبل الإدارة. يمكنك تصفح آراء عملائنا بالأسفل أو التواصل معنا مباشرة.
                </p>
              </div>

              <div className="pt-1 flex items-center justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F3EDE0] border border-[#DFD2B6] text-xs font-extrabold text-[#112A1E] transition-colors"
                >
                  <span>تواصل مع فريق MAGD WATCHES</span>
                  <ArrowLeft className="w-3.5 h-3.5 text-[#B88933]" />
                </Link>
              </div>
            </div>
          ) : submitted ? (
            <div className="py-8 px-5 text-center space-y-3 bg-[#FAF7F2] rounded-2xl border border-[#E9E1CE]">
              <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="font-extrabold text-sm sm:text-base text-[#112A1E]">
                تم إرسال تقييمك بنجاح
              </p>
              <p className="text-xs sm:text-sm text-[#5C6F64] max-w-md mx-auto leading-relaxed">
                نشكرك على ثقتك في MAGD WATCHES، وسيتم نشر تقييمك فور مراجعته واعتماده.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#112A1E] hover:bg-[#1D4632] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                إضافة رأي آخر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-right">
              <div>
                <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                  التقييم *
                </label>
                <div className="flex items-center justify-between bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl px-4 py-2.5">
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

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                  <User className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>الاسم الكامل *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="الاسم الكامل"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl text-[#112A1E] placeholder:text-[#8A9990] focus:outline-none focus:border-[#B88933] focus:bg-white transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B88933]" />
                    <span>المحافظة</span>
                  </label>
                  <input
                    type="text"
                    placeholder="القاهرة"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl text-[#112A1E] placeholder:text-[#8A9990] focus:outline-none focus:border-[#B88933] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                    <Watch className="w-3.5 h-3.5 text-[#B88933]" />
                    <span>الموديل أو الكود</span>
                  </label>
                  <input
                    type="text"
                    placeholder="MG-101"
                    value={watchName}
                    onChange={(e) => setWatchName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl text-[#112A1E] placeholder:text-[#8A9990] focus:outline-none focus:border-[#B88933] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                  <MessageSquareQuote className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>رأيك *</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="اكتب رأيك في جودة الساعة والتغليف والتوصيل..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DEC8] rounded-xl text-[#112A1E] placeholder:text-[#8A9990] focus:outline-none focus:border-[#B88933] focus:bg-white transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#112A1E] hover:bg-[#1D4632] text-white py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#C89D54]" />
                <span>إرسال الرأي</span>
              </button>
            </form>
          )}
        </div>

        {/* الآراء المعتمدة */}
        {visibleReviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white border border-[#EAE3D5] rounded-2xl p-5 flex flex-col justify-between space-y-2.5 text-right"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-extrabold text-sm text-[#112A1E]">
                      {rev.customerName}
                    </h4>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating
                              ? 'fill-[#C89D54] text-[#C89D54]'
                              : 'text-[#E2DDD2]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {(rev.city || rev.watchName) && (
                    <p className="text-xs text-[#6B7C72]">
                      {[rev.city, rev.watchName].filter(Boolean).join(' • ')}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-[#2C3E35] leading-relaxed pt-2 border-t border-[#F4EFE5]">
                    {rev.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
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
    </main>
  );
}