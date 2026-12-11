import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../data/categories';

export default function CategorySection() {
  return (
    <section dir="rtl" className="py-10 sm:py-12 bg-[#FAF7F2] border-b border-[#EFEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center mb-7 sm:mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112A1E]">
            تسوق حسب التصنيف
          </h2>
          <p className="text-sm text-[#4A5D53] mt-1">
            اختر الفئة التي تعبر عن ذوقك
          </p>
        </motion.div>

        {/* سحب أفقي على الموبايل، وشبكة متكاملة على الشاشات الأكبر */}
        <div className="flex md:grid md:grid-cols-6 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pb-2 md:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="shrink-0 snap-start md:shrink md:snap-align-none"
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.title)}`}
                className="group flex flex-col items-center gap-2.5 sm:gap-3 text-center w-24 sm:w-28 md:w-auto"
              >
                <div className="w-22 h-22 sm:w-28 sm:h-28 rounded-full p-1 bg-white border-2 border-[#E2D5B8] group-hover:border-[#B88933] group-hover:-translate-y-1 transition-all duration-300 shadow-xs overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#112A1E] group-hover:text-[#B88933] transition-colors whitespace-nowrap">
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