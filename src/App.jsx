import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import { Sparkles, X, ArrowUpRight, LayoutDashboard } from 'lucide-react';
import { CartProvider } from './context/CartContext';
import { ReviewsProvider } from './context/ReviewsContext';
import TopAnnouncementBar from './components/TopAnnouncementBar';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ContactPage from './pages/ContactPage';
import ReviewsPage from './pages/ReviewsPage';
import AdminDashboard from './pages/AdminDashboard';

const HOLIDAY_MODE = true;
const SHOW_HOLIDAY_BANNER = true;
const SHOW_HOLIDAY_SNOW = true;
const HOLIDAY_SNOW_DURATION_MS = 6000;

function NewYearAtmosphere({
  enabled = true,
  showBanner = true,
  showSnow = true,
  snowDurationMs = HOLIDAY_SNOW_DURATION_MS,
}) {
  const [bannerVisible, setBannerVisible] = useState(showBanner);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [snowActive, setSnowActive] = useState(showSnow);
  const [snowFading, setSnowFading] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const handler = () => setReducedMotion(media.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    setSnowActive(showSnow);
    setSnowFading(false);

    if (!enabled || !showSnow || reducedMotion) return;

    const fadeDurationMs = 700;
    const fadeDelayMs = Math.max(0, snowDurationMs - fadeDurationMs);

    const fadeTimer = window.setTimeout(() => {
      setSnowFading(true);
    }, fadeDelayMs);

    const hideTimer = window.setTimeout(() => {
      setSnowActive(false);
    }, snowDurationMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [enabled, showSnow, reducedMotion, snowDurationMs]);

  useEffect(() => {
    if (!enabled || !showSnow || !snowActive || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const count = Math.min(100, Math.max(50, Math.floor((width * height) / 17000)));

    const particles = Array.from({ length: count }, (_, i) => {
      const isStar = i % 5 === 0;
      const isGold = i % 2 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isStar ? 5.5 + Math.random() * 4 : 2.8 + Math.random() * 4.5,
        speedY: 0.9 + Math.random() * 1.8,
        speedX: -0.6 + Math.random() * 1.2,
        swingOffset: Math.random() * Math.PI * 2,
        swingSpeed: 0.012 + Math.random() * 0.02,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.015 + Math.random() * 0.03,
        alpha: 0.55 + Math.random() * 0.4,
        isStar,
        isGold,
      };
    });

    const drawStar = (cx, cy, spikes, outerRadius, innerRadius, rot) => {
      let angle = (Math.PI / 2) * 3 + rot;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);

      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(
          cx + Math.cos(angle) * outerRadius,
          cy + Math.sin(angle) * outerRadius
        );
        angle += step;
        ctx.lineTo(
          cx + Math.cos(angle) * innerRadius,
          cy + Math.sin(angle) * innerRadius
        );
        angle += step;
      }

      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
    };

    const drawFlake = (p) => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.isStar) {
        drawStar(0, 0, 4, p.radius * 1.35, p.radius * 0.45, 0);
        ctx.fillStyle = p.isGold ? '#C89D54' : '#B88933';
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold ? '#D4AF6A' : '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = p.isGold
          ? 'rgba(184, 137, 51, 0.65)'
          : 'rgba(17, 42, 30, 0.35)';
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.swingOffset += p.swingSpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swingOffset) * 0.65;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) {
          p.x = -20;
        } else if (p.x < -20) {
          p.x = width + 20;
        }

        drawFlake(p);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled, showSnow, snowActive, reducedMotion]);

  if (!enabled) return null;

  return (
    <>
      {showBanner && bannerVisible && (
        <div
          dir="rtl"
          className="bg-[#112A1E] text-[#F7F3EC] border-b border-[#C89D54]/60 px-4 py-2.5 text-xs sm:text-sm relative z-40"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center pr-6">
            <Sparkles className="w-4 h-4 text-[#C89D54] shrink-0" />
            <span className="font-bold">
              تهانينا بالعام الجديد — تشكيلة هدايا وعروض حصرية من MAGD WATCHES
            </span>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="إغلاق الشريط"
              className="text-[#F7F3EC]/75 hover:text-white transition-colors cursor-pointer mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {showSnow && snowActive && !reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 w-screen h-screen z-30 transition-opacity duration-700 ${
            snowFading ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}
    </>
  );
}

function AdminShell({ children }) {
  return (
    <div dir="rtl" className="min-h-screen bg-[#F6F3EC] text-[#112A1E] flex flex-col">
      <header className="bg-[#112A1E] text-[#F7F3EC] border-b border-[#C89D54]/30 px-4 sm:px-8 py-3.5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#C89D54]/15 border border-[#C89D54]/40 flex items-center justify-center text-[#C89D54]">
              <LayoutDashboard className="w-4 h-4" />
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-wide">MAGD WATCHES</p>
              <p className="text-[11px] text-[#F7F3EC]/70">لوحة الإدارة والتحكم</p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF7F2] text-[#112A1E] hover:bg-[#C89D54] hover:text-white px-3.5 py-2 text-xs font-extrabold transition-colors"
          >
            <span>معاينة المتجر</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {children}
      </main>
    </div>
  );
}

function AppLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route
          path="/admin"
          element={
            <AdminShell>
              <AdminDashboard />
            </AdminShell>
          }
        />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#112A1E]">
      <NewYearAtmosphere
        enabled={HOLIDAY_MODE}
        showBanner={SHOW_HOLIDAY_BANNER}
        showSnow={SHOW_HOLIDAY_SNOW}
        snowDurationMs={HOLIDAY_SNOW_DURATION_MS}
      />
      <TopAnnouncementBar />
      <Navbar onSearchClick={() => navigate('/shop')} />
      <CartDrawer />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ReviewsProvider>
      <CartProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </CartProvider>
    </ReviewsProvider>
  );
}