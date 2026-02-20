"use client";

import { useState } from "react";
import {
  Package, ShoppingCart, Building, Star, ChevronRight,
  Search, Filter, Clock, Check, X, Truck, FileText,
  Plus, ArrowRight, TrendingUp, Users, DollarSign,
  MessageSquare, BarChart3
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const supplierTiers = [
  { id: "bronze", name: "Bronze", color: "text-orange-600", bgColor: "bg-orange-600/20", minRating: 3.0 },
  { id: "silver", name: "Silver", color: "text-gray-400", bgColor: "bg-gray-400/20", minRating: 3.5 },
  { id: "gold", name: "Gold", color: "text-yellow-500", bgColor: "bg-yellow-500/20", minRating: 4.0 },
];

const productCategories = [
  { id: "groceries", name: "Groceries", icon: "🛒", count: 1250 },
  { id: "beverages", name: "Beverages", icon: "🥤", count: 450 },
  { id: "snacks", name: "Snacks", icon: "🍪", count: 680 },
  { id: "household", name: "Household", icon: "🏠", count: 520 },
  { id: "personal", name: "Personal Care", icon: "🧴", count: 380 },
  { id: "electronics", name: "Electronics", icon: "📱", count: 150 },
];

const featuredSuppliers = [
  {
    id: "SUP001",
    name: "Mega Wholesale SA",
    category: "Groceries",
    tier: "gold",
    rating: 4.8,
    reviews: 234,
    onTimeRate: 98,
    products: 450,
    location: "Johannesburg",
    verified: true,
    responseTime: "< 1 hour"
  },
  {
    id: "SUP002",
    name: "Cape Fresh Produce",
    category: "Fresh Produce",
    tier: "gold",
    rating: 4.7,
    reviews: 189,
    onTimeRate: 96,
    products: 120,
    location: "Cape Town",
    verified: true,
    responseTime: "< 2 hours"
  },
  {
    id: "SUP003",
    name: "Durban Distributors",
    category: "Beverages",
    tier: "silver",
    rating: 4.3,
    reviews: 156,
    onTimeRate: 92,
    products: 280,
    location: "Durban",
    verified: true,
    responseTime: "< 4 hours"
  },
];

const trendingProducts = [
  { id: "PRD001", name: "Coca-Cola 2L (Case 12)", price: 285, moq: 10, supplier: "Mega Wholesale SA", image: "🥤" },
  { id: "PRD002", name: "Sunflower Oil 5L", price: 165, moq: 6, supplier: "Cape Fresh Produce", image: "🫒" },
  { id: "PRD003", name: "Rice 10kg Bag", price: 195, moq: 5, supplier: "Mega Wholesale SA", image: "🍚" },
  { id: "PRD004", name: "Toilet Paper 48-Pack", price: 220, moq: 4, supplier: "Durban Distributors", image: "🧻" },
];

const recentOrders = [
  { id: "ORD001", supplier: "Mega Wholesale SA", items: 5, total: 4500, status: "delivered", date: "2024-01-14" },
  { id: "ORD002", supplier: "Cape Fresh Produce", items: 3, total: 2800, status: "in_transit", date: "2024-01-13" },
  { id: "ORD003", supplier: "Durban Distributors", items: 8, total: 6200, status: "processing", date: "2024-01-12" },
];

const rfqs = [
  { id: "RFQ001", title: "Monthly Grocery Supply", quotes: 5, deadline: "2 days", status: "active" },
  { id: "RFQ002", title: "Beverage Bulk Order", quotes: 3, deadline: "5 days", status: "active" },
];

export default function GroSupplyPage() {
  const [selectedTab, setSelectedTab] = useState<"marketplace" | "orders" | "rfqs">("marketplace");
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showProductDetail, setShowProductDetail] = useState<string | null>(null);
  const [showSupplierDetail, setShowSupplierDetail] = useState<string | null>(null);
  const [showCreateRFQ, setShowCreateRFQ] = useState(false);
  const [cartItems, setCartItems] = useState<{ id: string; qty: number }[]>([]);

  const cartTotal = cartItems.reduce((sum, item) => {
    const product = trendingProducts.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const addToCart = (productId: string) => {
    const existing = cartItems.find(item => item.id === productId);
    if (existing) {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { id: productId, qty: 1 }]);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "text-success";
      case "in_transit": return "text-primary";
      case "processing": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "delivered": return "Delivered";
      case "in_transit": return "In Transit";
      case "processing": return "Processing";
      default: return status;
    }
  };

  const getTierBadge = (tier: string) => {
    const tierData = supplierTiers.find(t => t.id === tier);
    if (!tierData) return null;
    return (
      <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-medium", tierData.bgColor, tierData.color)}>
        {tierData.name}
      </span>
    );
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="GroSupply B2B" rightContent={
        <div className="flex items-center gap-2">
          <button onClick={() => setShowSearch(true)}>
            <Search className="w-5 h-5" />
          </button>
          {cartItems.length > 0 && (
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-[10px] text-white flex items-center justify-center">
                {cartItems.length}
              </span>
            </div>
          )}
        </div>
      } />

      <div className="py-3 px-3 space-y-3">
        {/* Stats Banner */}
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-5 h-5" />
            <span className="font-semibold">B2B Marketplace</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">50K+</p>
              <p className="text-[10px] opacity-80">Products</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">500+</p>
              <p className="text-[10px] opacity-80">Suppliers</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">98%</p>
              <p className="text-[10px] opacity-80">On-Time</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-secondary rounded-xl">
          {[
            { id: "marketplace", label: "Marketplace" },
            { id: "orders", label: "Orders" },
            { id: "rfqs", label: "RFQs" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
              className={cn(
                "flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all",
                selectedTab === tab.id
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Marketplace Tab */}
        {selectedTab === "marketplace" && (
          <div className="space-y-3">
            {/* Categories */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Categories</h3>
              <div className="grid grid-cols-3 gap-2">
                {productCategories.map((category) => (
                  <button
                    key={category.id}
                    className="bg-secondary rounded-xl p-3 flex flex-col items-center gap-1"
                  >
                    <span className="text-2xl">{category.icon}</span>
                    <span className="text-[10px] font-medium text-center">{category.name}</span>
                    <span className="text-[10px] text-muted-foreground">{category.count}+</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Suppliers */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">Featured Suppliers</h3>
                <button className="text-xs text-primary">View All</button>
              </div>
              {featuredSuppliers.map((supplier) => (
                <button
                  key={supplier.id}
                  onClick={() => setShowSupplierDetail(supplier.id)}
                  className="w-full bg-secondary rounded-xl p-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl gradient-card flex items-center justify-center">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{supplier.name}</p>
                        {supplier.verified && (
                          <Check className="w-3 h-3 text-primary" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-0.5">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span>{supplier.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{supplier.products} products</span>
                        <span>•</span>
                        <span>{supplier.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      {getTierBadge(supplier.tier)}
                      <span className="text-[10px] text-success mt-1">{supplier.onTimeRate}% on-time</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>

            {/* Trending Products */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">Trending Products</h3>
                <button className="text-xs text-primary">View All</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {trendingProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setShowProductDetail(product.id)}
                    className="bg-secondary rounded-xl p-3 text-left"
                  >
                    <div className="text-3xl mb-2">{product.image}</div>
                    <p className="font-medium text-xs truncate">{product.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{product.supplier}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-bold text-sm">{formatCurrency(product.price)}</p>
                      <span className="text-[10px] text-muted-foreground">MOQ: {product.moq}</span>
                    </div>
                    <Button
                      size="sm"
                      className="w-full mt-2 h-7 text-[10px]"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product.id);
                      }}
                    >
                      Add to Cart
                    </Button>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {selectedTab === "orders" && (
          <div className="space-y-3">
            {/* Order Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-xl font-bold">12</p>
                <p className="text-[10px] text-muted-foreground">This Month</p>
              </div>
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-primary">{formatCurrency(28500)}</p>
                <p className="text-[10px] text-muted-foreground">Total Spend</p>
              </div>
              <div className="bg-secondary rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-success">96%</p>
                <p className="text-[10px] text-muted-foreground">On-Time Rate</p>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Recent Orders</h3>
              {recentOrders.map((order) => (
                <div key={order.id} className="bg-secondary rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      order.status === "delivered" ? "bg-success/20" :
                      order.status === "in_transit" ? "bg-primary/20" : "bg-warning/20"
                    )}>
                      {order.status === "delivered" ? (
                        <Check className="w-5 h-5 text-success" />
                      ) : order.status === "in_transit" ? (
                        <Truck className="w-5 h-5 text-primary" />
                      ) : (
                        <Clock className="w-5 h-5 text-warning" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{order.supplier}</p>
                      <p className="text-xs text-muted-foreground">{order.items} items • {order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{formatCurrency(order.total)}</p>
                      <p className={cn("text-[10px]", getStatusColor(order.status))}>
                        {getStatusLabel(order.status)}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RFQs Tab */}
        {selectedTab === "rfqs" && (
          <div className="space-y-3">
            {/* Create RFQ Button */}
            <Button
              className="w-full gradient-card h-11"
              onClick={() => setShowCreateRFQ(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create RFQ
            </Button>

            {/* What is RFQ */}
            <div className="bg-tertiary rounded-xl p-3">
              <h4 className="text-xs font-medium mb-2">What is an RFQ?</h4>
              <p className="text-[10px] text-muted-foreground">
                Request for Quotation (RFQ) lets you broadcast your procurement needs to multiple suppliers.
                They submit competitive quotes, and you choose the best offer.
              </p>
            </div>

            {/* Active RFQs */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Active RFQs</h3>
              {rfqs.map((rfq) => (
                <div key={rfq.id} className="bg-secondary rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-sm">{rfq.title}</p>
                    <span className="px-1.5 py-0.5 bg-success/20 text-success text-[10px] rounded">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{rfq.quotes} quotes received</span>
                    <span>Expires in {rfq.deadline}</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2 h-8 text-xs">
                    View Quotes
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Benefits */}
        <div className="bg-secondary rounded-xl p-3">
          <h3 className="font-semibold text-sm mb-2">Why GroSupply?</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: TrendingUp, text: "Bulk Discounts" },
              { icon: Truck, text: "Free Delivery >R1000" },
              { icon: Check, text: "Verified Suppliers" },
              { icon: DollarSign, text: "30-Day Terms" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-tertiary rounded-lg">
                <item.icon className="w-4 h-4 text-primary" />
                <span className="text-xs">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search Modal */}
      {showSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 pt-4">
          <div className="bg-background w-full max-w-md rounded-2xl mx-4 overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, suppliers..."
                  className="border-0 focus-visible:ring-0"
                  autoFocus
                />
                <Button variant="ghost" size="icon" onClick={() => {
                  setShowSearch(false);
                  setSearchQuery("");
                }}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            {searchQuery && (
              <div className="p-3 max-h-[60vh] overflow-y-auto">
                <p className="text-xs text-muted-foreground mb-2">
                  {trendingProducts.length} results for "{searchQuery}"
                </p>
                {trendingProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      setShowSearch(false);
                      setShowProductDetail(product.id);
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-secondary"
                  >
                    <span className="text-2xl">{product.image}</span>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.supplier}</p>
                    </div>
                    <p className="font-bold text-sm">{formatCurrency(product.price)}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {showProductDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            {(() => {
              const product = trendingProducts.find(p => p.id === showProductDetail);
              if (!product) return null;
              return (
                <>
                  <div className="sticky top-0 bg-background p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Product Details</h3>
                      <Button variant="ghost" size="icon" onClick={() => setShowProductDetail(null)}>
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="text-center py-6 bg-secondary rounded-xl">
                      <span className="text-6xl">{product.image}</span>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg">{product.name}</h4>
                      <p className="text-sm text-muted-foreground">{product.supplier}</p>
                    </div>

                    <div className="bg-secondary rounded-xl p-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Price per Unit</span>
                        <span className="text-sm font-medium">{formatCurrency(product.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Min. Order Qty</span>
                        <span className="text-sm font-medium">{product.moq} units</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Delivery</span>
                        <span className="text-sm font-medium text-success">Free (JHB)</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Input type="number" defaultValue={product.moq} className="h-11 w-20" />
                      <Button className="flex-1 gradient-card h-11" onClick={() => {
                        addToCart(product.id);
                        setShowProductDetail(null);
                      }}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>

                    <Button variant="outline" className="w-full h-11">
                      Request Quote
                    </Button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Supplier Detail Modal */}
      {showSupplierDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            {(() => {
              const supplier = featuredSuppliers.find(s => s.id === showSupplierDetail);
              if (!supplier) return null;
              return (
                <>
                  <div className="sticky top-0 bg-background p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Supplier Profile</h3>
                      <Button variant="ghost" size="icon" onClick={() => setShowSupplierDetail(null)}>
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-2xl gradient-card flex items-center justify-center mx-auto mb-3">
                        <Building className="w-10 h-10 text-white" />
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <h4 className="font-semibold text-lg">{supplier.name}</h4>
                        {supplier.verified && (
                          <Check className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        {getTierBadge(supplier.tier)}
                        <span className="text-xs text-muted-foreground">{supplier.location}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-secondary rounded-xl p-3 text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-bold">{supplier.rating}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground">{supplier.reviews} reviews</p>
                      </div>
                      <div className="bg-secondary rounded-xl p-3 text-center">
                        <p className="font-bold text-success">{supplier.onTimeRate}%</p>
                        <p className="text-[10px] text-muted-foreground">On-time delivery</p>
                      </div>
                      <div className="bg-secondary rounded-xl p-3 text-center">
                        <p className="font-bold">{supplier.products}</p>
                        <p className="text-[10px] text-muted-foreground">Products</p>
                      </div>
                    </div>

                    <div className="bg-secondary rounded-xl p-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Category</span>
                        <span className="text-sm font-medium">{supplier.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Response Time</span>
                        <span className="text-sm font-medium">{supplier.responseTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Location</span>
                        <span className="text-sm font-medium">{supplier.location}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="h-11">
                        <Package className="w-4 h-4 mr-1" />
                        View Products
                      </Button>
                      <Button variant="outline" className="h-11">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Contact
                      </Button>
                    </div>

                    <Button className="w-full gradient-card h-11">
                      Request Quote from Supplier
                    </Button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Create RFQ Modal */}
      {showCreateRFQ && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Create RFQ</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowCreateRFQ(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium">Title</label>
                <Input placeholder="e.g., Monthly Grocery Supply" className="h-10" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {productCategories.slice(0, 6).map((cat) => (
                    <button
                      key={cat.id}
                      className="p-2 bg-secondary rounded-lg text-xs text-center"
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Description</label>
                <textarea
                  className="w-full h-24 bg-secondary rounded-xl p-3 text-sm border-0 resize-none"
                  placeholder="Describe your requirements..."
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <label className="text-xs font-medium">Quantity</label>
                  <Input type="number" placeholder="100" className="h-10" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Budget (R)</label>
                  <Input type="number" placeholder="50000" className="h-10" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Deadline</label>
                <Input type="date" className="h-10" />
              </div>

              <Button className="w-full gradient-card h-11">
                <Plus className="w-4 h-4 mr-2" />
                Broadcast to Suppliers
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Summary (Fixed Bottom) */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-16 left-3 right-3 bg-primary rounded-xl p-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">{cartItems.length} items</p>
              <p className="text-white/80 text-xs">{formatCurrency(cartTotal)}</p>
            </div>
          </div>
          <Button className="bg-white text-primary hover:bg-white/90 h-9">
            Checkout
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}
    </PageLayout>
  );
}
