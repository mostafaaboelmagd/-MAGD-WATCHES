import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  User,
  Phone,
  MapPin,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

// ضع رقمي واتساب المتجر بصيغة دولية بدون + أو أصفار بادئة
const STORE_WHATSAPP_NUMBERS = [
  { id: 'sales-1', label: 'مبيعات 1', phone: '201039582393' },
  { id: 'sales-2', label: 'مبيعات 2', phone: '201063428650' },
];

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQty,
    totalPrice,
    clearCart,
  } = useCart();

  const [selectedSalesId, setSelectedSalesId] = useState(
    STORE_WHATSAPP_NUMBERS[0]?.id || 'sales-1'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerSecondaryPhone, setCustomerSecondaryPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const handleCheckoutWhatsApp = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const chosenSales =
      STORE_WHATSAPP_NUMBERS.find((acc) => acc.id === selectedSalesId) ||
      STORE_WHATSAPP_NUMBERS[0];
    const cleanStorePhone = String(chosenSales?.phone || '').replace(/\D/g, '');

    const itemsLines = cart.map((item, index) => {
      const qty = item.qty || 1;
      const codePart = item.product_code ? ` [${item.product_code}]` : '';
      const lineTotal = (Number(item.price) * qty).toLocaleString();
      return `${index + 1}. ${item.name_ar}${codePart} — الكمية: ${qty} — السعر: ${lineTotal} ج.م`;
    });

    const phoneLines = [
      `الهاتف الأساسي: ${customerPhone.trim() || 'غير محدد'}`,
      ...(customerSecondaryPhone.trim()
        ? [`رقم هاتف إضافي: ${customerSecondaryPhone.trim()}`]
        : []),
    ];

    const messageLines = [
      'مرحباً *MAGD WATCHES* ، أود تأكيد الطلب التالي:',
      '',
      '*بيانات العميل:*',
      `الاسم: ${customerName.trim() || 'غير محدد'}`,
      ...phoneLines,
      `العنوان: ${customerAddress.trim() || 'غير محدد'}`,
      '',
      '*المنتجات المطلوبة:*',
      ...itemsLines,
      '',
      `*الإجمالي الكلي:* ${Number(totalPrice).toLocaleString()} ج.م`,
    ];

    const encodedUrl = `https://wa.me/${cleanStorePhone}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
    window.open(encodedUrl, '_blank', 'noopener,noreferrer');
    clearCart();
    setCustomerName('');
    setCustomerPhone('');
    setCustomerSecondaryPhone('');
    setCustomerAddress('');
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          dir="rtl"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* طبقة التعتيم */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#112A1E]/60 backdrop-blur-xs"
          />

          {/* فورم سلة المشتريات */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] border border-[#E6DEC8] shadow-2xl p-4 sm:p-6"
          >
            {/* العنوان */}
            <div className="p-4 sm:px-5 bg-[#F7F3EC] border border-[#E6DEC8] rounded-2xl flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#B88933]" />
                <h2 className="text-lg font-extrabold text-[#112A1E]">سلة المشتريات</h2>
                {cart.length > 0 && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[#E2D5B8] text-[#9E7322]">
                    {cart.length} منتج
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-xl bg-white border border-[#E6DEC8] text-[#112A1E] hover:bg-[#EFE7D6] transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#ECE6DA] flex flex-col items-center justify-center text-center py-14 px-4">
                <ShoppingBag className="w-12 h-12 text-[#C89D54]/50 mb-3" />
                <p className="font-bold text-[#112A1E]">سلتك فارغة حالياً</p>
                <p className="text-sm text-[#4A5D53] mt-1">
                  اختر ساعتي المفضلة من التشكيلة لتبدأ طلبك.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* قائمة المنتجات */}
                <div className="md:col-span-6 bg-white rounded-2xl border border-[#ECE6DA] p-4 space-y-3 max-h-[420px] overflow-y-auto">
                  {cart.map((item, idx) => {
                    const qty = item.qty || 1;
                    const itemKey = item.cartItemId || `${item.id}-${item.product_code || idx}`;
                    return (
                      <div
                        key={itemKey}
                        className="flex gap-3.5 bg-[#FAF7F2] p-3 rounded-2xl border border-[#ECE6DA]"
                      >
                        <img
                          src={item.image_url}
                          alt={item.name_ar}
                          className="w-20 h-20 rounded-xl object-cover bg-white shrink-0 border border-[#E6DEC8]"
                        />
                        <div className="flex-1 min-w-0 text-right">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-bold text-sm text-[#112A1E] truncate">
                              {item.name_ar}
                            </h3>
                            {item.product_code && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#E2D5B8] text-[#9E7322] shrink-0">
                                {item.product_code}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-[#B88933] font-bold mt-1">
                            {(Number(item.price) * qty).toLocaleString()} ج.م
                          </p>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2 bg-white border border-[#E6DEC8] rounded-lg px-2 py-1">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                className="text-[#112A1E] hover:text-[#B88933] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-bold w-5 text-center">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                className="text-[#112A1E] hover:text-[#B88933] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                              title="حذف"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* نموذج إتمام الطلب عبر واتساب */}
                <form
                  onSubmit={handleCheckoutWhatsApp}
                  className="md:col-span-6 p-4 sm:p-5 bg-white rounded-2xl border border-[#ECE6DA] space-y-3 text-right"
                >
                  <div className="flex items-center justify-between text-base font-extrabold text-[#112A1E] pb-2.5 border-b border-[#F3EEE4]">
                    <span>الإجمالي</span>
                    <span>{Number(totalPrice).toLocaleString()} ج.م</span>
                  </div>

                  {/* اختيار رقم الواتساب */}
                  <div className="grid grid-cols-2 gap-2">
                    {STORE_WHATSAPP_NUMBERS.map((acc) => {
                      const active = selectedSalesId === acc.id;
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => setSelectedSalesId(acc.id)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#112A1E] text-white border-[#112A1E]'
                              : 'bg-[#FAF7F2] text-[#112A1E] border-[#E2D5B8] hover:border-[#B88933]'
                          }`}
                        >
                          {acc.label}
                        </button>
                      );
                    })}
                  </div>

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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1">
                        <Phone className="w-3.5 h-3.5 text-[#B88933]" />
                        <span>رقم الهاتف الأساسي *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="رقم الهاتف الأساسي"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1">
                        <Phone className="w-3.5 h-3.5 text-[#B88933]" />
                        <span>رقم هاتف إضافي</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="رقم هاتف إضافي"
                        value={customerSecondaryPhone}
                        onChange={(e) => setCustomerSecondaryPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#B88933]" />
                      <span>المحافظة والعنوان بالتفصيل *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="المحافظة والعنوان بالتفصيل"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#112A1E] hover:bg-[#1D4632] text-white py-3.5 rounded-xl text-sm font-bold transition-colors cursor-pointer mt-1"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C89D54]" />
                    <span>إتمام الطلب عبر واتساب</span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}