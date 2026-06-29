import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import KPICards from "@/components/KPICards";
import StockChart from "@/components/StockChart";
import RecentActivity from "@/components/RecentActivity";
import ProductTable from "@/components/ProductTable";
import { useInventoryData } from "@/hooks/useInventoryData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const {
    products,
    activities,
    kpis,
    loading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    totalProducts,
  } = useInventoryData();

  // Subtle mouse tracking for background gradient
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.body.style.background = `radial-gradient(circle at ${x}% ${y}%, #f8faf9 0%, #f2f4f3 100%)`;
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } fixed left-0 top-0 h-screen transition-all duration-300 overflow-hidden z-50`}
      >
        <Sidebar />
      </aside>

      {/* Top Navigation */}
      <TopNav
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <main
        className={`${
          sidebarOpen ? "ml-64" : "ml-0"
        } transition-all duration-300 pt-16 p-4 sm:p-6 lg:p-8`}
      >
        {/* Welcome Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[32px] leading-tight sm:leading-[40px] tracking-[-0.02em] font-semibold text-primary mb-1">
            Mini Inventory System
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base leading-5 sm:leading-6">
            Real-time overview of your enterprise stock levels and movements.
          </p>
        </div>

        {/* KPI Cards */}
        <KPICards data={kpis} loading={loading} />

        {/* Charts & Activity Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <StockChart />
          <RecentActivity activities={activities} loading={loading} />
        </div>

        {/* Product Table */}
        <ProductTable
          products={products}
          totalProducts={totalProducts}
          loading={loading}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </main>
    </div>
  );
}