import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgImgRef = useRef(null);
  const glowRef = useRef(null);
  const sparkleRef = useRef(null);
  const underlineRef = useRef(null);
  const discountRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      if (bgImgRef.current) {
        tl.fromTo(
          bgImgRef.current,
          { scale: 1.07, opacity: 0.75 },
          { scale: 1.01, opacity: 1, duration: 1.05, clearProps: 'opacity' },
          0
        );

        gsap.to(bgImgRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      tl.from(
        '.hero-stagger',
        {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        0.12
      );

      if (underlineRef.current) {
        tl.fromTo(
          underlineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: 'power2.out' },
          0.42
        );
      }

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          opacity: 0.55,
          scale: 1.1,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (sparkleRef.current) {
        gsap.to(sparkleRef.current, {
          rotate: 18,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (discountRef.current) {
        gsap.to(discountRef.current, {
          scale: 1.06,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      className="relative w-full min-h-[520px] sm:min-h-[560px] lg:min-h-[620px] flex items-center bg-[#FAF7F2] overflow-hidden border-b border-[#E6DEC8]"
    >
      {/* صورة الخلفية العريضة مع عمق حركة أثناء التمرير */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          ref={bgImgRef}
          src="/hero-banner.jpg"
          alt="تشكيلة ساعات MAGD WATCHES الفاخرة"
          className="w-full h-full object-cover object-[18%_center] lg:object-center will-change-transform"
        />

        {/* طبقة تدرج ناعمة على الموبايل والتابلت لضمان وضوح النص فوق تفاصيل الصورة */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/95 via-[#FAF7F2]/90 to-[#FAF7F2]/45 lg:hidden" />

        {/* توهج ذهبي خفيف ومتحرك في الخلفية */}
        <div
          ref={glowRef}
          className="hidden lg:block absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#B88933]/15 blur-3xl opacity-30 pointer-events-none"
        />
      </div>

      {/* المحتوى النصي على اليمين */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 text-right space-y-5 sm:space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#C89D54]/50 text-[#9E7322] text-xs font-bold shadow-2xs hover:-translate-y-0.5 transition-transform duration-200">
              <span ref={sparkleRef} className="inline-flex origin-center">
                <Sparkles className="w-3.5 h-3.5 text-[#B88933]" />
              </span>
              <span>تشكيلة MAGD WATCHES الحصرية</span>
            </div>

            <div className="hero-stagger space-y-2.5 sm:space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#112A1E] leading-[1.18]">
                أناقة الوقت <br />
                تبدأ من{' '}
                <span className="relative inline-block text-[#B88933]">
                  معصمك
                  <span
                    ref={underlineRef}
                    className="absolute -bottom-1 right-0 left-0 h-[3px] rounded-full bg-gradient-to-l from-[#B88933] to-transparent origin-right"
                  />
                </span>
              </h1>

              <p className="text-lg sm:text-2xl font-bold text-[#9E7322]">
                خصومات حصرية تصل حتى{' '}
                <span
                  ref={discountRef}
                  className="inline-block text-2xl sm:text-3xl font-extrabold text-[#112A1E]"
                >
                  40%
                </span>
              </p>
            </div>

            <p className="hero-stagger text-sm sm:text-base lg:text-lg text-[#2C3B33] font-medium leading-relaxed max-w-lg">
              ساعات مصممة بعناية تجمع بين عراقة الطابع الكلاسيكي ودقة التفاصيل العصرية، لترافق حضورك في كل مناسبة.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 bg-[#112A1E] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm font-bold hover:bg-[#1C4230] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] group"
              >
                <span>تسوق التشكيلة</span>
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
              </Link>

              <Link
                to="/shop?filter=new"
                className="inline-flex items-center gap-2 bg-white/95 border border-[#C89D54] text-[#112A1E] px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm font-bold hover:bg-white hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 shadow-2xs"
              >
                <span>وصل حديثاً</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}