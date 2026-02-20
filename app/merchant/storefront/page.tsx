"use client";

import { useState, useMemo } from "react";
import {
  Globe, Plus, Edit, X, Check, Eye, ExternalLink, Image,
  ShoppingCart, Package, TrendingUp, TrendingDown, DollarSign,
  Clock, Star, Settings, BarChart3, Users, Truck, CreditCard,
  Printer, ChevronRight, Search, ArrowUpDown, MessageSquare,
  MapPin, Phone, Mail, Calendar, Store, Palette, Camera,
  ToggleLeft, ToggleRight, AlertCircle, Filter, Download
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Types
interface OnlineProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  comparePrice?: number;
  stock: number;
  category: string;
  status: "published" | "draft";
  image: string;
  orders: number;
  views: number;
  rating: number;
  reviewCount: number;
}

interface StoreOrder {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "paid" | "pending" | "failed";
  paymentMethod: "card" | "wallet" | "bnpl";
  deliveryAddress: string;
  deliveryMethod: "pickup" | "delivery" | "courier";
  date: string;
  notes?: string;
}

interface ProductReview {
  id: string;
  customerName: string;
  productId: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  response?: string;
}

interface StoreSettings {
  name: string;
  description: string;
  logo: string | null;
  banner: string | null;
  subdomain: string;
  isActive: boolean;
  theme: string;
  deliveryOptions: {
    pickup: boolean;
    delivery: boolean;
    courier: boolean;
  };
  deliveryFee: number;
  freeDeliveryThreshold: number;
  paymentMethods: {
    card: boolean;
    wallet: boolean;
    bnpl: boolean;
  };
  businessHours: {
    monday: { open: string; close: string; closed: boolean };
    tuesday: { open: string; close: string; closed: boolean };
    wednesday: { open: string; close: string; closed: boolean };
    thursday: { open: string; close: string; closed: boolean };
    friday: { open: string; close: string; closed: boolean };
    saturday: { open: string; close: string; closed: boolean };
    sunday: { open: string; close: string; closed: boolean };
  };
  contactEmail: string;
  contactPhone: string;
  address: string;
}

// Mock Data
const mockProducts: OnlineProduct[] = [
  { id: "p1", name: "Classic Cotton T-Shirt", description: "Comfortable 100% cotton t-shirt", price: 299, comparePrice: 399, stock: 45, category: "Clothing", status: "published", image: "👕", orders: 23, views: 456, rating: 4.5, reviewCount: 12 },
  { id: "p2", name: "Running Sneakers Pro", description: "Professional running shoes with cushioned sole", price: 1299, stock: 12, category: "Footwear", status: "published", image: "👟", orders: 8, views: 234, rating: 4.8, reviewCount: 6 },
  { id: "p3", name: "Leather Wallet Premium", description: "Genuine leather wallet with RFID protection", price: 450, stock: 0, category: "Accessories", status: "draft", image: "👛", orders: 15, views: 189, rating: 4.2, reviewCount: 8 },
  { id: "p4", name: "Designer Sunglasses", description: "UV protection sunglasses with polarized lenses", price: 899, comparePrice: 1199, stock: 28, category: "Accessories", status: "published", image: "🕶️", orders: 12, views: 312, rating: 4.6, reviewCount: 9 },
  { id: "p5", name: "Casual Denim Jacket", description: "Classic denim jacket for all seasons", price: 899, stock: 8, category: "Clothing", status: "published", image: "🧥", orders: 6, views: 178, rating: 4.3, reviewCount: 4 },
  { id: "p6", name: "Wireless Earbuds", description: "Bluetooth earbuds with noise cancellation", price: 599, comparePrice: 799, stock: 35, category: "Electronics", status: "published", image: "🎧", orders: 28, views: 567, rating: 4.7, reviewCount: 15 },
  { id: "p7", name: "Sports Watch", description: "Water-resistant digital watch with fitness tracking", price: 749, stock: 18, category: "Electronics", status: "published", image: "⌚", orders: 11, views: 245, rating: 4.4, reviewCount: 7 },
  { id: "p8", name: "Canvas Backpack", description: "Durable canvas backpack with laptop compartment", price: 449, stock: 22, category: "Accessories", status: "published", image: "🎒", orders: 9, views: 198, rating: 4.1, reviewCount: 5 },
  { id: "p9", name: "Yoga Mat Premium", description: "Non-slip yoga mat with carrying strap", price: 349, stock: 40, category: "Sports", status: "published", image: "🧘", orders: 14, views: 267, rating: 4.6, reviewCount: 11 },
  { id: "p10", name: "Ceramic Coffee Mug Set", description: "Set of 4 handcrafted ceramic mugs", price: 279, stock: 55, category: "Home", status: "published", image: "☕", orders: 19, views: 389, rating: 4.8, reviewCount: 13 },
];

