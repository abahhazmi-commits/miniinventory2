import type { Product } from "@/lib/supabase";

interface ProductTableProps {
  products: Product[];
  totalProducts: number;
  loading: boolean;
  categoryFilter: string;
  onCategoryFilterChange: (filter: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function StatusBadge({ status }: { status: Product["status"] }) {
  const styles = {
    "In Stock": "bg-secondary-container text-on-secondary-container",
    "Low Stock": "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    "Out of Stock": "bg-error-container text-on-error-container",
  };

  return (
    <span
      className={`text-[11px] font-semibold tracking-[0.05em] px-3 py-1 rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function ProductTable({
  products,
  totalProducts,
  loading,
  categoryFilter,
  onCategoryFilterChange,
  currentPage,
  totalPages,
  onPageChange,
}: ProductTableProps) {
  return (
    <div className="bg-surface-container-lowest rounded-2xl premium-shadow border border-outline-variant/10 overflow-hidden">
      {/* Table Header */}
      <div className="p-6 border-b border-outline-variant/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h4 className="text-lg font-medium text-primary-container">
            Product Inventory Overview
          </h4>
          <p className="text-on-surface-variant text-sm">
            Managed {totalProducts.toLocaleString()} products across 14
            categories
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              filter_list
            </span>
            <input
              className="w-full bg-surface border border-outline-variant/30 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-secondary/20"
              placeholder="Filter by category..."
              type="text"
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
            />
          </div>
          <button className="bg-surface border border-outline-variant/30 p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined">download</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface text-[11px] font-semibold tracking-[0.05em] text-outline uppercase">
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">Thumbnail</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">SKU</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">Product Name</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">Category</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">Stock Quantity</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">Status</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-surface-container rounded-lg" />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="h-4 bg-surface-container-high rounded w-20 sm:w-24" />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="h-4 bg-surface-container-high rounded w-28 sm:w-40" />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="h-4 bg-surface-container-high rounded w-16 sm:w-20" />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="h-4 bg-surface-container-high rounded w-12 sm:w-16" />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="h-5 bg-surface-container-high rounded-full w-16 sm:w-20" />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="h-4 bg-surface-container-high rounded w-4 sm:w-6" />
                    </td>
                  </tr>
                ))
              : products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-surface-container-high/40 transition-colors group"
                  >
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-surface-container rounded-lg overflow-hidden border border-outline-variant/20">
                        <img
                          className="w-full h-full object-cover"
                          src={product.image_url}
                          alt={product.name}
                        />
                      </div>
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4 text-sm font-medium text-primary">
                      {product.sku}
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4 text-sm max-w-[150px] sm:max-w-none truncate">
                      {product.name}
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4 text-sm text-on-surface-variant">
                      {product.category}
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4 text-sm font-bold">
                      {product.stock_quantity} units
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-3 py-3 sm:px-6 sm:py-4 text-on-surface-variant">
                      <button className="hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">
                          more_vert
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-3 py-3 sm:px-6 sm:py-4 bg-surface border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="text-[12px] font-medium tracking-[0.02em] text-on-surface-variant">
          Showing {products.length} of {totalProducts.toLocaleString()} products
        </span>
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            className="p-2 text-outline hover:text-primary disabled:opacity-30 transition-colors"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="flex items-center gap-1 max-w-[150px] overflow-x-auto hide-scrollbar">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[11px] font-semibold tracking-[0.05em] transition-colors ${
                  currentPage === i + 1
                    ? "bg-secondary text-on-secondary"
                    : "hover:bg-surface-container-high"
                }`}
                onClick={() => onPageChange(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            className="p-2 text-outline hover:text-primary disabled:opacity-30 transition-colors"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
