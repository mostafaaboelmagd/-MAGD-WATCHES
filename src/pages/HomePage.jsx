import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductsGridSection from '../components/ProductsGridSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySection />

      <ProductsGridSection
        title="الأكثر مبيعاً"
        subtitle="الساعات الأكثر طلباً واختياراً من عملاء MAGD WATCHES"
        filterType="best"
        limit={4}
        viewAllLink="/shop?filter=best"
      />

      <div className="border-t border-[#EFEAE0]">
        <ProductsGridSection
          title="وصل حديثاً"
          subtitle="أحدث الإصدارات المضافة لتشكيلتنا"
          filterType="new"
          limit={8}
          viewAllLink="/shop?filter=new"
        />
      </div>
    </main>
  );
}