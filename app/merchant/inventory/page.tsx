"use client";

import { useState } from "react";
import { Search, Plus, Package, AlertTriangle, Edit, X, Check, Camera, DollarSign } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { inventoryItems, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  barcode: string;
  minStock: number;
  maxStock: number;
  supplier: string;
  lastRestocked: string;
  status: string;
}

const categories = ["All", "Groceries", "Dairy", "Bakery", "Beverages", "Household", "Personal Care", "Snacks"];

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "stock" | "price">("name");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showLowStockModal, setShowLowStockModal] = useState(false);
  const [products, setProducts] = useState<Product[]>(inventoryItems as Product[]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: "",
    category: "Groceries",
    barcode: "",
  });

  const filteredItems = products
    .filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.barcode.includes(searchQuery);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "stock") return a.stock - b.stock;
      if (sortBy === "price") return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

  const lowStockItems = products.filter(item => item.status === "low" || item.status === "critical");
  const lowStockCount = lowStockItems.length;
  const totalValue = products.reduce((sum, item) => sum + (item.price * item.stock), 0);
  const totalItems = products.reduce((sum, item) => sum + item.stock, 0);

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.stock) {
      const product: Product = {
        id: `prod_${Date.now()}`,
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        category: newProduct.category,
        barcode: newProduct.barcode || `600${Date.now().toString().slice(-10)}`,
        minStock: 10,
        maxStock: 100,
        supplier: "Manual Entry",
        lastRestocked: new Date().toISOString().split('T')[0],
        status: parseInt(newProduct.stock) < 10 ? "critical" : parseInt(newProduct.stock) < 20 ? "low" : "ok",
      };
      setProducts([product, ...products]);
      setNewProduct({ name: "", price: "", stock: "", category: "Groceries", barcode: "" });
      setShowAddModal(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 2000);
    }
  };

  // Format currency in compact form for large values
  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return `R${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `R${(value / 1000).toFixed(0)}K`;
    }
    return formatCurrency(value);
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Inventory" showSearch />

      <div className="py-3 px-3 space-y-3">
        {/* Stats Cards - Compact with smaller fonts */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-base font-bold">{products.length}</p>
            <p className="text-[9px] text-muted-foreground">Products</p>
          </div>
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-base font-bold text-primary">{totalItems.toLocaleString()}</p>
            <p className="text-[9px] text-muted-foreground">Units</p>
          </div>
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-base font-bold">{formatValue(totalValue)}</p>
            <p className="text-[9px] text-muted-foreground">Value</p>
          </div>
        </div>

        {/* Low Stock Alert - Clickable */}
        {lowStockCount > 0 && (
          <button
            onClick={() => setShowLowStockModal(true)}
            className="w-full bg-warning/10 border border-warning/30 rounded-xl p-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform"
          >
            <div className="w-9 h-9 rounded-xl bg-warning/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-4 h-4 text-warning" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-warning text-sm">{lowStockCount} items low on stock</p>
              <p className="text-xs text-muted-foreground">Tap to view and reorder</p>
            </div>
            <div className="px-2 py-1 rounded bg-warning/20 text-warning text-xs font-medium">
              View
            </div>
          </button>
        )}

        {/* Search & Filter */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 bg-secondary border-0 text-sm"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium transition-all",
                selectedCategory === category
                  ? "gradient-card text-white"
                  : "bg-secondary text-muted-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex gap-2">
          {[
            { id: "name", label: "Name" },
            { id: "stock", label: "Stock" },
            { id: "price", label: "Price" },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setSortBy(option.id as typeof sortBy)}
              className={cn(
                "px-3 py-1 rounded-lg text-xs transition-all",
                sortBy === option.id
                  ? "bg-primary/20 text-primary"
                  : "bg-tertiary text-muted-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Products List */}
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-secondary rounded-xl p-3 flex items-center gap-3"
            >
              <div className="w-11 h-11 rounded-lg bg-tertiary flex items-center justify-center flex-shrink-0">
                <Package className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-sm truncate">{item.name}</h3>
                  {(item.status === "low" || item.status === "critical") && (
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-medium flex-shrink-0",
                      item.status === "critical" ? "bg-error/20 text-error" : "bg-warning/20 text-warning"
                    )}>
                      {item.status === "critical" ? "Critical" : "Low"}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{item.category}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="font-bold text-primary text-sm">{formatCurrency(item.price)}</span>
                  <span className="text-xs text-muted-foreground">Stock: {item.stock}</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="w-8 h-8 flex-shrink-0">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* Add Product Button */}
        <Button
          className="w-full gradient-card h-12 flex items-center gap-2"
          onClick={() => setShowAddModal(true)}
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </Button>
      </div>

      {/* Low Stock Modal */}
      {showLowStockModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Low Stock Items ({lowStockCount})</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowLowStockModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div key={item.id} className="bg-secondary rounded-xl p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-tertiary flex items-center justify-center">
                    <Package className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Stock: {item.stock} units</p>
                  </div>
                  <Button size="sm" className="gradient-card h-8">Reorder</Button>
                </div>
              ))}
            </div>

            <Button className="w-full gradient-card h-11 mt-4" onClick={() => setShowLowStockModal(false)}>
              Done
            </Button>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add New Product</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              {/* Product Image Placeholder */}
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
                  placeholder="e.g., Milk (2L)"
                  className="h-10"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Price (R) *</label>
                  <div className="relative">
                    <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                    <Input
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      placeholder="0.00"
                      className="h-10 pl-7"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Stock *</label>
                  <Input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    placeholder="0"
                    className="h-10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Category</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {categories.slice(1, 7).map((category) => (
                    <button
                      key={category}
                      onClick={() => setNewProduct({ ...newProduct, category })}
                      className={cn(
                        "p-2 rounded text-[10px] text-center transition-all",
                        newProduct.category === category
                          ? "bg-primary/20 border border-primary"
                          : "bg-secondary border border-transparent"
                      )}
                    >
                      {category}
                    </button>
                  ))}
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

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">Product added!</span>
        </div>
      )}
    </PageLayout>
  );
}