const mockOrders: StoreOrder[] = [
  {
    id: "o1",
    orderNumber: "ORD-001234",
    customer: { name: "Thabo Molefe", email: "thabo@gmail.com", phone: "+27 82 123 4567" },
    items: [
      { name: "Classic Cotton T-Shirt", quantity: 2, price: 299 },
      { name: "Wireless Earbuds", quantity: 1, price: 599 }
    ],
    subtotal: 1197,
    deliveryFee: 50,
    total: 1247,
    status: "pending",
    paymentStatus: "paid",
    paymentMethod: "card",
    deliveryAddress: "123 Main Street, Soweto, Johannesburg, 1868",
    deliveryMethod: "delivery",
    date: "2024-01-15T10:30:00"
  },
  {
    id: "o2",
    orderNumber: "ORD-001233",
    customer: { name: "Nomsa Dlamini", email: "nomsa@gmail.com", phone: "+27 82 567 8901" },
    items: [{ name: "Leather Wallet Premium", quantity: 1, price: 450 }],
    subtotal: 450,
    deliveryFee: 0,
    total: 450,
    status: "processing",
    paymentStatus: "paid",
    paymentMethod: "wallet",
    deliveryAddress: "456 Oak Avenue, Sandton, Johannesburg, 2196",
    deliveryMethod: "pickup",
    date: "2024-01-15T09:15:00"
  },
  {
    id: "o3",
    orderNumber: "ORD-001232",
    customer: { name: "Sipho Ndlovu", email: "sipho@gmail.com", phone: "+27 84 890 1234" },
    items: [
      { name: "Running Sneakers Pro", quantity: 1, price: 1299 },
      { name: "Sports Watch", quantity: 1, price: 749 }
    ],
    subtotal: 2048,
    deliveryFee: 0,
    total: 2048,
    status: "shipped",
    paymentStatus: "paid",
    paymentMethod: "bnpl",
    deliveryAddress: "789 Pine Road, Pretoria, 0001",
    deliveryMethod: "courier",
    date: "2024-01-14T14:20:00"
  },
  {
    id: "o4",
    orderNumber: "ORD-001231",
    customer: { name: "Lerato Khumalo", email: "lerato@gmail.com", phone: "+27 71 901 2345" },
    items: [{ name: "Designer Sunglasses", quantity: 1, price: 899 }],
    subtotal: 899,
    deliveryFee: 50,
    total: 949,
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "card",
    deliveryAddress: "321 Elm Street, Rosebank, Johannesburg, 2196",
    deliveryMethod: "delivery",
    date: "2024-01-13T11:45:00"
  },
  {
    id: "o5",
    orderNumber: "ORD-001230",
    customer: { name: "Michael Nkosi", email: "michael@gmail.com", phone: "+27 76 456 7890" },
    items: [
      { name: "Yoga Mat Premium", quantity: 2, price: 349 },
      { name: "Canvas Backpack", quantity: 1, price: 449 }
    ],
    subtotal: 1147,
    deliveryFee: 75,
    total: 1222,
    status: "pending",
    paymentStatus: "pending",
    paymentMethod: "card",
    deliveryAddress: "555 Maple Lane, Durban, 4001",
    deliveryMethod: "courier",
    date: "2024-01-15T08:00:00"
  },
  {
    id: "o6",
    orderNumber: "ORD-001229",
    customer: { name: "Precious Mbeki", email: "precious@gmail.com", phone: "+27 81 789 0123" },
    items: [
      { name: "Ceramic Coffee Mug Set", quantity: 1, price: 279 },
      { name: "Classic Cotton T-Shirt", quantity: 1, price: 299 }
    ],
    subtotal: 578,
    deliveryFee: 50,
    total: 628,
    status: "processing",
    paymentStatus: "paid",
    paymentMethod: "wallet",
    deliveryAddress: "888 Cedar Close, Cape Town, 8001",
    deliveryMethod: "delivery",
    date: "2024-01-14T16:30:00"
  },
  {
    id: "o7",
    orderNumber: "ORD-001228",
    customer: { name: "David Van Wyk", email: "david@gmail.com", phone: "+27 79 678 9012" },
    items: [{ name: "Running Sneakers Pro", quantity: 1, price: 1299 }],
    subtotal: 1299,
    deliveryFee: 0,
    total: 1299,
    status: "cancelled",
    paymentStatus: "failed",
    paymentMethod: "card",
    deliveryAddress: "222 Birch Boulevard, Port Elizabeth, 6001",
    deliveryMethod: "courier",
    date: "2024-01-12T09:00:00"
  },
  {
    id: "o8",
    orderNumber: "ORD-001227",
    customer: { name: "Sarah Johnson", email: "sarah@gmail.com", phone: "+27 72 345 6789" },
    items: [
      { name: "Casual Denim Jacket", quantity: 1, price: 899 },
      { name: "Designer Sunglasses", quantity: 1, price: 899 }
    ],
    subtotal: 1798,
    deliveryFee: 0,
    total: 1798,
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "bnpl",
    deliveryAddress: "444 Willow Way, Bloemfontein, 9301",
    deliveryMethod: "pickup",
    date: "2024-01-11T13:15:00"
  }
];

const mockReviews: ProductReview[] = [
  { id: "r1", customerName: "Thabo M.", productId: "p6", productName: "Wireless Earbuds", rating: 5, comment: "Amazing sound quality! Best purchase I've made this year.", date: "2024-01-15", verified: true },
  { id: "r2", customerName: "Nomsa D.", productId: "p2", productName: "Running Sneakers Pro", rating: 4, comment: "Very comfortable for running. Good value for money.", date: "2024-01-14", verified: true },
  { id: "r3", customerName: "Sipho N.", productId: "p1", productName: "Classic Cotton T-Shirt", rating: 5, comment: "Perfect fit and excellent quality cotton. Will order more colors!", date: "2024-01-14", verified: true },
  { id: "r4", customerName: "Lerato K.", productId: "p4", productName: "Designer Sunglasses", rating: 3, comment: "Nice design but slightly smaller than expected. Still good quality.", date: "2024-01-13", verified: true, response: "Thank you for your feedback! We appreciate your honest review." },
  { id: "r5", customerName: "Michael N.", productId: "p10", productName: "Ceramic Coffee Mug Set", rating: 5, comment: "Beautiful mugs! They look even better in person.", date: "2024-01-13", verified: false },
  { id: "r6", customerName: "Precious M.", productId: "p9", productName: "Yoga Mat Premium", rating: 4, comment: "Great non-slip surface. Perfect for my daily yoga sessions.", date: "2024-01-12", verified: true },
  { id: "r7", customerName: "David V.", productId: "p7", productName: "Sports Watch", rating: 5, comment: "Excellent fitness tracking features. Battery lasts forever!", date: "2024-01-12", verified: true },
  { id: "r8", customerName: "Sarah J.", productId: "p5", productName: "Casual Denim Jacket", rating: 4, comment: "Stylish and comfortable. True to size.", date: "2024-01-11", verified: true },
];

