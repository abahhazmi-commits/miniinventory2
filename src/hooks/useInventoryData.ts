import { useState, useEffect, useCallback } from "react";
import type { Product, Activity, KPIData } from "@/lib/supabase";
import {
  dummyKPIs,
  dummyProducts,
  dummyActivities,
} from "@/data/dummyData";

// This hook abstracts data fetching. Currently uses dummy data.
// When Supabase is configured, replace the fetch functions with real queries.

export function useInventoryData() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [kpis, setKpis] = useState<KPIData>(dummyKPIs);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // In production, replace with:
      // const { data: productsData } = await supabase.from('products').select('*');
      // const { data: activitiesData } = await supabase.from('activities').select('*').order('created_at', { ascending: false });

      setProducts(dummyProducts);
      setActivities(dummyActivities);
      setKpis(dummyKPIs);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "" ||
      product.category.toLowerCase().includes(categoryFilter.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return {
    products: paginatedProducts,
    allProducts: filteredProducts,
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
    totalProducts: filteredProducts.length,
    refetch: fetchData,
  };
}
