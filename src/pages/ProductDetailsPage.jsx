import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  ArrowRight,
  Truck,
  Eye,
  Banknote,
  RotateCcw,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

const TRUST_BADGES = [
  { icon: Truck, label: 'توصيل 3–7 أيام عمل' },
  { icon: Eye, label: 'فحص عند الاستلام' },
  { icon: Banknote, label: 'الدفع عند الاستلام' },
  { icon: RotateCcw, label: 'استبدال واسترجاع 14 يوماً' },
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'care'

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data } = await supabase.from('products').select('*').eq('id', id).single();
      setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="h-[460px] rounded-3xl bg-[#FAF7F2] animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div dir="rtl" className="text-center py-20">
        <p className="text-lg font-bold text-[#112A1E]">لم يتم العثور على هذه الساعة</p>
        <Link to="/shop" className="text-sm text-[#B88933] underline mt-2 inline-block">
          العودة للمتجر
        </Link>
      </div>
    );
  }

  const brandName = product.brand || 'MAGD WATCHES';
  const materialText = product.material || 'ستانلس ستيل / خامات مختارة بعناية';
  const sizeText = product.size || 'مقاس قابل للتعديل يناسب المعصم';

  return (
    <main dir="rtl" className="py-5 sm:py-7 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* شريط علوي مختصر */}
        <div className="flex items-center justify-between mb-3.5">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4A5D53] hover:text-[#112A1E] transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للتشكيلة</span>
          </Link>

          {product.product_code && (
            <span className="text-xs font-extrabold tracking-wide px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E2D5B8] text-[#9E7322]">
              كود: {product.product_code}
            </span>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch bg-[#FAF7F2] border border-[#E6DEC8] rounded-3xl p-4 sm:p-6 shadow-2xs"
        >
          {/* صورة الساعة */}
          <div className="md:col-span-5 flex items-center justify-center bg-white rounded-2xl border border-[#ECE6DA] overflow-hidden max-h-[430px]">
            <img
              src={product.image_url}
              alt={product.name_ar}
              className="w-full h-full object-cover"
            />
          </div>

          {/* تفاصيل الساعة مدمجة في شاشة واحدة */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-3.5 text-right">
            <div className="space-y-2.5">
              {/* التصنيف وحالة التوفر */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="px-3 py-0.5 rounded-full bg-[#EFE7D6] text-[#9E7322] text-xs font-bold">
                  {product.category}
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>{product.in_stock !== false ? 'متوفرة للشحن الفوري' : 'نفذت الكمية'}</span>
                </span>
              </div>

              {/* الاسم */}
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#112A1E] leading-snug">
                  {product.name_ar}
                </h1>
                {product.name_en && (
                  <p className="font-serif-en text-xs sm:text-sm text-gray-500">
                    {product.name_en}
                  </p>
                )}
              </div>

              {/* السعر وزر الإضافة للسلة في صف واحد متوازن */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6DEC8]">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#112A1E]">
                    {Number(product.price).toLocaleString()} ج.م
                  </span>
                  {product.old_price && Number(product.old_price) > Number(product.price) && (
                    <span className="text-sm text-gray-400 line-through">
                      {Number(product.old_price).toLocaleString()} ج.م
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  disabled={product.in_stock === false}
                  className="inline-flex items-center justify-center gap-2 bg-[#112A1E] hover:bg-[#B88933] disabled:bg-gray-300 text-white px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{product.in_stock === false ? 'نفذت الكمية' : 'إضافة إلى السلة'}</span>
                </button>
              </div>
            </div>

            {/* شريط الضمانات والسياسات المدمج */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-white border border-[#E6DEC8] p-2.5">
              {TRUST_BADGES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 px-2 py-1 rounded-lg bg-[#FAF7F2]/70 text-[11px] sm:text-xs font-bold text-[#112A1E]"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#B88933] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                );
              })}
            </div>

            {/* تبويبات مدمجة: المواصفات / العناية بالساعة (بدون إطالة للصفحة) */}
            <div className="rounded-xl bg-white border border-[#E6DEC8] overflow-hidden">
              <div className="grid grid-cols-2 border-b border-[#EFEAE0] bg-[#FAF7F2]/60 text-xs font-extrabold">
                <button
                  type="button"
                  onClick={() => setActiveTab('specs')}
                  className={`py-2 px-3 transition-colors cursor-pointer ${
                    activeTab === 'specs'
                      ? 'bg-white text-[#112A1E] border-b-2 border-[#B88933]'
                      : 'text-[#5C6F64] hover:text-[#112A1E]'
                  }`}
                >
                  المواصفات
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('care')}
                  className={`py-2 px-3 transition-colors cursor-pointer ${
                    activeTab === 'care'
                      ? 'bg-white text-[#112A1E] border-b-2 border-[#B88933]'
                      : 'text-[#5C6F64] hover:text-[#112A1E]'
                  }`}
                >
                  العناية بالساعة
                </button>
              </div>

              <div className="p-3 text-xs min-h-[96px] flex flex-col justify-center">
                {activeTab === 'specs' ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between py-0.5 border-b border-[#F5F1E8]">
                      <span className="font-bold text-[#112A1E]">العلامة التجارية</span>
                      <span className="font-bold text-[#9E7322]">{brandName}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5 border-b border-[#F5F1E8]">
                      <span className="font-bold text-[#112A1E]">الخامة</span>
                      <span className="text-[#4A5D53]">{materialText}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                      <span className="font-bold text-[#112A1E]">المقاس</span>
                      <span className="text-[#4A5D53]">{sizeText}</span>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-1.5 text-[#4A5D53] leading-relaxed">
                    <li className="flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#B88933] shrink-0 mt-0.5" />
                      <span>تجنب ملامسة الساعة المباشرة للعطور والمواد الكيميائية والماء.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#B88933] shrink-0 mt-0.5" />
                      <span>امسحها بقطعة قماش ناعمة وجافة واحفظها في علبتها بعد الاستخدام.</span>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}