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
        {/* صورة الساعة كخلفية كاملة للبانر مع تركيز الرؤية على اليسار */}
        <img
          src={imgSrc}
          alt={watchImageAlt}
          onError={() => setImgSrc('/logo-magd.png')}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-left sm:object-[20%_center] opacity-85"
        />

        {/* تدرج لوني أخضر داكن يحافظ على وضوح النصوص والأزرار على اليمين */}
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

            {/* نفس صف الأزرار الأفقي أسفل الوصف */}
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