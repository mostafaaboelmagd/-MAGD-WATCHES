import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Watch } from "lucide-react";
import { supabase } from "../lib/supabase";
import ProductCard from "./ProductCard";

export default function ProductsGridSection({
  title,
  subtitle,
  filterType = "all", // 'all' | 'best' | 'new'
  limit = 8,
  viewAllLink = "/shop",
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      let query = supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (filterType === "best") {
        query = query.eq("is_best_seller", true);
      } else if (filterType === "new") {
        query = query.eq("is_new_arrival", true);
      }

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;
      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    };

    loadProducts();
  }, [filterType, limit]);

  return (
    <section dir="rtl" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112A1E]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-[#4A5D53] mt-1">{subtitle}</p>
            )}
          </div>

          {viewAllLink && (
            <Link
              to={viewAllLink}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#112A1E] hover:text-[#B88933] transition-colors"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* حالة التحميل */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-[#FAF7F2] border border-[#ECE6DA] animate-pulse"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-14 px-6 rounded-2xl bg-[#FAF7F2] border border-[#ECE6DA]">
            <Watch className="w-10 h-10 text-[#B88933] mx-auto mb-3" />
            <p className="font-bold text-[#112A1E]">
              لا توجد ساعات معروضة في هذا القسم حالياً
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
