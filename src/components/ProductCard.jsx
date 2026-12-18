import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShoppingBag,
  Eye,
  X,
  Truck,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Check,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const QUICK_POLICIES = [
  { icon: Truck, label: 'توصيل من 4 إلى 10 أيام' },
  { icon: Truck, label: 'الشحن مجاني' },
];

export default function ProductCard({ product, onSelectProduct }) {
  const { addToCart } = useCart();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'care'
  const [selectedThumbIndex, setSelectedThumbIndex] = useState(0);
  const [modalImage, setModalImage] = useState(product.image_url);
  const [justAdded, setJustAdded] = useState(false);

  const addedTimerRef = useRef(null);
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const moveCardY = useRef(null);
  const scaleImg = useRef(null);

  const baseInStock = product.in_stock !== false;

  const mediaItems = useMemo(() => {
    const baseSpecs = product.specs_text || product.description || product.specs || '';
    const mainItem = {
      url: product.image_url,
      name_ar: product.name_ar,
      name_en: product.name_en,
      price: product.price,
      old_price: product.old_price,
      has_discount: product.has_discount,
      product_code: product.product_code,
      specs_text: baseSpecs,
      in_stock: baseInStock,
    };

    const extraList = Array.isArray(product.gallery_images)
      ? product.gallery_images
          .map((item) => {
            if (!item) return null;
            if (typeof item === 'string') {
              return {
                ...mainItem,
                url: item,
              };
            }
            if (typeof item === 'object' && item.url) {
              const itemInStock =
                typeof item.in_stock === 'boolean'
                  ? item.in_stock
                  : typeof item.out_of_stock === 'boolean'
                  ? !item.out_of_stock
                  : baseInStock;

              return {
                url: item.url,
                name_ar: item.name_ar || product.name_ar,
                name_en: item.name_en ?? product.name_en,
                price: item.price ?? product.price,
                old_price: item.old_price ?? product.old_price,
                has_discount: item.has_discount ?? product.has_discount,
                product_code: item.product_code || product.product_code,
                specs_text: item.specs_text || item.description || baseSpecs,
                in_stock: itemInStock,
              };
            }
            return null;
          })
          .filter(Boolean)
      : [];

    const combined = [mainItem, ...extraList];
    return combined.filter(
      (entry, idx, arr) =>
        Boolean(entry.url) && arr.findIndex((x) => x.url === entry.url) === idx
    );
  }, [product, baseInStock]);

  useEffect(() => {
    setSelectedThumbIndex(0);
    setModalImage(product.image_url);
  }, [product.id, product.image_url]);

  const currentMedia = mediaItems[selectedThumbIndex] || {
    url: product.image_url,
    name_ar: product.name_ar,
    name_en: product.name_en,
    price: product.price,
    old_price: product.old_price,
    has_discount: product.has_discount,
    product_code: product.product_code,
    specs_text: product.specs_text || product.description || product.specs || '',
    in_stock: baseInStock,
  };

  const isOutOfStock = currentMedia.in_stock === false;

  useEffect(() => {
    const ctx = gsap.context(() => {
      moveCardY.current = gsap.quickTo(cardRef.current, 'y', {
        duration: 0.25,
        ease: 'power2.out',
      });

      if (imgRef.current) {
        scaleImg.current = gsap.quickTo(imgRef.current, 'scale', {
          duration: 0.35,
          ease: 'power2.out',
        });
      }

      gsap.from(cardRef.current, {
        opacity: 0,
        y: 18,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 90%',
          once: true,
        },
      });

      if (imgRef.current) {
        gsap.from(imgRef.current, {
          opacity: 0.8,
          scale: 0.97,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const handleCardMouseEnter = () => {
    moveCardY.current?.(-4);
    if (!isOutOfStock) {
      scaleImg.current?.(1.04);
    }
  };

  const handleCardMouseLeave = () => {
    moveCardY.current?.(0);
    scaleImg.current?.(1);
  };

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const handleSelectMedia = (idx) => {
    setSelectedThumbIndex(idx);
    setModalImage(mediaItems[idx]?.url || product.image_url);
    setJustAdded(false);
  };

  const handleNextImage = (e) => {
    if (e) e.stopPropagation();
    if (mediaItems.length <= 1) return;
    const nextIdx = (selectedThumbIndex + 1) % mediaItems.length;
    handleSelectMedia(nextIdx);
  };

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation();
    if (mediaItems.length <= 1) return;
    const prevIdx = (selectedThumbIndex - 1 + mediaItems.length) % mediaItems.length;
    handleSelectMedia(prevIdx);
  };

  const discountPercent =
    currentMedia.has_discount &&
    currentMedia.old_price &&
    Number(currentMedia.old_price) > Number(currentMedia.price)
      ? Math.round(
          ((Number(currentMedia.old_price) - Number(currentMedia.price)) /
            Number(currentMedia.old_price)) *
            100
        )
      : null;

  const handleOpenDetails = () => {
    setActiveTab('specs');
    setModalImage(currentMedia.url || product.image_url);
    if (onSelectProduct) {
      onSelectProduct({
        ...product,
        image_url: currentMedia.url || product.image_url,
        name_ar: currentMedia.name_ar,
        name_en: currentMedia.name_en,
        price: currentMedia.price,
        old_price: currentMedia.old_price,
        product_code: currentMedia.product_code,
        specs_text: currentMedia.specs_text,
        in_stock: !isOutOfStock,
      });
    } else {
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseModal();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const activeProductForCart = {
    ...product,
    image_url: currentMedia.url || product.image_url,
    name_ar: currentMedia.name_ar,
    name_en: currentMedia.name_en,
    price: currentMedia.price,
    old_price: currentMedia.old_price,
    product_code: currentMedia.product_code,
    specs_text: currentMedia.specs_text,
    in_stock: !isOutOfStock,
  };

  const handleAddProduct = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isOutOfStock) return;
    setIsModalOpen(false);
    addToCart(activeProductForCart);
    setJustAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => {
      setJustAdded(false);
    }, 2200);
  };

  const specsContent = currentMedia.specs_text || '';

  return (
    <>
      <div
        ref={cardRef}
        onMouseEnter={handleCardMouseEnter}
        onMouseLeave={handleCardMouseLeave}
        className={`group rounded-3xl border p-3.5 shadow-2xs transition-shadow duration-300 flex flex-col justify-between gap-3 ${
          isOutOfStock
            ? 'bg-[#FAF7F2]/40 border-[#E6DEC8]/80'
            : 'bg-[#FAF7F2]/60 border-[#E6DEC8] hover:border-[#C89D54] hover:shadow-lg'
        }`}
      >
        <div className="space-y-3">
          {/* الإطار العلوي: الصورة الرئيسية + الأسهم + شريط الصور المصغرة */}
          <div className="bg-white rounded-2xl border border-[#ECE6DA] p-2.5 space-y-2.5">
            <div className="relative aspect-square rounded-2xl bg-[#FAF7F2] overflow-hidden">
              <button
                type="button"
                onClick={handleOpenDetails}
                className="w-full h-full block cursor-pointer"
                title="عرض التفاصيل الكاملة"
              >
                <img
                  ref={imgRef}
                  src={currentMedia.url || product.image_url}
                  alt={currentMedia.name_ar}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isOutOfStock ? 'opacity-60 grayscale-[40%]' : ''
                  }`}
                />
              </button>

              {isOutOfStock && (
                <div className="pointer-events-none absolute inset-0 bg-[#112A1E]/25 flex items-center justify-center z-10">
                  <span className="bg-[#112A1E] text-[#FAF7F2] text-xs font-extrabold px-4 py-1.5 rounded-full border border-[#C89D54] shadow-md">
                    نفذت الكمية
                  </span>
                </div>
              )}

              {discountPercent && !isOutOfStock && (
                <span className="absolute top-3 right-3 z-10 bg-[#112A1E] text-[#F7F3EC] text-xs font-bold px-2.5 py-1 rounded-full">
                  خصم {discountPercent}%
                </span>
              )}

              {/* رسالة تأكيد الإضافة فوق الكارت */}
              <AnimatePresence>
                {justAdded && !isOutOfStock && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#112A1E] text-[#F7F3EC] border border-[#C89D54]/60 px-3 py-1 text-[11px] font-extrabold shadow-md"
                  >
                    <Check className="w-3.5 h-3.5 text-[#C89D54]" />
                    <span>تم الإضافة إلى السلة</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* أسهم التنقل بين الصور داخل الكارت */}
              {mediaItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="الصورة السابقة"
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#112A1E] hover:text-[#B88933] border border-[#E6DEC8] shadow-xs flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="الصورة التالية"
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#112A1E] hover:text-[#B88933] border border-[#E6DEC8] shadow-xs flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleOpenDetails}
                className="absolute bottom-3 left-3 z-20 w-9 h-9 rounded-full bg-white/95 text-[#112A1E] hover:text-[#B88933] flex items-center justify-center shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                title="عرض التفاصيل الكاملة"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            {/* الصور المصغّرة أسفل الصورة الرئيسية */}
            {mediaItems.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                {mediaItems.map((item, idx) => {
                  const isSelected = idx === selectedThumbIndex;
                  const itemSoldOut = item.in_stock === false;
                  return (
                    <button
                      key={`${item.url}-${idx}`}
                      type="button"
                      onClick={() => handleSelectMedia(idx)}
                      className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer bg-[#FAF7F2] ${
                        isSelected
                          ? 'border-[#B88933] shadow-xs scale-[1.02]'
                          : 'border-transparent opacity-75 hover:opacity-100 hover:border-[#E2D5B8]'
                      }`}
                      title={itemSoldOut ? `${item.name_ar} (نفذت الكمية)` : item.name_ar}
                    >
                      <img
                        src={item.url}
                        alt={`${item.name_ar} ${idx + 1}`}
                        className={`w-full h-full object-cover ${
                          itemSoldOut ? 'opacity-55 grayscale-[45%]' : ''
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* بيانات الصورة المحددة: الاسم + الكود + التفاصيل */}
          <div className="bg-white rounded-2xl border border-[#ECE6DA] p-3.5 text-right space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#B88933]">
                {product.category}
              </span>
              {currentMedia.product_code && (
                <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E6DEC8] text-[#112A1E]">
                  كود: {currentMedia.product_code}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleOpenDetails}
              className="block text-right w-full cursor-pointer"
            >
              <h3 className="font-extrabold text-[#112A1E] text-sm sm:text-base line-clamp-1 hover:text-[#B88933] transition-colors">
                {currentMedia.name_ar}
              </h3>
            </button>

            {currentMedia.name_en && (
              <p className="font-serif-en text-[11px] text-gray-500 line-clamp-1">
                {currentMedia.name_en}
              </p>
            )}

            {specsContent && (
              <p className="text-xs text-[#4A5D53] line-clamp-2 leading-relaxed pt-1 border-t border-[#F5F1E8]">
                {specsContent}
              </p>
            )}
          </div>
        </div>

        {/* السعر وزر الإضافة للسلة */}
        <div className="bg-white rounded-2xl border border-[#ECE6DA] px-3.5 py-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-extrabold text-[#112A1E]">
              {Number(currentMedia.price).toLocaleString()} ج.م
            </span>
            {currentMedia.old_price &&
              Number(currentMedia.old_price) > Number(currentMedia.price) && (
                <span className="text-xs text-gray-400 line-through">
                  {Number(currentMedia.old_price).toLocaleString()}
                </span>
              )}
          </div>

          <button
            type="button"
            onClick={handleAddProduct}
            disabled={isOutOfStock}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl transition-colors shrink-0 ${
              isOutOfStock
                ? 'bg-[#E6DEC8] text-[#5C6F64] cursor-not-allowed'
                : justAdded
                ? 'bg-[#B88933] hover:bg-[#9E7322] text-white cursor-pointer'
                : 'bg-[#112A1E] hover:bg-[#B88933] text-white cursor-pointer'
            }`}
          >
            {isOutOfStock ? (
              <span>نفذت الكمية</span>
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>تم الإضافة</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>أضف للسلة</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* نافذة التفاصيل الكاملة في نفس الصفحة */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            dir="rtl"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-[#112A1E]/65 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto rounded-3xl bg-[#FAF7F2] border border-[#E6DEC8] shadow-2xl p-4 sm:p-5"
            >
              {/* الشريط العلوي */}
              <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-[#E6DEC8]">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-0.5 rounded-full bg-[#EFE7D6] text-[#9E7322] text-xs font-bold">
                    {product.category}
                  </span>
                  {currentMedia.product_code && (
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E2D5B8] text-[#112A1E] text-xs font-extrabold">
                      كود: {currentMedia.product_code}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="إغلاق"
                  className="w-8 h-8 rounded-xl bg-white border border-[#E6DEC8] hover:bg-[#EFE7D6] text-[#112A1E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* العمود الأيمن: الاسم والسعر والتفاصيل والعناية والتوصيل */}
                <div className="md:col-span-7 bg-white rounded-2xl border border-[#ECE6DA] p-4 flex flex-col justify-between space-y-3 text-right">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#112A1E] leading-snug">
                        {currentMedia.name_ar}
                      </h2>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          isOutOfStock ? 'text-amber-800' : 'text-emerald-800'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            isOutOfStock ? 'text-amber-700' : 'text-[#B88933]'
                          }`}
                        />
                        <span>{isOutOfStock ? 'نفذت الكمية' : 'متوفرة'}</span>
                      </span>
                    </div>

                    {currentMedia.name_en && (
                      <p className="font-serif-en text-xs text-gray-500">
                        {currentMedia.name_en}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F3EEE4]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl sm:text-2xl font-extrabold text-[#112A1E]">
                          {Number(currentMedia.price).toLocaleString()} ج.م
                        </span>
                        {currentMedia.old_price &&
                          Number(currentMedia.old_price) > Number(currentMedia.price) && (
                            <span className="text-xs text-gray-400 line-through">
                              {Number(currentMedia.old_price).toLocaleString()}
                            </span>
                          )}
                      </div>

                      <button
                        type="button"
                        onClick={handleAddProduct}
                        disabled={isOutOfStock}
                        className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors ${
                          isOutOfStock
                            ? 'bg-[#E6DEC8] text-[#5C6F64] cursor-not-allowed'
                            : justAdded
                            ? 'bg-[#B88933] hover:bg-[#9E7322] text-white cursor-pointer'
                            : 'bg-[#112A1E] hover:bg-[#B88933] text-white cursor-pointer'
                        }`}
                      >
                        {isOutOfStock ? (
                          <span>نفذت الكمية</span>
                        ) : justAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>تم الإضافة إلى السلة</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>إضافة إلى السلة</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* تبويبات التفاصيل والعناية */}
                  <div className="rounded-xl bg-[#FAF7F2]/60 border border-[#E6DEC8] overflow-hidden">
                    <div className="grid grid-cols-2 border-b border-[#E6DEC8] bg-[#FAF7F2] text-xs font-extrabold">
                      <button
                        type="button"
                        onClick={() => setActiveTab('specs')}
                        className={`py-2 px-3 transition-colors cursor-pointer ${
                          activeTab === 'specs'
                            ? 'bg-white text-[#112A1E] border-b-2 border-[#B88933]'
                            : 'text-[#5C6F64] hover:text-[#112A1E]'
                        }`}
                      >
                        التفاصيل والمواصفات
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

                    <div className="p-3 bg-white text-xs">
                      {activeTab === 'specs' ? (
                        specsContent ? (
                          <p className="text-[#4A5D53] leading-relaxed whitespace-pre-line">
                            {specsContent}
                          </p>
                        ) : (
                          <p className="text-[#6E7E75]">
                            لم يتم إضافة تفاصيل لهذه الساعة بعد؛ يمكنك إضافتها من لوحة التحكم.
                          </p>
                        )
                      ) : (
                        <ul className="space-y-1.5 text-[#4A5D53] leading-relaxed">
                          <li className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#B88933] shrink-0 mt-0.5" />
                            <span>
                              تجنب ملامسة الساعة المباشرة للعطور والماء والمواد الكيميائية.
                            </span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#B88933] shrink-0 mt-0.5" />
                            <span>
                              امسحها بقطعة قماش ناعمة وجافة واحفظها في علبتها بعد الاستخدام.
                            </span>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* كروت التوصيل والشحن جنب بعض */}
                  <div className="grid grid-cols-2 gap-1.5">
                    {QUICK_POLICIES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-1.5 rounded-lg bg-[#FAF7F2] border border-[#EFE7D6] px-2.5 py-1.5 text-[11px] font-bold text-[#112A1E]"
                        >
                          <Icon className="w-3.5 h-3.5 text-[#B88933] shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* العمود الأيسر: صورة الساعة والأسهم والصور المصغرة */}
                <div className="md:col-span-5 bg-white rounded-2xl border border-[#ECE6DA] p-3 flex flex-col justify-between gap-2.5 max-h-[370px]">
                  <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F2]">
                    <img
                      src={modalImage || currentMedia.url || product.image_url}
                      alt={currentMedia.name_ar}
                      className={`w-full h-full object-cover rounded-xl ${
                        isOutOfStock ? 'opacity-70 grayscale-[35%]' : ''
                      }`}
                    />

                    {mediaItems.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrevImage}
                          aria-label="الصورة السابقة"
                          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#112A1E] hover:text-[#B88933] border border-[#E6DEC8] shadow-xs flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextImage}
                          aria-label="الصورة التالية"
                          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#112A1E] hover:text-[#B88933] border border-[#E6DEC8] shadow-xs flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {mediaItems.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-0.5 shrink-0">
                      {mediaItems.map((item, idx) => (
                        <button
                          key={`modal-${item.url}-${idx}`}
                          type="button"
                          onClick={() => handleSelectMedia(idx)}
                          className={`w-12 h-12 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer ${
                            (modalImage || currentMedia.url) === item.url
                              ? 'border-[#B88933] ring-1 ring-[#B88933]'
                              : 'border-[#E6DEC8] opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={item.url}
                            alt={`${item.name_ar} - ${idx + 1}`}
                            className={`w-full h-full object-cover ${
                              item.in_stock === false ? 'opacity-60 grayscale-[40%]' : ''
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}