const initialStoreSettings: StoreSettings = {
  name: "Jacky's Retail Store",
  description: "Your one-stop shop for quality fashion, electronics, and accessories. We deliver nationwide!",
  logo: null,
  banner: null,
  subdomain: "jackys-retail.groway.shop",
  isActive: true,
  theme: "modern",
  deliveryOptions: { pickup: true, delivery: true, courier: true },
  deliveryFee: 50,
  freeDeliveryThreshold: 500,
  paymentMethods: { card: true, wallet: true, bnpl: true },
  businessHours: {
    monday: { open: "08:00", close: "18:00", closed: false },
    tuesday: { open: "08:00", close: "18:00", closed: false },
    wednesday: { open: "08:00", close: "18:00", closed: false },
    thursday: { open: "08:00", close: "18:00", closed: false },
    friday: { open: "08:00", close: "20:00", closed: false },
    saturday: { open: "09:00", close: "17:00", closed: false },
    sunday: { open: "10:00", close: "15:00", closed: false },
  },
  contactEmail: "info@jackysretail.co.za",
  contactPhone: "+27 11 123 4567",
  address: "123 Main Street, Johannesburg, 2001",
};

// Chart data for last 7 days
const revenueChartData = [
  { day: "Mon", revenue: 4500, orders: 12 },
  { day: "Tue", revenue: 5200, orders: 15 },
  { day: "Wed", revenue: 4800, orders: 14 },
  { day: "Thu", revenue: 6100, orders: 18 },
  { day: "Fri", revenue: 7500, orders: 22 },
  { day: "Sat", revenue: 8900, orders: 28 },
  { day: "Sun", revenue: 6200, orders: 19 },
];

