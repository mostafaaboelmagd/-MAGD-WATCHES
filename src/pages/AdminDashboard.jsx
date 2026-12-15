import { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  LogOut,
  Upload,
  Lock,
  Watch,
  CheckCircle2,
  X,
  Search,
  Layers,
  MessageSquareQuote,
  Eye,
  EyeOff,
  Unlock,
  Star,
  Package,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { categories } from '../data/categories';
import { useReviews } from '../context/ReviewsContext';

const INITIAL_EXTRA_ITEM = {
  url: '',
  name_ar: '',
  product_code: '',
  price: '',
  old_price: '',
  has_discount: false,
  specs_text: '',
};

const INITIAL_FORM = {
  product_code: '',
  name_ar: '',
  name_en: '',
  category: categories[0]?.title || 'ساعات رجالي',
  price: '',
  has_discount: false,
  old_price: '',
  image_url: '',
  gallery_images: [],
  extra_draft: INITIAL_EXTRA_ITEM,
  specs_text: '',
  is_best_seller: false,
  is_new_arrival: true,
  in_stock: true,
};

const normalizeGalleryItem = (item) => {
  if (!item) return null;
  if (typeof item === 'string') {
    return {
      url: item,
      name_ar: '',
      product_code: '',
      price: '',
      old_price: '',
      has_discount: false,
      specs_text: '',
    };
  }
  if (typeof item === 'object' && item.url) {
    return {
      url: item.url,
      name_ar: item.name_ar || '',
      product_code: item.product_code || '',
      price: item.price !== undefined && item.price !== null ? String(item.price) : '',
      old_price:
        item.old_price !== undefined && item.old_price !== null ? String(item.old_price) : '',
      has_discount: Boolean(item.has_discount),
      specs_text: item.specs_text || item.description || '',
    };
  }
  return null;
};

export default function AdminDashboard() {
  const {
    settings: reviewSettings,
    reviews,
    toggleSectionVisible,
    toggleFormOpen,
    toggleReviewApproval,
    deleteReview,
  } = useReviews();

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'reviews'

  // بيانات تسجيل الدخول
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  // بيانات المنتجات
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('الكل');
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingExtraImages, setUploadingExtraImages] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase fetch error:', error);
      setFeedback(`خطأ في جلب الساعات: ${error.message}`);
    } else if (data) {
      setProducts(data);
    }
    setLoadingProducts(false);
  };

  useEffect(() => {
    if (session) {
      fetchProducts();
    }
  }, [session]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setSubmittingAuth(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('Supabase login error:', error);
      setLoginError(`تعذر تسجيل الدخول: ${error.message}`);
    }
    setSubmittingAuth(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setForm(INITIAL_FORM);
    setEditingId(null);
  };

  const uploadSingleWatchImage = async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
    const filePath = `watches/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('watch-images')
      .upload(filePath, file);

    if (uploadError) {
      return { error: uploadError, url: null };
    }

    const { data: publicUrlData } = supabase.storage
      .from('watch-images')
      .getPublicUrl(filePath);

    return { error: null, url: publicUrlData.publicUrl };
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setFeedback('');

    const { error: uploadError, url } = await uploadSingleWatchImage(file);

    if (uploadError) {
      console.error('Supabase upload error:', uploadError);
      setFeedback(`تعذر رفع الصورة: ${uploadError.message}`);
      setUploadingImage(false);
      return;
    }

    setForm((prev) => ({ ...prev, image_url: url }));
    setUploadingImage(false);
    e.target.value = '';
  };

  const handleExtraImagesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setUploadingExtraImages(true);
    setFeedback('');

    const uploadedItems = [];

    for (const file of files) {
      const { error: uploadError, url } = await uploadSingleWatchImage(file);
      if (uploadError) {
        console.error('Supabase upload error:', uploadError);
        setFeedback(`تعذر رفع إحدى الصور الإضافية: ${uploadError.message}`);
        continue;
      }
      if (url) {
        uploadedItems.push({
          ...INITIAL_EXTRA_ITEM,
          url,
        });
      }
    }

    if (uploadedItems.length > 0) {
      setForm((prev) => ({
        ...prev,
        image_url: prev.image_url || uploadedItems[0].url,
        gallery_images: [...prev.gallery_images, ...uploadedItems],
      }));
    }

    setUploadingExtraImages(false);
    e.target.value = '';
  };

  const handleAddExtraPiece = () => {
    const draft = form.extra_draft;
    const trimmedUrl = draft.url.trim();
    if (!trimmedUrl) {
      setFeedback('يرجى إدخال رابط الصورة الإضافية أو رفعها أولاً.');
      return;
    }

    const itemPriceNum = draft.price ? Number(draft.price) : null;
    const itemOldPriceNum = draft.old_price ? Number(draft.old_price) : null;

    if (
      draft.has_discount &&
      itemPriceNum &&
      (!itemOldPriceNum || itemOldPriceNum <= itemPriceNum)
    ) {
      setFeedback('في القطعة الإضافية، يجب أن يكون السعر قبل الخصم أكبر من سعر القطعة.');
      return;
    }

    const newEntry = {
      url: trimmedUrl,
      name_ar: draft.name_ar.trim(),
      product_code: draft.product_code.trim().toUpperCase(),
      price: draft.price ? String(draft.price) : '',
      old_price: draft.old_price ? String(draft.old_price) : '',
      has_discount: Boolean(draft.has_discount),
      specs_text: draft.specs_text.trim(),
    };

    setForm((prev) => ({
      ...prev,
      image_url: prev.image_url || trimmedUrl,
      gallery_images: [...prev.gallery_images, newEntry],
      extra_draft: INITIAL_EXTRA_ITEM,
    }));
    setFeedback('');
  };

  const handleExtraDraftFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingExtraImages(true);
    setFeedback('');

    const { error: uploadError, url } = await uploadSingleWatchImage(file);
    if (uploadError) {
      console.error('Supabase upload error:', uploadError);
      setFeedback(`تعذر رفع صورة القطعة: ${uploadError.message}`);
      setUploadingExtraImages(false);
      return;
    }

    setForm((prev) => ({
      ...prev,
      extra_draft: { ...prev.extra_draft, url },
    }));
    setUploadingExtraImages(false);
    e.target.value = '';
  };

  const handleUpdateGalleryItem = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleRemoveGalleryImage = (indexToRemove) => {
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handlePromoteExtraToMain = (index) => {
    setForm((prev) => {
      const target = prev.gallery_images[index];
      if (!target) return prev;

      const previousMainAsExtra = {
        url: prev.image_url,
        name_ar: prev.name_ar,
        product_code: prev.product_code,
        price: prev.price ? String(prev.price) : '',
        old_price: prev.old_price ? String(prev.old_price) : '',
        has_discount: Boolean(prev.has_discount),
        specs_text: prev.specs_text,
      };

      const remaining = prev.gallery_images.filter((_, idx) => idx !== index);
      const nextGallery = prev.image_url ? [previousMainAsExtra, ...remaining] : remaining;

      return {
        ...prev,
        image_url: target.url,
        name_ar: target.name_ar || prev.name_ar,
        product_code: target.product_code || prev.product_code,
        price: target.price !== '' ? target.price : prev.price,
        old_price: target.old_price !== '' ? target.old_price : prev.old_price,
        has_discount: target.price !== '' ? Boolean(target.has_discount) : prev.has_discount,
        specs_text: target.specs_text || prev.specs_text,
        gallery_images: nextGallery,
      };
    });
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!form.image_url) {
      setFeedback('يرجى رفع صورة للساعة أو الطقم أو إدخال رابط صورة.');
      return;
    }

    const numericPrice = Number(form.price);
    const numericOldPrice = form.old_price ? Number(form.old_price) : null;

    if (form.has_discount && (!numericOldPrice || numericOldPrice <= numericPrice)) {
      setFeedback('عند تفعيل الخصم، يجب أن يكون السعر قبل الخصم أكبر من السعر الحالي.');
      return;
    }

    setSavingProduct(true);
    setFeedback('');

    const normalizedCode = form.product_code.trim().toUpperCase() || null;

    const preparedGallery = form.gallery_images
      .filter((item) => Boolean(item?.url))
      .map((item) => {
        const itemPrice = item.price !== '' && item.price !== null ? Number(item.price) : null;
        const itemOldPrice =
          item.old_price !== '' && item.old_price !== null ? Number(item.old_price) : null;

        return {
          url: item.url.trim(),
          name_ar: item.name_ar?.trim() || '',
          product_code: item.product_code?.trim().toUpperCase() || '',
          price: itemPrice,
          old_price: itemOldPrice,
          has_discount: Boolean(item.has_discount),
          specs_text: item.specs_text?.trim() || '',
        };
      });

    const payload = {
      product_code: normalizedCode,
      name_ar: form.name_ar.trim(),
      name_en: form.name_en.trim() || null,
      category: form.category,
      price: numericPrice,
      has_discount: Boolean(form.has_discount),
      old_price: numericOldPrice,
      image_url: form.image_url.trim(),
      gallery_images: preparedGallery,
      specs_text: form.specs_text.trim() || null,
      is_best_seller: form.is_best_seller,
      is_new_arrival: form.is_new_arrival,
      in_stock: form.in_stock,
    };

    if (editingId) {
      const { error } = await supabase
        .from('products')
        .update(payload)
        .eq('id', editingId);

      if (!error) {
        setFeedback('تم تحديث بيانات الساعة / الطقم بنجاح.');
        setEditingId(null);
        setForm(INITIAL_FORM);
        fetchProducts();
      } else {
        console.error('Supabase update error:', error);
        setFeedback(`خطأ أثناء التعديل: ${error.message}`);
      }
    } else {
      const { error } = await supabase.from('products').insert([payload]);

      if (!error) {
        setFeedback('تمت إضافة الساعة / الطقم إلى المتجر بنجاح.');
        setForm(INITIAL_FORM);
        fetchProducts();
      } else {
        console.error('Supabase insert error:', error);
        setFeedback(`خطأ أثناء الإضافة: ${error.message}`);
      }
    }

    setSavingProduct(false);
  };

  const handleEdit = (product) => {
    setActiveTab('products');
    setEditingId(product.id);
    const hasValidDiscount =
      product.has_discount !== undefined
        ? Boolean(product.has_discount)
        : Boolean(product.old_price && Number(product.old_price) > Number(product.price));

    const loadedGallery = Array.isArray(product.gallery_images)
      ? product.gallery_images.map((item) => normalizeGalleryItem(item)).filter(Boolean)
      : [];

    setForm({
      product_code: product.product_code || '',
      name_ar: product.name_ar || '',
      name_en: product.name_en || '',
      category: product.category || categories[0]?.title || 'ساعات رجالي',
      price: product.price ?? '',
      has_discount: hasValidDiscount,
      old_price: product.old_price ?? '',
      image_url: product.image_url || '',
      gallery_images: loadedGallery,
      extra_draft: INITIAL_EXTRA_ITEM,
      specs_text: product.specs_text || product.description || '',
      is_best_seller: Boolean(product.is_best_seller),
      is_new_arrival: Boolean(product.is_new_arrival),
      in_stock: product.in_stock !== false,
    });
    setFeedback('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) {
      setFeedback('تم حذف العنصر من المتجر.');
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } else {
      console.error('Supabase delete error:', error);
      setFeedback(`خطأ أثناء الحذف: ${error.message}`);
    }
  };

  const filteredProducts = products.filter((item) => {
    const matchesCategory = categoryFilter === 'الكل' || item.category === categoryFilter;
    if (!matchesCategory) return false;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.product_code || '').toLowerCase().includes(q) ||
      (item.name_ar || '').toLowerCase().includes(q) ||
      (item.name_en || '').toLowerCase().includes(q) ||
      (item.category || '').toLowerCase().includes(q)
    );
  });

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-[#112A1E] font-bold">
        جاري التحقق من الجلسة...
      </div>
    );
  }

  // واجهة تسجيل الدخول
  if (!session) {
    return (
      <main dir="rtl" className="min-h-[75vh] bg-[#FAF7F2] py-16 px-4 flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-[#E6DEC8] rounded-3xl p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F3EC] border border-[#C89D54]/50 flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5 text-[#B88933]" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#112A1E]">لوحة تحكم MAGD WATCHES</h1>
            <p className="text-xs text-[#4A5D53]">
              سجّل الدخول لإدارة الساعات والأطقم والأسعار والعروض
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@magdwatches.com"
                className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
              />
            </div>

            <button
              type="submit"
              disabled={submittingAuth}
              className="w-full bg-[#112A1E] hover:bg-[#1C4230] text-white py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer"
            >
              {submittingAuth ? 'جاري الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  // واجهة الإدارة بعد تسجيل الدخول
  return (
    <main dir="rtl" className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* شريط علوي للوحة التحكم + أزرار التبديل */}
        <div className="bg-white border border-[#E6DEC8] rounded-3xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-[#112A1E]">إدارة منتجات MAGD WATCHES</h1>
              <p className="text-xs text-[#4A5D53] mt-1">
                إجمالي الساعات والأطقم المسجلة:{' '}
                <span className="font-bold text-[#112A1E]">{products.length}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E6DEC8] bg-[#FAF7F2] hover:bg-[#EFE7D6] text-xs font-bold text-[#112A1E] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-[#B88933]" />
              <span>تسجيل الخروج</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#F3EEE4] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 bg-[#FAF7F2] p-1.5 rounded-2xl border border-[#E6DEC8]">
              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  activeTab === 'products'
                    ? 'bg-[#112A1E] text-[#FAF7F2] shadow-xs'
                    : 'text-[#112A1E] hover:bg-white'
                }`}
              >
                <Package className="w-4 h-4 text-[#C89D54]" />
                <span>إضافة وإدارة المنتجات</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'bg-[#112A1E] text-[#FAF7F2] shadow-xs'
                    : 'text-[#112A1E] hover:bg-white'
                }`}
              >
                <MessageSquareQuote className="w-4 h-4 text-[#C89D54]" />
                <span>إدارة آراء العملاء والفورم</span>
              </button>
            </div>

            <span className="text-xs font-bold text-[#5C6F64]">
              {activeTab === 'products'
                ? 'القسم النشط: الساعات والأطقم'
                : 'القسم النشط: آراء العملاء والفورم'}
            </span>
          </div>
        </div>

        {feedback && (
          <div className="flex items-center justify-between gap-3 bg-white border border-[#C89D54] rounded-2xl px-5 py-3.5 text-sm font-bold text-[#112A1E]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B88933]" />
              <span>{feedback}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback('')}
              className="text-gray-400 hover:text-[#112A1E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* قسم آراء العملاء وفتح/قفل الفورم */}
        {activeTab === 'reviews' && (
          <section className="bg-white border border-[#E6DEC8] rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#F3EEE4]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E2D5B8] text-[#B88933] flex items-center justify-center shrink-0">
                  <MessageSquareQuote className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-[#112A1E]">
                    إدارة آراء العملاء والتحكم في الفورم
                  </h2>
                  <p className="text-xs text-[#4A5D53] mt-0.5">
                    إظهار أو إخفاء القسم في المتجر وفتح أو قفل فورم التقييمات في الوقت المناسب
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleSectionVisible}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                    reviewSettings.isSectionVisible
                      ? 'bg-[#112A1E] text-white border-[#112A1E]'
                      : 'bg-[#FAF7F2] text-[#112A1E] border-[#E2D5B8] hover:border-[#B88933]'
                  }`}
                >
                  {reviewSettings.isSectionVisible ? (
                    <>
                      <Eye className="w-4 h-4 text-[#C89D54]" />
                      <span>القسم ظاهر في الموقع</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4 text-red-600" />
                      <span>القسم مخفي من الموقع</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleFormOpen}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                    reviewSettings.isFormOpen
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-amber-600 text-white border-amber-600'
                  }`}
                >
                  {reviewSettings.isFormOpen ? (
                    <>
                      <Unlock className="w-4 h-4" />
                      <span>فورم الآراء مفتوح</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>فورم الآراء مغلق</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {reviews.length === 0 ? (
              <p className="text-xs text-[#5C6F64] text-center py-4">
                لا توجد آراء مسجلة من العملاء حتى الآن.
              </p>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-[#FAF7F2] border border-[#E6DEC8] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 text-right">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-[#112A1E]">
                          {rev.customerName}
                        </span>
                        {rev.city && (
                          <span className="text-xs text-[#5C6F64]">• {rev.city}</span>
                        )}
                        {rev.watchName && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#E2D5B8] text-[#9E7322]">
                            {rev.watchName}
                          </span>
                        )}
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            rev.isApproved
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {rev.isApproved ? 'منشور في الموقع' : 'بانتظار الموافقة'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating
                                ? 'fill-[#C89D54] text-[#C89D54]'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-[#2C3E35] leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleReviewApproval(rev.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          rev.isApproved
                            ? 'bg-white text-[#112A1E] border-[#E2D5B8] hover:bg-amber-50'
                            : 'bg-[#112A1E] text-white border-[#112A1E] hover:bg-[#B88933]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{rev.isApproved ? 'إخفاء من الموقع' : 'نشر في الموقع'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteReview(rev.id)}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition-colors cursor-pointer"
                        title="حذف الرأي"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* قسم إضافة وتعديل وإدارة المنتجات */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            <form
              onSubmit={handleSaveProduct}
              className="bg-white border border-[#E6DEC8] rounded-3xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#112A1E] flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#B88933]" />
                  <span>
                    {editingId
                      ? 'تعديل بيانات الساعة أو الطقم'
                      : 'إضافة ساعة جديدة أو طقم متكامل'}
                  </span>
                </h2>

                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    إلغاء التعديل
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    كود الساعة أو الطقم (SKU)
                  </label>
                  <input
                    type="text"
                    value={form.product_code}
                    onChange={(e) => setForm({ ...form, product_code: e.target.value })}
                    placeholder="مثال: MG-101 أو SET-201"
                    className="w-full px-3.5 py-2.5 text-sm uppercase bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    اسم الساعة أو الطقم (عربي) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name_ar}
                    onChange={(e) => setForm({ ...form, name_ar: e.target.value })}
                    placeholder="مثال: طقم مجد الكلاسيكي الكامل"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    اسم الساعة أو الطقم (إنجليزي - اختياري)
                  </label>
                  <input
                    type="text"
                    value={form.name_en}
                    onChange={(e) => setForm({ ...form, name_en: e.target.value })}
                    placeholder="MAGD CLASSIC SET"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    التصنيف *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    السعر الحالي (ج.م) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="1850"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-[#112A1E]">
                      السعر قبل الخصم (اختياري)
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9E7322] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.has_discount}
                        onChange={(e) => setForm({ ...form, has_discount: e.target.checked })}
                        className="rounded accent-[#112A1E]"
                      />
                      <span>تفعيل الخصم</span>
                    </label>
                  </div>
                  <input
                    type="number"
                    min="1"
                    disabled={!form.has_discount}
                    required={form.has_discount}
                    value={form.old_price}
                    onChange={(e) => setForm({ ...form, old_price: e.target.value })}
                    placeholder={form.has_discount ? '2400' : 'فعّل الخصم أولاً'}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] disabled:bg-gray-100 disabled:text-gray-400 border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  />
                </div>

                {/* الصورة الأساسية / صورة الطقم الكامل */}
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    الصورة الرئيسية للساعة أو الطقم الكامل (رابط أو رفع ملف) *
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      required
                      value={form.image_url}
                      onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                      placeholder="https://..."
                      className="flex-1 px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F7F3EC] border border-[#C89D54]/60 text-xs font-bold text-[#112A1E] hover:bg-[#EFE7D6] cursor-pointer shrink-0">
                      <Upload className="w-4 h-4 text-[#B88933]" />
                      <span>{uploadingImage ? '...' : 'رفع'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* الوصف والمواصفات */}
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-[#112A1E] mb-1.5">
                    الوصف والمواصفات
                  </label>
                  <textarea
                    rows={3}
                    value={form.specs_text}
                    onChange={(e) => setForm({ ...form, specs_text: e.target.value })}
                    placeholder="مقاومة للماء، خامة استيل، ضمان..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  />
                </div>

                {/* صور وقطع إضافية للطقم أو الزوايا */}
                <div className="md:col-span-2 lg:col-span-3 bg-[#FAF7F2] border border-[#E6DEC8] rounded-2xl p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#112A1E] flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-[#B88933]" />
                      <span>صور أو قطع إضافية ({form.gallery_images.length})</span>
                    </span>

                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E2D5B8] text-xs font-bold text-[#112A1E] hover:border-[#B88933] cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#B88933]" />
                      <span>{uploadingExtraImages ? 'جاري الرفع...' : 'رفع صور متعددة'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleExtraImagesUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <input
                      type="url"
                      value={form.extra_draft.url}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          extra_draft: { ...prev.extra_draft, url: e.target.value },
                        }))
                      }
                      placeholder="رابط صورة القطعة الإضافية"
                      className="px-3 py-2 text-xs bg-white border border-[#E2D5B8] rounded-xl"
                    />
                    <input
                      type="text"
                      value={form.extra_draft.name_ar}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          extra_draft: { ...prev.extra_draft, name_ar: e.target.value },
                        }))
                      }
                      placeholder="اسم القطعة (اختياري)"
                      className="px-3 py-2 text-xs bg-white border border-[#E2D5B8] rounded-xl"
                    />
                    <input
                      type="number"
                      min="0"
                      value={form.extra_draft.price}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          extra_draft: { ...prev.extra_draft, price: e.target.value },
                        }))
                      }
                      placeholder="سعر القطعة (اختياري)"
                      className="px-3 py-2 text-xs bg-white border border-[#E2D5B8] rounded-xl"
                    />
                    <div className="flex items-center gap-2">
                      <label className="px-3 py-2 rounded-xl bg-white border border-[#E2D5B8] text-xs font-bold text-[#112A1E] hover:border-[#B88933] cursor-pointer">
                        <span>ملف</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleExtraDraftFileUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={handleAddExtraPiece}
                        className="flex-1 px-3 py-2 rounded-xl bg-[#112A1E] text-white text-xs font-bold hover:bg-[#1C4230] cursor-pointer"
                      >
                        إضافة قطعة
                      </button>
                    </div>
                  </div>

                  {form.gallery_images.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      {form.gallery_images.map((item, idx) => (
                        <div
                          key={`${item.url}-${idx}`}
                          className="bg-white border border-[#E6DEC8] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={item.url}
                              alt={item.name_ar || `قطعة ${idx + 1}`}
                              className="w-12 h-12 rounded-lg object-cover border border-[#E6DEC8]"
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={item.name_ar || ''}
                                onChange={(e) =>
                                  handleUpdateGalleryItem(idx, 'name_ar', e.target.value)
                                }
                                placeholder="اسم القطعة"
                                className="px-2.5 py-1.5 text-xs bg-[#FAF7F2] border border-[#E2D5B8] rounded-lg"
                              />
                              <input
                                type="number"
                                min="0"
                                value={item.price || ''}
                                onChange={(e) =>
                                  handleUpdateGalleryItem(idx, 'price', e.target.value)
                                }
                                placeholder="السعر"
                                className="px-2.5 py-1.5 text-xs bg-[#FAF7F2] border border-[#E2D5B8] rounded-lg"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePromoteExtraToMain(idx)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E2D5B8] text-[11px] font-bold text-[#112A1E] hover:border-[#B88933] cursor-pointer"
                            >
                              جعلها رئيسية
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveGalleryImage(idx)}
                              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                              title="حذف القطعة"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* خيارات الظهور والحالة */}
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#112A1E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_best_seller}
                    onChange={(e) => setForm({ ...form, is_best_seller: e.target.checked })}
                    className="rounded accent-[#112A1E]"
                  />
                  <span>الأكثر مبيعاً</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#112A1E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_new_arrival}
                    onChange={(e) => setForm({ ...form, is_new_arrival: e.target.checked })}
                    className="rounded accent-[#112A1E]"
                  />
                  <span>وصل حديثاً</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#112A1E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.in_stock}
                    onChange={(e) => setForm({ ...form, in_stock: e.target.checked })}
                    className="rounded accent-[#112A1E]"
                  />
                  <span>متوفر في المخزون</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="inline-flex items-center gap-2 bg-[#112A1E] hover:bg-[#1C4230] text-white px-6 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                >
                  <Watch className="w-4 h-4 text-[#C89D54]" />
                  <span>
                    {savingProduct
                      ? 'جاري الحفظ...'
                      : editingId
                      ? 'حفظ التعديلات'
                      : 'إضافة المنتج'}
                  </span>
                </button>
              </div>
            </form>

            {/* قائمة المنتجات والبحث والتصفية */}
            <section className="bg-white border border-[#E6DEC8] rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-lg font-extrabold text-[#112A1E]">
                  المنتجات المسجلة ({filteredProducts.length})
                </h2>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#5C6F64] absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث بالاسم أو الكود..."
                      className="pr-9 pl-3.5 py-2 text-xs bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                    />
                  </div>

                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3.5 py-2 text-xs font-bold bg-[#FAF7F2] border border-[#E2D5B8] rounded-xl focus:outline-none focus:border-[#B88933]"
                  >
                    <option value="الكل">الكل</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {loadingProducts ? (
                <p className="text-center py-8 text-xs font-bold text-[#5C6F64]">
                  جاري تحميل المنتجات...
                </p>
              ) : filteredProducts.length === 0 ? (
                <p className="text-center py-8 text-xs font-bold text-[#5C6F64]">
                  لا توجد منتجات مطابقة للبحث.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="border-b border-[#EFEAE0] text-xs font-extrabold text-[#5C6F64]">
                        <th className="py-3 px-3">المنتج</th>
                        <th className="py-3 px-3">الكود</th>
                        <th className="py-3 px-3">التصنيف</th>
                        <th className="py-3 px-3">السعر</th>
                        <th className="py-3 px-3">الحالة</th>
                        <th className="py-3 px-3">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F3EEE4] text-xs sm:text-sm">
                      {filteredProducts.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAF7F2]/60">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image_url}
                                alt={item.name_ar}
                                className="w-11 h-11 rounded-xl object-cover border border-[#E6DEC8] shrink-0"
                              />
                              <span className="font-extrabold text-[#112A1E]">
                                {item.name_ar}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-bold text-[#5C6F64]">
                            {item.product_code || '—'}
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E6DEC8] text-xs font-bold text-[#9E7322]">
                              {item.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-extrabold text-[#112A1E]">
                            {Number(item.price).toLocaleString()} ج.م
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                item.in_stock !== false
                                  ? 'bg-emerald-50 text-emerald-800'
                                  : 'bg-red-50 text-red-700'
                              }`}
                            >
                              {item.in_stock !== false ? 'متوفر' : 'غير متوفر'}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#EFE7D6] text-[#112A1E] cursor-pointer"
                                title="تعديل"
                              >
                                <Edit3 className="w-4 h-4 text-[#B88933]" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}