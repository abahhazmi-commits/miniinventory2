import type { Product, Activity, KPIData } from "@/lib/supabase";

export const dummyKPIs: KPIData = {
  total_products: 1284,
  total_stock: 42500,
  low_stock: 12,
  out_of_stock: 4,
  stock_in_today: 214,
  stock_out_today: 158,
};

export const dummyProducts: Product[] = [
  {
    id: "1",
    sku: "UB-PRO-14-S",
    name: 'UltraBook Pro 14" M3',
    category: "Laptops",
    stock_quantity: 124,
    status: "In Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9oOwhpDxHeOBH-GMpF6klpgTj2T3iJoj9aYx1Ux1bjurkr7kehpx2Pzkwvk4jwg7LwNz_EzdGanlnyQ6tWLZGy775zjRFNHAsrOau2OAGxGbR2oV95J3OvdX3rRdbxcDUhhXq47M2iDUlMxL6AABjkgyarKkYVrtfxkOEOfGSWe8qUQw_ObOf7DJoSlrwjkFUdNDGU71trmwmBXNSqxJO1uXGzH-WdSZeoqAWuyMGTh9L8i_AygA1neHLY-GvvrlARXc4cxVqORxT",
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    sku: "WH-G5-BLK",
    name: "Wireless Headset G5",
    category: "Audio",
    stock_quantity: 8,
    status: "Low Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAlHINyn7XI77FO5s4nbtc9rzd1q0iLEy-YkkasRfoJzHcdaUfJVqsVvBIB9fl2DjyFWcqekrMMMXreOZV8COULxTeN0ndoajcWzY77eg2UMyOz-hEt6iaz39hz827OMJyGGVcUUJz-xfRL9JkyJnNqg54gcuDyXiLocW-vMczUx6UfP-TJ8itLtpEeuMo81YoMEiPNGlQTzFXEjBXdRRVkUK1JW_ZkzTCt6nZN_jdc-1xxb5__n_ETRQHuGEOwe8xpCMR5eIPcNa15",
    created_at: "2024-01-14T08:30:00Z",
  },
  {
    id: "3",
    sku: "KB-MECH-RGB",
    name: "Ergo Mechanical Keyboard",
    category: "Peripherals",
    stock_quantity: 0,
    status: "Out of Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcU7JCVocfpvoc9fCisO4EALdpl-WsazIT5NYFwKKFGpeuHTP3xnZfD4V5B6q49dKYHg6tN6KIPX9quHhElnnpgyimJJWbMB_uj9rFixDrs_KVFTkQDvV5dl29Ohj3aDJcIlmKOmbfMEkiP0mEArV-RIVxa_nYlknnrE7i8L5sJtzOSmVHvEs8wKVrTumsUn7g0292N7AB9jTrITzr0-FIYjwe0SinziKPeDZbW-7aABhdA3CgoVVO1xfJLGh7XGG-7AeLKxlG04a1",
    created_at: "2024-01-13T14:00:00Z",
  },
  {
    id: "4",
    sku: "SSD-NV-2TB",
    name: "Portable NVMe SSD 2TB",
    category: "Storage",
    stock_quantity: 42,
    status: "In Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqoYRkT1qZ4jMEA9poQh1JZY7fDbqYaekS92QKxz56eSo-F03dhQe1ZvEWOqHyNKgxV9ygrLRfkzcDZYuNb6TMMzNQH2xKfR--70vjxay4Ft-Ehjn9d-PlSGAOXkGNGHH6PaTEGhsnaAhw2Nv6qy9XXCnZrS4yw4cspiZtuIYFNTGJxDcFPp5sZE77yMnh3PE_troK4Fsn9V5R5lGcjh1ayLmiPpKXVPXwmltHtT3r1ympUWEa3HGn5kOnNP468ee1Fth6f2EyWH2A",
    created_at: "2024-01-12T11:00:00Z",
  },
  {
    id: "5",
    sku: "MN-27-4K",
    name: '27" 4K IPS Monitor',
    category: "Displays",
    stock_quantity: 67,
    status: "In Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9oOwhpDxHeOBH-GMpF6klpgTj2T3iJoj9aYx1Ux1bjurkr7kehpx2Pzkwvk4jwg7LwNz_EzdGanlnyQ6tWLZGy775zjRFNHAsrOau2OAGxGbR2oV95J3OvdX3rRdbxcDUhhXq47M2iDUlMxL6AABjkgyarKkYVrtfxkOEOfGSWe8qUQw_ObOf7DJoSlrwjkFUdNDGU71trmwmBXNSqxJO1uXGzH-WdSZeoqAWuyMGTh9L8i_AygA1neHLY-GvvrlARXc4cxVqORxT",
    created_at: "2024-01-11T09:15:00Z",
  },
  {
    id: "6",
    sku: "WC-HD-PRO",
    name: "HD Webcam Pro 1080p",
    category: "Peripherals",
    stock_quantity: 5,
    status: "Low Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAlHINyn7XI77FO5s4nbtc9rzd1q0iLEy-YkkasRfoJzHcdaUfJVqsVvBIB9fl2DjyFWcqekrMMMXreOZV8COULxTeN0ndoajcWzY77eg2UMyOz-hEt6iaz39hz827OMJyGGVcUUJz-xfRL9JkyJnNqg54gcuDyXiLocW-vMczUx6UfP-TJ8itLtpEeuMo81YoMEiPNGlQTzFXEjBXdRRVkUK1JW_ZkzTCt6nZN_jdc-1xxb5__n_ETRQHuGEOwe8xpCMR5eIPcNa15",
    created_at: "2024-01-10T16:00:00Z",
  },
  {
    id: "7",
    sku: "USB-C-CBL-2M",
    name: "Type-C Cable 2M Braided",
    category: "Accessories",
    stock_quantity: 523,
    status: "In Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqoYRkT1qZ4jMEA9poQh1JZY7fDbqYaekS92QKxz56eSo-F03dhQe1ZvEWOqHyNKgxV9ygrLRfkzcDZYuNb6TMMzNQH2xKfR--70vjxay4Ft-Ehjn9d-PlSGAOXkGNGHH6PaTEGhsnaAhw2Nv6qy9XXCnZrS4yw4cspiZtuIYFNTGJxDcFPp5sZE77yMnh3PE_troK4Fsn9V5R5lGcjh1ayLmiPpKXVPXwmltHtT3r1ympUWEa3HGn5kOnNP468ee1Fth6f2EyWH2A",
    created_at: "2024-01-09T12:00:00Z",
  },
  {
    id: "8",
    sku: "MS-ERG-WL",
    name: "Ergonomic Wireless Mouse",
    category: "Peripherals",
    stock_quantity: 0,
    status: "Out of Stock",
    image_url:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcU7JCVocfpvoc9fCisO4EALdpl-WsazIT5NYFwKKFGpeuHTP3xnZfD4V5B6q49dKYHg6tN6KIPX9quHhElnnpgyimJJWbMB_uj9rFixDrs_KVFTkQDvV5dl29Ohj3aDJcIlmKOmbfMEkiP0mEArV-RIVxa_nYlknnrE7i8L5sJtzOSmVHvEs8wKVrTumsUn7g0292N7AB9jTrITzr0-FIYjwe0SinziKPeDZbW-7aABhdA3CgoVVO1xfJLGh7XGG-7AeLKxlG04a1",
    created_at: "2024-01-08T10:30:00Z",
  },
];

