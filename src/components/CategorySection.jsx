import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../data/categories';

export default function CategorySection() {
  return (
    <section dir="rtl" className="py-8 sm:py-12 bg-[#FAF7F2] border-b border-[#EFEAE0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center mb-6 sm:mb-9"
        >
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#112A1E]">
            تسوق حسب التصنيف
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5D53] mt-1">
            اختر الفئة التي تعبر عن ذوقك
          </p>
        </motion.div>

        <div className="flex md:flex-wrap md:justify-center items-start gap-3.5 sm:gap-8 lg:gap-12 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth px-1 pb-2 md:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="shrink-0 snap-start md:shrink flex justify-center"
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.title)}`}
                className="group flex flex-col items-center justify-center gap-2 sm:gap-3 text-center w-20 sm:w-28"
              >
                <div className="w-18 h-18 sm:w-28 sm:h-28 rounded-full p-1 bg-white/90 border border-[#DFD1B5] group-hover:border-[#B88933] group-hover:-translate-y-1 transition-all duration-300 shadow-[0_6px_18px_rgba(17,42,30,0.05)] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-[11px] sm:text-sm font-bold text-[#112A1E] group-hover:text-[#B88933] transition-colors whitespace-nowrap text-center">
                  {cat.title}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}