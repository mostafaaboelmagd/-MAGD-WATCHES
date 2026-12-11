import { motion } from 'framer-motion';
import {
  Truck,
  Eye,
  Banknote,
  RotateCcw,
  Sparkles,
  Droplets,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Truck,
    title: 'التوصيل خلال 3 إلى 7 أيام عمل',
    subtitle: 'شحن منظم لكافة المحافظات',
  },
  {
    icon: Eye,
    title: 'فحص المنتج عند الاستلام',
    subtitle: 'تأكد من سلامة الساعة قبل استلام طلبك',
  },
  {
    icon: Banknote,
    title: 'الدفع عند الاستلام',
    subtitle: 'ادفع نقداً عند وصول الطلب إلى باب منزلك',
  },
  {
    icon: RotateCcw,
    title: 'استبدال واسترجاع خلال 14 يوماً',
    subtitle: 'تسوّق براحة وطمأنينة وفق شروط الاستبدال المعتمدة',
  },
];

const CARE_TIPS = [
  'تجنب ملامسة الساعة المباشرة للعطور ومستحضرات التجميل والمواد الكيميائية أو ماء البحر وحمام السباحة.',
  'امسح الساعة بقطعة قماش ناعمة وجافة بعد الاستخدام للحفاظ على لمعانها وجودة السوار.',
  'احفظ الساعة في علبتها المخصصة بعيداً عن الرطوبة والحرارة المباشرة عند عدم ارتدائها.',
];

export default function ProductInfoSection({ product }) {
  const material = product?.material || 'ستانلس ستيل / جلد عالي الجودة';
  const size = product?.size || 'مقاس قابل للتعديل يناسب المعصم';
  const brand = product?.brand || 'MAGD WATCHES';

  return (
    <motion.div
      dir="rtl"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6 mt-6 text-right"
    >
      {/* صندوق الشحن والدفع والاستبدال */}
      <div className="rounded-2xl bg-[#FAF7F2] border border-[#E6DEC8] p-4 sm:p-5 space-y-4 shadow-2xs">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#E2D5B8] flex items-center justify-center text-[#B88933] shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-extrabold text-[#112A1E]">
                  {item.title}
                </p>
                <p className="text-[11px] sm:text-xs text-[#5C6F64] font-medium">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* مواصفات سريعة وتعليمات العناية */}
      <div className="rounded-2xl bg-white border border-[#EFEAE0] p-4 sm:p-5 space-y-4">
        <div className="space-y-2 text-xs sm:text-sm text-[#2C3B33]">
          <div className="flex items-center justify-between py-1.5 border-b border-[#F4EFE6]">
            <span className="font-bold text-[#112A1E]">العلامة التجارية</span>
            <span className="font-semibold text-[#9E7322]">{brand}</span>
          </div>
          <div className="flex items-center justify-between py-1.5 border-b border-[#F4EFE6]">
            <span className="font-bold text-[#112A1E]">الخامة</span>
            <span className="text-[#4A5D53]">{material}</span>
          </div>
          <div className="flex items-center justify-between py-1.5">
            <span className="font-bold text-[#112A1E]">المقاس</span>
            <span className="text-[#4A5D53]">{size}</span>
          </div>
        </div>

        {/* بوكس العناية بالمنتج */}
        <div className="rounded-xl bg-[#FAF7F2] border-r-4 border-[#B88933] p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#112A1E]">
            <Droplets className="w-4 h-4 text-[#B88933] shrink-0" />
            <span>العناية بالمنتج</span>
          </div>
          <ul className="space-y-2 text-xs text-[#4A5D53] leading-relaxed pr-1">
            {CARE_TIPS.map((tip, index) => (
              <li key={index} className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#B88933] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}