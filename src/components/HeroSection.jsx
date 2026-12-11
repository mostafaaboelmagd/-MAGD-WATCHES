import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroSection() {
  return (
    <section
      dir="rtl"
      className="relative w-full min-h-[520px] sm:min-h-[560px] lg:min-h-[620px] flex items-center bg-[#FAF7F2] overflow-hidden border-b border-[#E6DEC8]"
    >
      {/* صورة الخلفية العريضة مع حركة تكبير هادئة ومستمرة */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <motion.img
          src="/hero-banner.jpg"
          alt="تشكيلة ساعات MAGD WATCHES الفاخرة"
          initial={{ scale: 1.07, opacity: 0.85 }}
          animate={{ scale: [1.03, 1.08, 1.03], opacity: 1 }}
          transition={{
            opacity: { duration: 0.9, ease: 'easeOut' },
            scale: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="w-full h-full object-cover object-[18%_center] lg:object-center will-change-transform"
        />

        {/* طبقة تدرج ناعمة على الموبايل والتابلت لضمان وضوح النص فوق تفاصيل الصورة */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/95 via-[#FAF7F2]/90 to-[#FAF7F2]/45 lg:hidden" />

        {/* توهج ذهبي خفيف ومتحرك في الخلفية */}
        <motion.div
          animate={{ opacity: [0.25, 0.5, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#B88933]/10 blur-3xl pointer-events-none"
        />
      </div>

      {/* المحتوى النصي على اليمين */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 text-right space-y-5 sm:space-y-6"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#C89D54]/50 text-[#9E7322] text-xs font-bold shadow-2xs"
            >
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B88933]" />
              </motion.span>
              <span>تشكيلة MAGD WATCHES الحصرية</span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2.5 sm:space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#112A1E] leading-[1.18]">
                أناقة الوقت <br />
                تبدأ من{' '}
                <span className="relative inline-block text-[#B88933]">
                  معصمك
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
                    className="absolute -bottom-1 right-0 left-0 h-[3px] rounded-full bg-gradient-to-l from-[#B88933] to-transparent origin-right"
                  />
                </span>
              </h1>

              <p className="text-lg sm:text-2xl font-bold text-[#9E7322]">
                خصومات حصرية تصل حتى{' '}
                <motion.span
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block text-2xl sm:text-3xl font-extrabold text-[#112A1E]"
                >
                  40%
                </motion.span>
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-lg text-[#2C3B33] font-medium leading-relaxed max-w-lg"
            >
              ساعات مصممة بعناية تجمع بين عراقة الطابع الكلاسيكي ودقة التفاصيل العصرية، لترافق حضورك في كل مناسبة.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
            >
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
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}