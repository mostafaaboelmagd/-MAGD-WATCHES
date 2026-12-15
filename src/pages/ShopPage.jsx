import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Watch } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

  const selectedCategory = searchParams.get('category') || 'الكل';
  const filterParam = searchParams.get('filter') || '';

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      let query = supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (selectedCategory && selectedCategory !== 'الكل') {
        query = query.eq('category', selectedCategory);
      }
      if (filterParam === 'best') {
        query = query.eq('is_best_seller', true);
      } else if (filterParam === 'new') {
        query = query.eq('is_new_arrival', true);
      }

      const { data } = await query;
      setProducts(data || []);
      setLoading(false);
    };

    fetchAll();
  }, [selectedCategory, filterParam]);

  const q = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((item) => {
    if (!q) return true;

    return (
      (item.product_code || '').toLowerCase().includes(q) ||
      (item.name_ar || '').toLowerCase().includes(q) ||
      (item.name_en || '').toLowerCase().includes(q)
    );
  });

  const handleCategoryChange = (catTitle) => {
    const next = new URLSearchParams(searchParams);
    if (catTitle === 'الكل') {
      next.delete('category');
    } else {
      next.set('category', catTitle);
    }
    next.delete('filter');
    setSearchParams(next);
  };

  return (
    <main dir="rtl" className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس الصفحة */}
        <div className="bg-[#FAF7F2] border border-[#E6DEC8] rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#112A1E]">
              {filterParam === 'best'
                ? 'الساعات الأكثر مبيعاً'
                : filterParam === 'new'
                ? 'وصل حديثاً'
                : selectedCategory !== 'الكل'
                ? selectedCategory
                : 'تشكيلة MAGD WATCHES'}
            </h1>
            <p className="text-sm text-[#4A5D53] mt-1">
              استكشف المجموعة الكاملة واختر ما يناسب إطلالتك
            </p>
          </div>

          {/* مربع البحث */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#B88933] absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ابحث بالكود أو اسم الساعة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 bg-white border border-[#E2D5B8] rounded-xl text-sm focus:outline-none focus:border-[#B88933]"
            />
          </div>
        </div>

        {/* أزرار الفلترة بالتصنيف */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-6">
          {['الكل', ...categories.map((c) => c.title)].map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat && !filterParam
                  ? 'bg-[#112A1E] text-white'
                  : 'bg-[#FAF7F2] text-[#112A1E] border border-[#E6DEC8] hover:border-[#B88933]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* الشبكة */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-[#FAF7F2] border border-[#ECE6DA] animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF7F2] rounded-3xl border border-[#ECE6DA]">
            <Watch className="w-10 h-10 text-[#B88933] mx-auto mb-3" />
            <p className="font-bold text-[#112A1E]">لا توجد ساعات مطابقة لبحثك</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}