export default function StorefrontPage() {
  const [selectedTab, setSelectedTab] = useState<"overview" | "products" | "orders" | "settings" | "analytics" | "reviews">("overview");
  const [products, setProducts] = useState<OnlineProduct[]>(mockProducts);
  const [orders, setOrders] = useState<StoreOrder[]>(mockOrders);
  const [reviews, setReviews] = useState<ProductReview[]>(mockReviews);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(initialStoreSettings);
  
  // Modal states
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showEditProduct, setShowEditProduct] = useState<OnlineProduct | null>(null);
  const [showOrderDetails, setShowOrderDetails] = useState<StoreOrder | null>(null);
  const [showReviewResponse, setShowReviewResponse] = useState<ProductReview | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  
  // Filter states
  const [orderFilter, setOrderFilter] = useState<"all" | "pending" | "processing" | "shipped" | "delivered" | "cancelled">("all");
  const [productSearch, setProductSearch] = useState("");
  const [productFilter, setProductFilter] = useState<"all" | "published" | "draft">("all");
  
  // New product form
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    comparePrice: "",
    stock: "",
    category: "Clothing",
  });
  
  // Response form
  const [reviewResponse, setReviewResponse] = useState("");

  // Calculate stats
  const todaySales = useMemo(() => {
    const today = new Date().toDateString();
    const todayOrders = orders.filter(o => new Date(o.date).toDateString() === today);
    return todayOrders.reduce((sum, o) => sum + o.total, 0);
  }, [orders]);

  const stats = useMemo(() => ({
    todaySales: revenueChartData[6].revenue,
    totalOrders: orders.length,
    activeProducts: products.filter(p => p.status === "published" && p.stock > 0).length,
    averageOrderValue: orders.length > 0 ? Math.round(orders.reduce((sum, o) => sum + o.total, 0) / orders.length) : 0,
    pendingOrders: orders.filter(o => o.status === "pending").length,
    totalRevenue: orders.filter(o => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0),
    weeklyRevenue: revenueChartData.reduce((sum, d) => sum + d.revenue, 0),
  }), [orders, products]);

  // Rating breakdown
  const ratingBreakdown = useMemo(() => {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => breakdown[r.rating as keyof typeof breakdown]++);
    return breakdown;
  }, [reviews]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  }, [reviews]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase());
      const matchesFilter = productFilter === "all" || p.status === productFilter;
      return matchesSearch && matchesFilter;
    });
  }, [products, productSearch, productFilter]);

  // Filtered orders
  const filteredOrders = useMemo(() => {
    if (orderFilter === "all") return orders;
    return orders.filter(o => o.status === orderFilter);
  }, [orders, orderFilter]);

  // Handlers
  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.stock) {
      const product: OnlineProduct = {
        id: `p${Date.now().toString().slice(-4)}`,
        name: newProduct.name,
        description: newProduct.description,
        price: parseInt(newProduct.price),
        comparePrice: newProduct.comparePrice ? parseInt(newProduct.comparePrice) : undefined,
        stock: parseInt(newProduct.stock),
        category: newProduct.category,
        status: "draft",
        image: "📦",
        orders: 0,
        views: 0,
        rating: 0,
        reviewCount: 0,
      };
      setProducts([product, ...products]);
      setNewProduct({ name: "", description: "", price: "", comparePrice: "", stock: "", category: "Clothing" });
      setShowAddProduct(false);
      showSuccess("Product added successfully!");
    }
  };

  const handleToggleProductStatus = (productId: string) => {
    setProducts(products.map(p => 
      p.id === productId 
        ? { ...p, status: p.status === "published" ? "draft" : "published" }
        : p
    ));
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: StoreOrder["status"]) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    setShowOrderDetails(null);
    showSuccess("Order status updated!");
  };

  const handleRespondToReview = () => {
    if (showReviewResponse && reviewResponse.trim()) {
      setReviews(reviews.map(r => 
        r.id === showReviewResponse.id ? { ...r, response: reviewResponse } : r
      ));
      setShowReviewResponse(null);
      setReviewResponse("");
      showSuccess("Response submitted!");
    }
  };

  const showSuccess = (message: string) => {
    setSuccessMessage(message);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "bg-success/20 text-success";
      case "draft": return "bg-warning/20 text-warning";
      case "pending": return "bg-warning/20 text-warning";
      case "processing": return "bg-blue-500/20 text-blue-500";
      case "shipped": return "bg-purple-500/20 text-purple-500";
      case "delivered": return "bg-success/20 text-success";
      case "cancelled": return "bg-error/20 text-error";
      case "paid": return "bg-success/20 text-success";
      case "failed": return "bg-error/20 text-error";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString("en-ZA", { month: "short", day: "numeric" });
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="E-Commerce Store" />

      <div className="py-3 px-3 space-y-3">
        {/* Store Status Card */}
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl">
                {storeSettings.logo || "🏪"}
              </div>
              <div>
                <p className="font-semibold">{storeSettings.name}</p>
                <p className="text-xs text-muted-foreground">{storeSettings.subdomain}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setStoreSettings({ ...storeSettings, isActive: !storeSettings.isActive })}
                className={cn(
                  "flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                  storeSettings.isActive 
                    ? "bg-success/20 text-success" 
                    : "bg-muted text-muted-foreground"
                )}
              >
                {storeSettings.isActive ? (
                  <>
                    <ToggleRight className="w-4 h-4" />
                    Live
                  </>
                ) : (
                  <>
                    <ToggleLeft className="w-4 h-4" />
                    Offline
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-1 p-1 bg-secondary rounded-xl overflow-x-auto scrollbar-hide">
          {[
            { id: "overview", label: "Overview" },
            { id: "products", label: "Products" },
            { id: "orders", label: "Orders" },
            { id: "settings", label: "Settings" },
            { id: "analytics", label: "Analytics" },
            { id: "reviews", label: "Reviews" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
              className={cn(
                "flex-1 min-w-fit px-3 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap",
                selectedTab === tab.id
                  ? "gradient-card text-white"
                  : "text-muted-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {selectedTab === "overview" && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-success">{formatCurrency(stats.todaySales)}</p>
                <p className="text-[10px] text-muted-foreground">Today's Sales</p>
              </div>
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-xl font-bold">{stats.totalOrders}</p>
                <p className="text-[10px] text-muted-foreground">Total Orders</p>
              </div>
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-primary">{stats.activeProducts}</p>
                <p className="text-[10px] text-muted-foreground">Active Products</p>
              </div>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-lg font-bold">{formatCurrency(stats.averageOrderValue)}</p>
                <p className="text-[10px] text-muted-foreground">Avg Order Value</p>
              </div>
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-warning">{stats.pendingOrders}</p>
                <p className="text-[10px] text-muted-foreground">Pending Orders</p>
              </div>
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-success">{formatCurrency(stats.weeklyRevenue)}</p>
                <p className="text-[10px] text-muted-foreground">Weekly Revenue</p>
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm">Revenue (Last 7 Days)</h3>
                <span className="text-xs text-muted-foreground">+12.5% vs last week</span>
              </div>
              <div className="flex items-end justify-between h-24 gap-1">
                {revenueChartData.map((day, index) => {
                  const maxValue = Math.max(...revenueChartData.map(d => d.revenue));
                  const height = (day.revenue / maxValue) * 100;
                  return (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div
                        className="w-full rounded-t-sm bg-gradient-to-t from-primary to-primary/60"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-[9px] text-muted-foreground mt-1">{day.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="h-auto py-3 flex flex-col items-center gap-1"
                onClick={() => setSelectedTab("products")}
              >
                <Package className="w-5 h-5 text-primary" />
                <span className="text-xs">Manage Products</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto py-3 flex flex-col items-center gap-1"
                onClick={() => setSelectedTab("orders")}
              >
                <ShoppingCart className="w-5 h-5 text-primary" />
                <span className="text-xs">View Orders</span>
              </Button>
            </div>

            {/* Pending Orders Alert */}
            {stats.pendingOrders > 0 && (
              <button
                onClick={() => { setOrderFilter("pending"); setSelectedTab("orders"); }}
                className="w-full bg-warning/10 border border-warning/30 rounded-xl p-3 flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-warning" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-warning">{stats.pendingOrders} pending orders</p>
                  <p className="text-xs text-muted-foreground">Tap to view and process</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            )}

            {/* Recent Orders */}
            <div className="bg-secondary rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">Recent Orders</h3>
                <Button variant="ghost" size="sm" className="text-xs h-6" onClick={() => setSelectedTab("orders")}>
                  View All
                </Button>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {orders.slice(0, 3).map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setShowOrderDetails(order)}
                    className="flex items-center justify-between p-2 bg-tertiary rounded-lg cursor-pointer hover:bg-tertiary/80"
                  >
                    <div>
                      <p className="font-medium text-xs">{order.orderNumber}</p>
                      <p className="text-[10px] text-muted-foreground">{order.customer.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xs text-primary">{formatCurrency(order.total)}</p>
                      <span className={cn(
                        "px-1.5 py-0.5 rounded-full text-[10px]",
                        getStatusColor(order.status)
                      )}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-secondary rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">Top Selling Products</h3>
              </div>
              <div className="space-y-2">
                {products
                  .sort((a, b) => b.orders - a.orders)
                  .slice(0, 3)
                  .map((product) => (
                    <div key={product.id} className="flex items-center gap-3 p-2 bg-tertiary rounded-lg">
                      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-lg">
                        {product.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-xs truncate">{product.name}</p>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-warning fill-warning" />
                          <span className="text-[10px] text-muted-foreground">{product.rating}</span>
                          <span className="text-[10px] text-muted-foreground">• {product.orders} sold</span>
                        </div>
                      </div>
                      <p className="font-bold text-xs text-primary">{formatCurrency(product.price)}</p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Preview Store Button */}
            <Button variant="outline" className="w-full h-11 flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm">Preview Online Store</span>
            </Button>
          </>
        )}

        {/* Products Tab */}
        {selectedTab === "products" && (
          <>
            {/* Search and Filter */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="pl-9 h-10 bg-secondary border-0 text-sm"
                />
              </div>
              <Button
                size="sm"
                className="gradient-card h-10"
                onClick={() => setShowAddProduct(true)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1">
              {[
                { id: "all", label: "All" },
                { id: "published", label: "Published" },
                { id: "draft", label: "Draft" },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setProductFilter(filter.id as typeof productFilter)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                    productFilter === filter.id
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Products Count */}
            <p className="text-xs text-muted-foreground">{filteredProducts.length} products</p>

            {/* Products List */}
            <div className="space-y-2 max-h-[calc(100vh-400px)] overflow-y-auto pb-20">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-secondary rounded-xl p-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-lg bg-white flex items-center justify-center text-2xl flex-shrink-0">
                      {product.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-sm truncate">{product.name}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-bold text-primary text-sm">{formatCurrency(product.price)}</span>
                        {product.comparePrice && (
                          <span className="text-xs line-through text-muted-foreground">
                            {formatCurrency(product.comparePrice)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={cn(
                          "text-[10px]",
                          product.stock === 0 ? "text-error" : product.stock < 10 ? "text-warning" : "text-success"
                        )}>
                          Stock: {product.stock}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{product.views} views</span>
                        <span className="text-[10px] text-muted-foreground">{product.orders} orders</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-medium",
                        getStatusColor(product.status)
                      )}>
                        {product.status}
                      </span>
                      {product.stock === 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-error/20 text-error">
                          Out of Stock
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleProductStatus(product.id)}
                        className={cn(
                          "p-1.5 rounded-lg transition-all",
                          product.status === "published" ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"
                        )}
                      >
                        {product.status === "published" ? (
                          <ToggleRight className="w-4 h-4" />
                        ) : (
                          <ToggleLeft className="w-4 h-4" />
                        )}
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-8 h-8"
                        onClick={() => setShowEditProduct(product)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Orders Tab */}
        {selectedTab === "orders" && (
          <>
            {/* Order Stats */}
            <div className="grid grid-cols-5 gap-1">
              {[
                { id: "all", label: "All", count: orders.length },
                { id: "pending", label: "Pending", count: orders.filter(o => o.status === "pending").length },
                { id: "processing", label: "Processing", count: orders.filter(o => o.status === "processing").length },
                { id: "shipped", label: "Shipped", count: orders.filter(o => o.status === "shipped").length },
                { id: "delivered", label: "Delivered", count: orders.filter(o => o.status === "delivered").length },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setOrderFilter(filter.id as typeof orderFilter)}
                  className={cn(
                    "p-2 rounded-lg text-center transition-all",
                    orderFilter === filter.id
                      ? "bg-primary/20 border border-primary"
                      : "bg-secondary border border-transparent"
                  )}
                >
                  <p className="text-sm font-bold">{filter.count}</p>
                  <p className="text-[9px] text-muted-foreground">{filter.label}</p>
                </button>
              ))}
            </div>

            {/* Orders List */}
            <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto pb-20">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-secondary rounded-xl p-3 cursor-pointer"
                  onClick={() => setShowOrderDetails(order)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-mono text-xs">{order.orderNumber}</p>
                      <p className="font-medium text-sm">{order.customer.name}</p>
                    </div>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-medium capitalize",
                      getStatusColor(order.status)
                    )}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground">{order.items.length} items</span>
                      <span className="text-muted-foreground">{formatDate(order.date)}</span>
                    </div>
                    <span className="font-bold text-primary">{formatCurrency(order.total)}</span>
                  </div>
                  {order.status === "pending" && (
                    <div className="flex gap-2 mt-3">
                      <Button 
                        size="sm" 
                        className="flex-1 h-8 text-xs gradient-card"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateOrderStatus(order.id, "processing");
                        }}
                      >
                        Process Order
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Settings Tab */}
        {selectedTab === "settings" && (
          <>
            {/* Store Information */}
            <div className="bg-secondary rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Store className="w-4 h-4 text-primary" />
                Store Information
              </h3>

              {/* Logo & Banner */}
              <div className="flex gap-3">
                <button className="w-16 h-16 rounded-xl bg-tertiary flex flex-col items-center justify-center gap-1 border-2 border-dashed border-muted-foreground/30">
                  <Camera className="w-5 h-5 text-muted-foreground" />
                  <span className="text-[9px] text-muted-foreground">Logo</span>
                </button>
                <button className="flex-1 h-16 rounded-xl bg-tertiary flex flex-col items-center justify-center gap-1 border-2 border-dashed border-muted-foreground/30">
                  <Image className="w-5 h-5 text-muted-foreground" />
                  <span className="text-[9px] text-muted-foreground">Banner Image</span>
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Store Name</label>
                <Input
                  value={storeSettings.name}
                  onChange={(e) => setStoreSettings({ ...storeSettings, name: e.target.value })}
                  className="h-10 bg-tertiary border-0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Description</label>
                <Textarea
                  value={storeSettings.description}
                  onChange={(e) => setStoreSettings({ ...storeSettings, description: e.target.value })}
                  className="bg-tertiary border-0 min-h-[60px] text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Store URL</label>
                <div className="flex items-center gap-2">
                  <Input
                    value={storeSettings.subdomain.split('.')[0]}
                    className="h-10 bg-tertiary border-0 flex-1"
                    onChange={(e) => setStoreSettings({
                      ...storeSettings,
                      subdomain: `${e.target.value}.groway.shop`
                    })}
                  />
                  <span className="text-xs text-muted-foreground">.groway.shop</span>
                </div>
              </div>
            </div>

            {/* Delivery Options */}
            <div className="bg-secondary rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary" />
                Delivery Options
              </h3>

              <div className="space-y-2">
                {[
                  { id: "pickup", label: "Store Pickup", icon: Package },
                  { id: "delivery", label: "Local Delivery", icon: Truck },
                  { id: "courier", label: "Courier Service", icon: Truck },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setStoreSettings({
                      ...storeSettings,
                      deliveryOptions: {
                        ...storeSettings.deliveryOptions,
                        [option.id]: !storeSettings.deliveryOptions[option.id as keyof typeof storeSettings.deliveryOptions]
                      }
                    })}
                    className="w-full flex items-center justify-between p-3 bg-tertiary rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <option.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{option.label}</span>
                    </div>
                    <div className={cn(
                      "w-10 h-5 rounded-full transition-colors relative",
                      storeSettings.deliveryOptions[option.id as keyof typeof storeSettings.deliveryOptions]
                        ? "bg-primary"
                        : "bg-muted"
                    )}>
                      <div className={cn(
                        "w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform",
                        storeSettings.deliveryOptions[option.id as keyof typeof storeSettings.deliveryOptions]
                          ? "translate-x-5"
                          : "translate-x-0.5"
                      )} />
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Delivery Fee</label>
                  <Input
                    type="number"
                    value={storeSettings.deliveryFee}
                    onChange={(e) => setStoreSettings({ ...storeSettings, deliveryFee: parseInt(e.target.value) || 0 })}
                    className="h-10 bg-tertiary border-0"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Free Delivery Above</label>
                  <Input
                    type="number"
                    value={storeSettings.freeDeliveryThreshold}
                    onChange={(e) => setStoreSettings({ ...storeSettings, freeDeliveryThreshold: parseInt(e.target.value) || 0 })}
                    className="h-10 bg-tertiary border-0"
                  />
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-secondary rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-primary" />
                Payment Methods
              </h3>

              <div className="space-y-2">
                {[
                  { id: "card", label: "Credit/Debit Card", icon: CreditCard },
                  { id: "wallet", label: "Wallet Payment", icon: DollarSign },
                  { id: "bnpl", label: "Buy Now, Pay Later", icon: Clock },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setStoreSettings({
                      ...storeSettings,
                      paymentMethods: {
                        ...storeSettings.paymentMethods,
                        [method.id]: !storeSettings.paymentMethods[method.id as keyof typeof storeSettings.paymentMethods]
                      }
                    })}
                    className="w-full flex items-center justify-between p-3 bg-tertiary rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <method.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{method.label}</span>
                    </div>
                    <div className={cn(
                      "w-10 h-5 rounded-full transition-colors relative",
                      storeSettings.paymentMethods[method.id as keyof typeof storeSettings.paymentMethods]
                        ? "bg-primary"
                        : "bg-muted"
                    )}>
                      <div className={cn(
                        "w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform",
                        storeSettings.paymentMethods[method.id as keyof typeof storeSettings.paymentMethods]
                          ? "translate-x-5"
                          : "translate-x-0.5"
                      )} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-secondary rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                Contact Information
              </h3>

              <div className="space-y-2">
                <label className="text-xs font-medium">Email</label>
                <Input
                  type="email"
                  value={storeSettings.contactEmail}
                  onChange={(e) => setStoreSettings({ ...storeSettings, contactEmail: e.target.value })}
                  className="h-10 bg-tertiary border-0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Phone</label>
                <Input
                  type="tel"
                  value={storeSettings.contactPhone}
                  onChange={(e) => setStoreSettings({ ...storeSettings, contactPhone: e.target.value })}
                  className="h-10 bg-tertiary border-0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Address</label>
                <Textarea
                  value={storeSettings.address}
                  onChange={(e) => setStoreSettings({ ...storeSettings, address: e.target.value })}
                  className="bg-tertiary border-0 min-h-[60px] text-sm"
                />
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-secondary rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Business Hours
              </h3>

              <div className="space-y-2">
                {Object.entries(storeSettings.businessHours).map(([day, hours]) => (
                  <div key={day} className="flex items-center justify-between p-2 bg-tertiary rounded-lg">
                    <span className="text-xs font-medium capitalize">{day.slice(0, 3)}</span>
                    <div className="flex items-center gap-2">
                      {hours.closed ? (
                        <span className="text-xs text-muted-foreground">Closed</span>
                      ) : (
                        <span className="text-xs">{hours.open} - {hours.close}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Theme Selection */}
            <div className="bg-secondary rounded-xl p-4 space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Palette className="w-4 h-4 text-primary" />
                Store Theme
              </h3>

              <div className="grid grid-cols-4 gap-2">
                {["modern", "classic", "minimal", "bold"].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setStoreSettings({ ...storeSettings, theme })}
                    className={cn(
                      "p-2 rounded-xl border-2 transition-all text-center",
                      storeSettings.theme === theme
                        ? "border-primary bg-primary/10"
                        : "border-transparent bg-tertiary"
                    )}
                  >
                    <div className="h-8 bg-gradient-to-br from-primary/30 to-primary/10 rounded mb-1" />
                    <p className="text-[10px] capitalize">{theme}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <Button
              className="w-full gradient-card h-11"
              onClick={() => showSuccess("Settings saved successfully!")}
            >
              Save Settings
            </Button>
          </>
        )}

        {/* Analytics Tab */}
        {selectedTab === "analytics" && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-xs text-muted-foreground">Conversion Rate</span>
                </div>
                <p className="text-xl font-bold">3.2%</p>
                <p className="text-[10px] text-success">+0.5% vs last week</p>
              </div>
              <div className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground">Total Customers</span>
                </div>
                <p className="text-xl font-bold">1,248</p>
                <p className="text-[10px] text-success">+127 this month</p>
              </div>
            </div>

            {/* Top Selling Products */}
            <div className="bg-secondary rounded-xl p-3">
              <h3 className="font-semibold text-sm mb-3">Top Selling Products</h3>
              <div className="space-y-2">
                {products
                  .sort((a, b) => b.orders - a.orders)
                  .slice(0, 5)
                  .map((product, index) => {
                    const maxOrders = Math.max(...products.map(p => p.orders));
                    const percentage = (product.orders / maxOrders) * 100;
                    return (
                      <div key={product.id} className="flex items-center gap-3">
                        <span className="text-xs font-medium w-4">{index + 1}</span>
                        <div className="w-8 h-8 rounded bg-white flex items-center justify-center text-sm">
                          {product.image}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{product.name}</p>
                          <div className="h-1.5 bg-tertiary rounded-full mt-1">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-xs font-bold">{product.orders}</span>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Sales by Category */}
            <div className="bg-secondary rounded-xl p-3">
              <h3 className="font-semibold text-sm mb-3">Sales by Category</h3>
              <div className="space-y-2">
                {[
                  { category: "Electronics", sales: 12450, percentage: 35 },
                  { category: "Clothing", sales: 8920, percentage: 25 },
                  { category: "Accessories", sales: 6780, percentage: 19 },
                  { category: "Sports", sales: 4560, percentage: 13 },
                  { category: "Home", sales: 2790, percentage: 8 },
                ].map((cat) => (
                  <div key={cat.category} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs">{cat.category}</span>
                        <span className="text-xs font-medium">{formatCurrency(cat.sales)}</span>
                      </div>
                      <div className="h-2 bg-tertiary rounded-full">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Demographics */}
            <div className="bg-secondary rounded-xl p-3">
              <h3 className="font-semibold text-sm mb-3">Customer Demographics</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-muted-foreground mb-2">Age Groups</p>
                  <div className="space-y-1.5">
                    {[
                      { group: "18-24", percentage: 25 },
                      { group: "25-34", percentage: 38 },
                      { group: "35-44", percentage: 22 },
                      { group: "45+", percentage: 15 },
                    ].map((age) => (
                      <div key={age.group} className="flex items-center justify-between">
                        <span className="text-[10px]">{age.group}</span>
                        <span className="text-[10px] font-medium">{age.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground mb-2">Location</p>
                  <div className="space-y-1.5">
                    {[
                      { location: "Johannesburg", percentage: 42 },
                      { location: "Cape Town", percentage: 23 },
                      { location: "Durban", percentage: 18 },
                      { location: "Other", percentage: 17 },
                    ].map((loc) => (
                      <div key={loc.location} className="flex items-center justify-between">
                        <span className="text-[10px]">{loc.location}</span>
                        <span className="text-[10px] font-medium">{loc.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-secondary rounded-xl p-3">
              <h3 className="font-semibold text-sm mb-3">Weekly Revenue</h3>
              <div className="flex items-end justify-between h-24 gap-1">
                {revenueChartData.map((day, index) => {
                  const maxValue = Math.max(...revenueChartData.map(d => d.revenue));
                  const height = (day.revenue / maxValue) * 100;
                  return (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <span className="text-[9px] font-medium mb-1">{formatCurrency(day.revenue)}</span>
                      <div
                        className="w-full rounded-t-sm bg-gradient-to-t from-success to-success/60"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-[9px] text-muted-foreground mt-1">{day.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Export Button */}
            <Button variant="outline" className="w-full h-10 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </>
        )}

        {/* Reviews Tab */}
        {selectedTab === "reviews" && (
          <>
            {/* Rating Overview */}
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-4xl font-bold">{averageRating}</p>
                  <div className="flex items-center gap-0.5 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "w-3 h-3",
                          star <= Math.round(parseFloat(averageRating))
                            ? "text-warning fill-warning"
                            : "text-muted-foreground"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{reviews.length} reviews</p>
                </div>
                <div className="flex-1 space-y-1">
                  {([5, 4, 3, 2, 1] as const).map((rating) => {
                    const count = ratingBreakdown[rating];
                    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    return (
                      <div key={rating} className="flex items-center gap-2">
                        <span className="text-[10px] w-3">{rating}</span>
                        <Star className="w-2.5 h-2.5 text-warning fill-warning" />
                        <div className="flex-1 h-1.5 bg-tertiary rounded-full">
                          <div
                            className="h-full bg-warning rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-[10px] w-6 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-2 max-h-[calc(100vh-350px)] overflow-y-auto pb-20">
              {reviews.map((review) => (
                <div key={review.id} className="bg-secondary rounded-xl p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-xs font-medium">{review.customerName.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{review.customerName}</p>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                "w-2.5 h-2.5",
                                star <= review.rating
                                  ? "text-warning fill-warning"
                                  : "text-muted-foreground"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{review.productName}</p>
                  <p className="text-sm">{review.comment}</p>
                  {review.verified && (
                    <div className="flex items-center gap-1 mt-2">
                      <Check className="w-3 h-3 text-success" />
                      <span className="text-[10px] text-success">Verified Purchase</span>
                    </div>
                  )}
                  {review.response && (
                    <div className="mt-3 p-2 bg-primary/10 rounded-lg">
                      <p className="text-[10px] text-primary font-medium mb-1">Your Response:</p>
                      <p className="text-xs">{review.response}</p>
                    </div>
                  )}
                  {!review.response && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 h-7 text-xs"
                      onClick={() => setShowReviewResponse(review)}
                    >
                      <MessageSquare className="w-3 h-3 mr-1" />
                      Respond
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add Product</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowAddProduct(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-center">
                <button className="w-20 h-20 rounded-xl bg-secondary flex flex-col items-center justify-center gap-1">
                  <Camera className="w-5 h-5 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">Photo</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Product Name *</label>
                <Input
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="e.g., Classic T-Shirt"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Description</label>
                <Textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Product description..."
                  className="min-h-[60px] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Price (R) *</label>
                  <Input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="299"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Compare Price</label>
                  <Input
                    type="number"
                    value={newProduct.comparePrice}
                    onChange={(e) => setNewProduct({ ...newProduct, comparePrice: e.target.value })}
                    placeholder="399"
                    className="h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Stock *</label>
                  <Input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    placeholder="10"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-secondary text-sm border-0"
                  >
                    <option>Clothing</option>
                    <option>Footwear</option>
                    <option>Accessories</option>
                    <option>Electronics</option>
                    <option>Sports</option>
                    <option>Home</option>
                  </select>
                </div>
              </div>

              <Button
                className="w-full gradient-card h-11"
                disabled={!newProduct.name || !newProduct.price || !newProduct.stock}
                onClick={handleAddProduct}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Product
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {showEditProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Edit Product</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowEditProduct(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-xl bg-white flex items-center justify-center text-3xl">
                  {showEditProduct.image}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Product Name</label>
                <Input
                  value={showEditProduct.name}
                  onChange={(e) => setShowEditProduct({ ...showEditProduct, name: e.target.value })}
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Description</label>
                <Textarea
                  value={showEditProduct.description}
                  onChange={(e) => setShowEditProduct({ ...showEditProduct, description: e.target.value })}
                  className="min-h-[60px] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Price (R)</label>
                  <Input
                    type="number"
                    value={showEditProduct.price}
                    onChange={(e) => setShowEditProduct({ ...showEditProduct, price: parseInt(e.target.value) || 0 })}
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Compare Price</label>
                  <Input
                    type="number"
                    value={showEditProduct.comparePrice || ""}
                    onChange={(e) => setShowEditProduct({ ...showEditProduct, comparePrice: parseInt(e.target.value) || undefined })}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Stock</label>
                  <Input
                    type="number"
                    value={showEditProduct.stock}
                    onChange={(e) => setShowEditProduct({ ...showEditProduct, stock: parseInt(e.target.value) || 0 })}
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Category</label>
                  <select
                    value={showEditProduct.category}
                    onChange={(e) => setShowEditProduct({ ...showEditProduct, category: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg bg-secondary text-sm border-0"
                  >
                    <option>Clothing</option>
                    <option>Footwear</option>
                    <option>Accessories</option>
                    <option>Electronics</option>
                    <option>Sports</option>
                    <option>Home</option>
                  </select>
                </div>
              </div>

              <Button
                className="w-full gradient-card h-11"
                onClick={() => {
                  setProducts(products.map(p => p.id === showEditProduct.id ? showEditProduct : p));
                  setShowEditProduct(null);
                  showSuccess("Product updated!");
                }}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{showOrderDetails.orderNumber}</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowOrderDetails(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-4">
              {/* Status */}
              <div className="flex items-center justify-between">
                <span className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium capitalize",
                  getStatusColor(showOrderDetails.status)
                )}>
                  {showOrderDetails.status}
                </span>
                <span className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium capitalize",
                  getStatusColor(showOrderDetails.paymentStatus)
                )}>
                  {showOrderDetails.paymentStatus}
                </span>
              </div>

              {/* Customer Info */}
              <div className="bg-secondary rounded-xl p-3">
                <h4 className="text-xs font-medium mb-2">Customer</h4>
                <p className="font-medium text-sm">{showOrderDetails.customer.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Mail className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{showOrderDetails.customer.email}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Phone className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{showOrderDetails.customer.phone}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-secondary rounded-xl p-3">
                <h4 className="text-xs font-medium mb-2">Delivery</h4>
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs capitalize">{showOrderDetails.deliveryMethod}</span>
                </div>
                {showOrderDetails.deliveryMethod !== "pickup" && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3 h-3 text-muted-foreground mt-0.5" />
                    <span className="text-xs">{showOrderDetails.deliveryAddress}</span>
                  </div>
                )}
              </div>

              {/* Items */}
              <div className="bg-secondary rounded-xl p-3">
                <h4 className="text-xs font-medium mb-2">Items</h4>
                <div className="space-y-2">
                  {showOrderDetails.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border mt-3 pt-3 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(showOrderDetails.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Delivery</span>
                    <span>{showOrderDetails.deliveryFee > 0 ? formatCurrency(showOrderDetails.deliveryFee) : "Free"}</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-primary">{formatCurrency(showOrderDetails.total)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-secondary rounded-xl p-3">
                <h4 className="text-xs font-medium mb-2">Payment</h4>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs capitalize">{showOrderDetails.paymentMethod.replace("bnpl", "Buy Now, Pay Later")}</span>
                </div>
              </div>

              {/* Order Date */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(showOrderDetails.date)} at {formatTime(showOrderDetails.date)}</span>
              </div>

              {/* Actions */}
              {showOrderDetails.status === "pending" && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 h-10"
                    onClick={() => handleUpdateOrderStatus(showOrderDetails.id, "cancelled")}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 h-10 gradient-card"
                    onClick={() => handleUpdateOrderStatus(showOrderDetails.id, "processing")}
                  >
                    Process
                  </Button>
                </div>
              )}

              {showOrderDetails.status === "processing" && (
                <div className="flex gap-2">
                  <Button
                    className="flex-1 h-10 gradient-card"
                    onClick={() => handleUpdateOrderStatus(showOrderDetails.id, "shipped")}
                  >
                    <Truck className="w-4 h-4 mr-1" />
                    Mark Shipped
                  </Button>
                </div>
              )}

              {showOrderDetails.status === "shipped" && (
                <div className="flex gap-2">
                  <Button
                    className="flex-1 h-10 gradient-card"
                    onClick={() => handleUpdateOrderStatus(showOrderDetails.id, "delivered")}
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Mark Delivered
                  </Button>
                </div>
              )}

              {/* Print Button */}
              <Button variant="outline" className="w-full h-10 flex items-center gap-2">
                <Printer className="w-4 h-4" />
                Print Packing Slip
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Review Response Modal */}
      {showReviewResponse && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Respond to Review</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowReviewResponse(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        "w-3 h-3",
                        star <= showReviewResponse.rating
                          ? "text-warning fill-warning"
                          : "text-muted-foreground"
                      )}
                    />
                  ))}
                </div>
                <p className="text-sm">{showReviewResponse.comment}</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Your Response</label>
                <Textarea
                  value={reviewResponse}
                  onChange={(e) => setReviewResponse(e.target.value)}
                  placeholder="Thank you for your feedback..."
                  className="min-h-[80px] text-sm"
                />
              </div>

              <Button
                className="w-full gradient-card h-11"
                disabled={!reviewResponse.trim()}
                onClick={handleRespondToReview}
              >
                Submit Response
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50 animate-in fade-in slide-in-from-top">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">{successMessage}</span>
        </div>
      )}
    </PageLayout>
  );
}