export const dummyActivities: Activity[] = [
  {
    id: "1",
    type: "stock_in",
    description: "Stock In",
    quantity: 50,
    product_name: 'UltraBook Pro 14"',
    location: "Warehouse A",
    created_at: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    type: "stock_out",
    description: "Stock Out",
    quantity: 12,
    product_name: "Wireless Headset G5",
    location: "Store Pickup",
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    type: "adjustment",
    description: "Adjustment",
    quantity: -2,
    product_name: "Damaged Keyboards",
    location: "QC Check",
    created_at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    type: "stock_in",
    description: "Stock In",
    quantity: 200,
    product_name: "Type-C Cables",
    location: "Bulk Import",
    created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    type: "stock_out",
    description: "Stock Out",
    quantity: 5,
    product_name: "HD Webcam Pro",
    location: "Online Order",
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "6",
    type: "stock_in",
    description: "Stock In",
    quantity: 30,
    product_name: '4K Monitor 27"',
    location: "Warehouse B",
    created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];

export const chartData = [60, 40, 85, 55, 70, 90, 45, 60, 80, 30, 65, 75];

export const navItems = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "inventory_2", label: "Products", active: false },
  { icon: "category", label: "Categories", active: false },
  { icon: "local_shipping", label: "Suppliers", active: false },
];

export const flowItems = [
  { icon: "input", label: "Stock In" },
  { icon: "output", label: "Stock Out" },
  { icon: "tune", label: "Stock Adjustment" },
  { icon: "swap_horiz", label: "Stock Movement" },
];

export const adminItems = [
  { icon: "assessment", label: "Reports" },
  { icon: "group", label: "Users" },
  { icon: "settings", label: "Settings" },
];
