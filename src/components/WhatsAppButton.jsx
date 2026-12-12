import { useState } from 'react';
import { X, PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const WHATSAPP_NUMBERS = [
  {
    id: 'sales-1',
    label: 'خدمة المبيعات (1)',
    phone: '201039582393', 
    message: 'مرحباً MAGD WATCHES، أود الاستفسار عن الساعات المتاحة وطلب ساعة.',
  },
  {
    id: 'sales-2',
    label: 'خدمة المبيعات (2)',
    phone: '201063428650', 
    message: 'مرحباً MAGD WATCHES، أود الاستفسار عن الساعات المتاحة وطلب ساعة.',
  },
];

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const getWhatsAppUrl = (phone, message) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div dir="rtl" className="fixed bottom-4 right-4 z-30 flex flex-col items-start gap-1.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-52 bg-[#FAF7F2] border border-[#C89D54]/60 rounded-xl shadow-lg p-2.5 space-y-1.5"
          >
            <div className="flex items-center justify-between pb-1 border-b border-[#E6DEC8]">
              <span className="text-[11px] font-extrabold text-[#112A1E]">
                واتساب المبيعات
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق القائمة"
                className="p-0.5 rounded-md text-[#112A1E]/70 hover:text-[#112A1E] hover:bg-[#EFE7D6] transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            {WHATSAPP_NUMBERS.map((item) => (
              <a
                key={item.id}
                href={getWhatsAppUrl(item.phone, item.message)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-2 bg-white hover:bg-[#F3EDE0] border border-[#E6DEC8] rounded-lg px-2.5 py-1.5 transition-colors group"
              >
                <div className="text-right">
                  <p className="text-[11px] font-bold text-[#112A1E] group-hover:text-[#B88933] transition-colors leading-tight">
                    {item.label}
                  </p>
                  <p className="text-[10px] text-[#4A5D53] leading-tight mt-0.5" dir="ltr">
                    +{item.phone}
                  </p>
                </div>
                <PhoneCall className="w-3 h-3 text-[#B88933] shrink-0" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="تواصل معنا عبر واتساب"
        className="w-10 h-10 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#C89D54] shadow-md flex items-center justify-center overflow-hidden transition-transform hover:scale-105 cursor-pointer"
      >
        {open ? (
          <X className="w-4 h-4 text-[#112A1E]" />
        ) : (
          <img
            src="/whatsapp.png"
            alt="واتساب MAGD WATCHES"
            className="w-full h-full object-cover"
          />
        )}
      </button>
    </div>
  );
}