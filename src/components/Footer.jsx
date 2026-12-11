import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Truck,
  ShieldCheck,
  Clock,
  PhoneCall,
  Mail,
  Sparkles,
  MessageCircle,
} from 'lucide-react';

const QUICK_LINKS = [
  { label: 'الرئيسية', to: '/' },
  { label: 'جميع الساعات', to: '/shop' },
  { label: 'عروض الساعات', to: '/shop?filter=offers' },
  { label: 'الأكثر مبيعاً', to: '/shop?filter=bestsellers' },
  { label: 'وصل حديثاً', to: '/shop?filter=new' },
];

const CATEGORIES_LINKS = [
  { label: 'ساعات رجالي', to: '/shop?category=ساعات رجالي' },
  { label: 'ساعات حريمي', to: '/shop?category=ساعات حريمي' },
  { label: 'كلاسيك', to: '/shop?category=كلاسيك' },
  { label: 'سبورت', to: '/shop?category=سبورت' },
  { label: 'سوار جلد', to: '/shop?category=سوار جلد' },
  { label: 'أطقم', to: '/shop?category=أطقم' },
];

function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H8v3.2h2.8V22h2.7z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.6 6.2a4.6 4.6 0 0 1-3.1-3.1h-3.1v12.4a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.8a5.8 5.8 0 1 0 5 5.7V9.4a7.7 7.7 0 0 0 4.5 1.4V7.7c-.5 0-1-.2-1.4-.5v-1z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: 'فيسبوك',
    href: 'https://www.facebook.com/share/1FfSthtETq/',
    icon: FacebookIcon,
  },
  {
    name: 'إنستغرام',
    href: 'https://www.instagram.com/magd.watches?evlk=Zm5rdTI2ZXNjbTRi',
    icon: InstagramIcon,
  },
  {
    name: 'تيك توك',
    href: 'https://www.tiktok.com/@magd.watches',
    icon: TikTokIcon,
  },

  {
    name: 'واتساب',
    href: 'https://wa.me/201063428650',
    icon: MessageCircle,
  },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="bg-[#FAF7F2] text-[#112A1E] border-t border-[#E6DEC8] pt-14 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E6DEC8]"
        >
          {/* العمود الأول: هوية البراند */}
          <div className="lg:col-span-4 space-y-4 text-right">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/logo-magd.png"
                alt="MAGD WATCHES"
                className="w-12 h-12 rounded-full object-cover border border-[#B88933]/60 shadow-2xs transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-wide text-[#112A1E]">
                  MAGD <span className="text-[#B88933]">WATCHES</span>
                </span>
                <span className="text-[11px] font-semibold text-[#5C6F64]">
                  فخامة الوقت في كل تفصيلة
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#4A5D53] leading-relaxed max-w-sm">
              دار متخصصة في الساعات الكلاسيكية والعصرية المختارة بعناية، تجمع بين الحضور الهادئ والتفاصيل الدقيقة لترافق إطلالتك اليومية والمناسبات الخاصة.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6DEC8] text-xs font-bold text-[#9E7322]">
              <Sparkles className="w-3.5 h-3.5 text-[#B88933]" />
              <span>تصاميم مختارة بعناية</span>
            </div>
          </div>

          {/* العمود الثاني: روابط التصفح */}
          <div className="lg:col-span-2 space-y-4 text-right">
            <h3 className="text-sm font-extrabold text-[#112A1E] pb-2 border-b border-[#E6DEC8] inline-block">
              اكتشف التشكيلة
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4A5D53]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="hover:text-[#B88933] hover:pr-1 transition-all duration-200 inline-block font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: التصنيفات */}
          <div className="lg:col-span-2 space-y-4 text-right">
            <h3 className="text-sm font-extrabold text-[#112A1E] pb-2 border-b border-[#E6DEC8] inline-block">
              التصنيفات
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4A5D53]">
              {CATEGORIES_LINKS.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={cat.to}
                    className="hover:text-[#B88933] hover:pr-1 transition-all duration-200 inline-block font-medium"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الرابع: تجربة MAGD والتواصل والسوشيال ميديا */}
          <div className="lg:col-span-4 space-y-4 text-right">
            <h3 className="text-sm font-extrabold text-[#112A1E] pb-2 border-b border-[#E6DEC8] inline-block">
              تجربة MAGD
            </h3>

            <ul className="space-y-3 text-sm text-[#3B4D44]">
              <li className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white border border-[#E6DEC8] flex items-center justify-center text-[#B88933] shrink-0">
                  <Truck className="w-4 h-4" />
                </span>
                <span className="font-medium">شحن لكافة المحافظات</span>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white border border-[#E6DEC8] flex items-center justify-center text-[#B88933] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="font-medium">فحص دقيق قبل الشحن</span>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white border border-[#E6DEC8] flex items-center justify-center text-[#B88933] shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <span className="font-medium">متابعة سريعة للطلبات</span>
              </li>
            </ul>

            {/* أيقونات السوشيال ميديا */}
            <div className="pt-2 flex items-center gap-2.5 flex-wrap">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="w-9 h-9 rounded-full bg-white hover:bg-[#112A1E] border border-[#E6DEC8] hover:border-[#112A1E] text-[#112A1E] hover:text-[#C89D54] flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* السطر السفلي */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5C6F64] font-medium">
          <p>© 2026 MAGD WATCHES. جميع الحقوق محفوظة.</p>
          <p className="text-[#9E7322] font-bold">فخامة الوقت في كل تفصيلة</p>
        </div>
      </div>
    </footer>
  );
}