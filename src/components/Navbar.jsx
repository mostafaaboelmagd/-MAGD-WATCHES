import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useReviews } from '../context/ReviewsContext';
import { categories } from '../data/categories';

export default function Navbar({ onSearchClick }) {
  const { totalItems, setIsCartOpen } = useCart();
  const { settings: reviewSettings } = useReviews();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentFullPath = `${pathname}${search}`;

  const isLinkActive = (targetPath) => {
    if (targetPath === '/') return pathname === '/';
    return currentFullPath === targetPath;
  };

  const isShopActive = pathname === '/shop' && !search.includes('filter=');
  const isReviewsActive = pathname === '/reviews';
  const isContactActive = pathname === '/contact';
  const showReviewsLink = Boolean(reviewSettings?.isSectionVisible);

  const navItemClass = (active) =>
    `group/nav relative py-1.5 transition-colors duration-200 whitespace-nowrap ${
      active
        ? 'text-[#B88933] font-semibold'
        : 'text-[#112A1E] hover:text-[#B88933]'
    }`;

  const handleSelectCategory = (catTitle) => {
    setShopDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate(`/shop?category=${encodeURIComponent(catTitle)}`);
  };

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-40 bg-[#F7F3EC] border-b border-[#EAE3D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* اليمين: زر القائمة للموبايل + اللوجو الدائري واسم البراند */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#112A1E] hover:text-[#B88933] transition-colors cursor-pointer"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo-magd.png"
              alt="MAGD WATCHES"
              className="w-12 h-12 rounded-full object-cover border border-[#C89D54]/70 shadow-2xs"
            />
            <span className="font-serif-en text-lg sm:text-xl font-semibold tracking-[0.04em]">
              <span className="text-[#B88933]">MAGD</span>{' '}
              <span className="text-[#112A1E] group-hover:text-[#B88933] transition-colors">
                WATCHES
              </span>
            </span>
          </Link>
        </div>

        {/* الوسط: روابط التنقل + قائمة تسوق المنسدلة + آراء العملاء + اتصل بنا */}
        <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium">
          <Link to="/" className={navItemClass(isLinkActive('/'))}>
            <span>الرئيسية</span>
            <span
              className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                isLinkActive('/') ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
              }`}
            />
          </Link>

          <Link
            to="/shop?filter=offers"
            className={navItemClass(isLinkActive('/shop?filter=offers'))}
          >
            <span>عروض الساعات</span>
            <span
              className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                isLinkActive('/shop?filter=offers')
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover/nav:scale-x-100'
              }`}
            />
          </Link>

          <Link
            to="/shop?filter=best"
            className={navItemClass(isLinkActive('/shop?filter=best'))}
          >
            <span>الأكثر مبيعاً</span>
            <span
              className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                isLinkActive('/shop?filter=best')
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover/nav:scale-x-100'
              }`}
            />
          </Link>

          <Link
            to="/shop?filter=new"
            className={navItemClass(isLinkActive('/shop?filter=new'))}
          >
            <span>وصل حديثاً</span>
            <span
              className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                isLinkActive('/shop?filter=new')
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover/nav:scale-x-100'
              }`}
            />
          </Link>

          {/* زر تسوق مع القائمة المنسدلة */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setShopDropdownOpen((prev) => !prev)}
              className={`${navItemClass(isShopActive || shopDropdownOpen)} inline-flex items-center gap-1 cursor-pointer`}
            >
              <span>تسوق</span>
              {shopDropdownOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-[#B88933]" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-current" />
              )}
              <span
                className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                  isShopActive || shopDropdownOpen
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover/nav:scale-x-100'
                }`}
              />
            </button>

            {shopDropdownOpen && (
              <div className="absolute top-full right-0 w-52 bg-[#FBF9F5] border border-[#E6DEC8] shadow-lg py-2 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setShopDropdownOpen(false);
                    navigate('/shop');
                  }}
                  className="w-full text-center px-4 py-2.5 text-xs font-semibold text-[#112A1E] hover:text-[#B88933] transition-colors cursor-pointer"
                >
                  جميع الساعات
                </button>

                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.title)}
                    className="w-full text-center px-4 py-2.5 text-xs font-medium text-[#2E3D35] hover:text-[#B88933] transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {showReviewsLink && (
            <Link to="/reviews" className={navItemClass(isReviewsActive)}>
              <span>آراء العملاء</span>
              <span
                className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                  isReviewsActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                }`}
              />
            </Link>
          )}

          <Link to="/contact" className={navItemClass(isContactActive)}>
            <span>اتصل بنا</span>
            <span
              className={`absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#B88933] transition-transform duration-200 origin-right ${
                isContactActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
              }`}
            />
          </Link>
        </nav>

        {/* اليسار: أيقونات البحث والسلة */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={onSearchClick}
            className="p-1.5 text-[#112A1E] hover:text-[#B88933] transition-colors cursor-pointer"
            title="بحث"
            aria-label="بحث"
          >
            <Search className="w-4.5 h-4.5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 text-[#112A1E] hover:text-[#B88933] transition-colors cursor-pointer"
            title="سلة المشتريات"
            aria-label="سلة المشتريات"
          >
            <ShoppingBag className="w-4.5 h-4.5" strokeWidth={1.8} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -left-1 w-4.5 h-4.5 rounded-full bg-[#112A1E] text-[#FFFFFF] text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FBF9F5] border-t border-[#E6DEC8] px-5 py-4 space-y-2 text-sm font-medium text-[#112A1E]">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 transition-colors ${
              isLinkActive('/')
                ? 'text-[#B88933] font-semibold'
                : 'hover:text-[#B88933]'
            }`}
          >
            الرئيسية
          </Link>
          <Link
            to="/shop?filter=offers"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 transition-colors ${
              isLinkActive('/shop?filter=offers')
                ? 'text-[#B88933] font-semibold'
                : 'hover:text-[#B88933]'
            }`}
          >
            عروض الساعات
          </Link>
          <Link
            to="/shop?filter=best"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 transition-colors ${
              isLinkActive('/shop?filter=best')
                ? 'text-[#B88933] font-semibold'
                : 'hover:text-[#B88933]'
            }`}
          >
            الأكثر مبيعاً
          </Link>
          <Link
            to="/shop?filter=new"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 transition-colors ${
              isLinkActive('/shop?filter=new')
                ? 'text-[#B88933] font-semibold'
                : 'hover:text-[#B88933]'
            }`}
          >
            وصل حديثاً
          </Link>

          {/* قسم تسوق الفرعي في الموبايل */}
          <div>
            <button
              type="button"
              onClick={() => setMobileShopOpen((prev) => !prev)}
              className="w-full flex items-center justify-between py-2 hover:text-[#B88933] transition-colors cursor-pointer"
            >
              <span>تسوق</span>
              {mobileShopOpen ? (
                <ChevronUp className="w-4 h-4 text-[#B88933]" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {mobileShopOpen && (
              <div className="pr-4 pb-2 space-y-1.5 text-xs text-[#3B4D44]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/shop');
                  }}
                  className="block py-1.5 font-semibold text-[#112A1E] hover:text-[#B88933] transition-colors cursor-pointer"
                >
                  جميع الساعات
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.title)}
                    className="block py-1.5 hover:text-[#B88933] transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {showReviewsLink && (
            <Link
              to="/reviews"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isReviewsActive
                  ? 'text-[#B88933] font-semibold'
                  : 'hover:text-[#B88933]'
              }`}
            >
              آراء العملاء
            </Link>
          )}

          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 transition-colors ${
              isContactActive
                ? 'text-[#B88933] font-semibold'
                : 'hover:text-[#B88933]'
            }`}
          >
            اتصل بنا
          </Link>
        </div>
      )}
    </header>
  );
}