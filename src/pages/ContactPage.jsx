import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  Tag,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const WHATSAPP_NUMBER = '201063428650'; // رقم استقبال رسائل التواصل

const TOPIC_OPTIONS = [
  'استفسار عن ساعة أو كود',
  'متابعة طلب حالي',
  'طلب خاص أو هدية',
  'اقتراح أو شكوى',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  topic: TOPIC_OPTIONS[0],
  comment: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();
    const cleanTopic = formData.topic.trim();
    const cleanComment = formData.comment.trim();

    // محاولة حفظ الرسالة في Supabase (اختياري إذا كان جدول contact_messages موجوداً)
    try {
      await supabase.from('contact_messages').insert([
        {
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone || null,
          topic: cleanTopic,
          comment: cleanComment,
        },
      ]);
    } catch (err) {
      console.warn('Contact message DB log skipped:', err);
    }

    const text = [
      'مرحباً *MAGD WATCHES*، رسالة جديدة من صفحة اتصل بنا:',
      `• *النوع:* ${cleanTopic}`,
      `• *الاسم:* ${cleanName}`,
      `• *البريد الإلكتروني:* ${cleanEmail}`,
      cleanPhone ? `• *رقم الهاتف:* ${cleanPhone}` : null,
      `• *الرسالة:* ${cleanComment}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmitting(false);
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      dir="rtl"
      className="min-h-[75vh] bg-[#FAF7F2] py-12 sm:py-16 text-[#112A1E]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white border border-[#E6DEC8] rounded-3xl p-6 sm:p-10 shadow-2xs"
        >
          <div className="mb-7 text-right">
            <span className="inline-block px-3 py-1 rounded-full bg-[#F7F3EC] border border-[#C89D54]/50 text-[#9E7322] text-xs font-bold mb-2">
              تواصل معنا
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#112A1E]">
              اتصل بنا
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5D53] mt-1.5">
              يسعدنا الرد على استفساراتك بخصوص الساعات والأكواد والطلبات في أسرع وقت.
            </p>
          </div>

          {submitted && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#C89D54] bg-[#F7F3EC] px-4 py-3 text-xs sm:text-sm font-bold text-[#112A1E]">
              <CheckCircle2 className="w-4 h-4 text-[#B88933] shrink-0" />
              <span>تم تجهيز رسالتك وفتح واتساب لإرسالها مباشرة لفريق MAGD WATCHES.</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-bold text-red-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-right">
            {/* الصف الأول: الاسم + البريد الإلكتروني */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                  <User className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>الاسم *</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="الاسم الكامل"
                  required
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF7F2] border border-[#DFD6C3] focus:border-[#B88933] focus:bg-white focus:outline-none text-sm text-[#112A1E] placeholder:text-[#7A8680] transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>البريد الإلكتروني *</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF7F2] border border-[#DFD6C3] focus:border-[#B88933] focus:bg-white focus:outline-none text-sm text-[#112A1E] placeholder:text-[#7A8680] transition-colors"
                />
              </div>
            </div>

            {/* الصف الثاني: رقم الهاتف + نوع الاستفسار */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>رقم الهاتف</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01xxxxxxxxx"
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF7F2] border border-[#DFD6C3] focus:border-[#B88933] focus:bg-white focus:outline-none text-sm text-[#112A1E] placeholder:text-[#7A8680] transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#B88933]" />
                  <span>نوع الاستفسار</span>
                </label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF7F2] border border-[#DFD6C3] focus:border-[#B88933] focus:bg-white focus:outline-none text-sm text-[#112A1E] transition-colors"
                >
                  {TOPIC_OPTIONS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* الصف الثالث: الرسالة / التعليق */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#112A1E] mb-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#B88933]" />
                <span>الرسالة أو التعليق *</span>
              </label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                placeholder="اكتب رسالتك أو كود الساعة التي تستفسر عنها..."
                rows={5}
                required
                className="w-full p-4 rounded-xl bg-[#FAF7F2] border border-[#DFD6C3] focus:border-[#B88933] focus:bg-white focus:outline-none text-sm text-[#112A1E] placeholder:text-[#7A8680] resize-y min-h-[120px] transition-colors"
              />
            </div>

            {/* زر الإرسال */}
            <div className="pt-2 flex items-center justify-between gap-4 flex-wrap">
              <span className="text-xs text-[#5C6F64]">
                سيتم فتح واتساب تلقائياً بالرسالة المنظمة.
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 min-w-[140px] px-7 py-3 rounded-xl bg-[#112A1E] hover:bg-[#1B3D2C] disabled:bg-gray-300 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{submitting ? 'جاري التجهيز...' : 'إرسال'}</span>
                <Send className="w-4 h-4 text-[#C89D54]" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}