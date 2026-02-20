"use client";

import { useState } from "react";
import {
  AlertTriangle, Clock, Check, X, ChevronRight, Filter,
  Package, RefreshCw, Trash2, TrendingDown
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type ExpiryStatus = "critical" | "warning" | "good" | "expired";

interface ExpiryProduct {
  id: string;
  name: string;
  sku: string;
  batchNumber: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  daysToExpiry: number;
  status: ExpiryStatus;
  costPrice: number;
  sellPrice: number;
  category: string;
  location: string;
}

const mockProducts: ExpiryProduct[] = [
  { id: "1", name: "Fresh Milk 2L", sku: "FML002", batchNumber: "B2024-0115", quantity: 24, unit: "units", expiryDate: "2024-01-17", daysToExpiry: 1, status: "critical", costPrice: 22, sellPrice: 35, category: "Dairy", location: "Fridge A" },
  { id: "2", name: "Greek Yogurt 500g", sku: "GYK500", batchNumber: "B2024-0112", quantity: 18, unit: "units", expiryDate: "2024-01-19", daysToExpiry: 3, status: "warning", costPrice: 28, sellPrice: 45, category: "Dairy", location: "Fridge A" },
  { id: "3", name: "Whole Wheat Bread", sku: "WWB001", batchNumber: "B2024-0116", quantity: 12, unit: "loaves", expiryDate: "2024-01-18", daysToExpiry: 2, status: "warning", costPrice: 15, sellPrice: 28, category: "Bakery", location: "Shelf B1" },
  { id: "4", name: "Farm Eggs 12pk", sku: "FEG012", batchNumber: "B2024-0108", quantity: 36, unit: "packs", expiryDate: "2024-01-25", daysToExpiry: 9, status: "good", costPrice: 32, sellPrice: 55, category: "Dairy", location: "Fridge B" },
  { id: "5", name: "Chicken Breast 1kg", sku: "CKB001", batchNumber: "B2024-0115", quantity: 8, unit: "kg", expiryDate: "2024-01-16", daysToExpiry: 0, status: "expired", costPrice: 85, sellPrice: 130, category: "Meat", location: "Freezer 1" },
  { id: "6", name: "Mixed Salad 250g", sku: "MSL250", batchNumber: "B2024-0116", quantity: 30, unit: "units", expiryDate: "2024-01-17", daysToExpiry: 1, status: "critical", costPrice: 12, sellPrice: 25, category: "Fresh Produce", location: "Fridge C" },
  { id: "7", name: "Butter 500g", sku: "BTR500", batchNumber: "B2024-0110", quantity: 15, unit: "units", expiryDate: "2024-02-15", daysToExpiry: 30, status: "good", costPrice: 45, sellPrice: 75, category: "Dairy", location: "Fridge A" },
  { id: "8", name: "Orange Juice 1L", sku: "OJL001", batchNumber: "B2024-0114", quantity: 20, unit: "units", expiryDate: "2024-01-22", daysToExpiry: 6, status: "good", costPrice: 18, sellPrice: 32, category: "Beverages", location: "Shelf C1" },
];

const statusFilters = [
  { id: "all", label: "All", color: "bg-secondary" },
  { id: "critical", label: "Critical (< 2 days)", color: "bg-red-500/20 text-red-500" },
  { id: "warning", label: "Warning (3-5 days)", color: "bg-yellow-500/20 text-yellow-500" },
  { id: "expired", label: "Expired", color: "bg-muted/20 text-muted-foreground" },
];

const getStatusColor = (status: ExpiryStatus): string => {
  switch (status) {
    case "critical": return "text-red-500";
    case "warning": return "text-yellow-500";
    case "good": return "text-success";
    case "expired": return "text-muted-foreground";
  }
};

const getStatusBgColor = (status: ExpiryStatus): string => {
  switch (status) {
    case "critical": return "bg-red-500/20";
    case "warning": return "bg-yellow-500/20";
    case "good": return "bg-success/20";
    case "expired": return "bg-muted/20";
  }
};

const getStatusLabel = (status: ExpiryStatus): string => {
  switch (status) {
    case "critical": return "Critical";
    case "warning": return "Warning";
    case "good": return "Good";
    case "expired": return "Expired";
  }
};

export default function ExpiryPage() {
  const [products, setProducts] = useState<ExpiryProduct[]>(mockProducts);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<ExpiryProduct | null>(null);
  const [showDiscountModal, setShowDiscountModal] = useState(false);

  const filteredProducts = selectedFilter === "all"
    ? products
    : products.filter((p) => p.status === selectedFilter);

  const stats = {
    critical: products.filter((p) => p.status === "critical").length,
    warning: products.filter((p) => p.status === "warning").length,
    expired: products.filter((p) => p.status === "expired").length,
    atRiskValue: products
      .filter((p) => p.status === "critical" || p.status === "warning")
      .reduce((sum, p) => sum + p.costPrice * p.quantity, 0),
  };

  const handleMarkExpired = (id: string) => {
    setProducts(products.map((p) =>
      p.id === id ? { ...p, status: "expired" as ExpiryStatus, daysToExpiry: -1 } : p
    ));
    setSelectedProduct(null);
  };

  const handleRemove = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    setSelectedProduct(null);
  };

  const applyDiscount = (discountPercent: number) => {
    // In real app, this would update the product pricing
    setShowDiscountModal(false);
    setSelectedProduct(null);
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Expiry Tracking" />

      <div className="py-3 px-3 space-y-3">
        {/* Alert Banner */}
        {stats.critical > 0 && (
          <div className="bg-red-500/20 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-500/30 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-red-500">{stats.critical} Items Critical</p>
              <p className="text-xs text-muted-foreground">Expiring within 48 hours</p>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs border-red-500 text-red-500">
              View
            </Button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-red-500/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-red-500">{stats.critical}</p>
            <p className="text-[10px] text-muted-foreground">Critical</p>
          </div>
          <div className="bg-yellow-500/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-yellow-500">{stats.warning}</p>
            <p className="text-[10px] text-muted-foreground">Warning</p>
          </div>
          <div className="bg-muted/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold">{stats.expired}</p>
            <p className="text-[10px] text-muted-foreground">Expired</p>
          </div>
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-lg font-bold">{formatCurrency(stats.atRiskValue)}</p>
            <p className="text-[10px] text-muted-foreground">At Risk</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {statusFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                selectedFilter === filter.id
                  ? "gradient-card text-white"
                  : filter.color
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Products List */}
        <div className="space-y-2">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">No products in this category</p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className={cn(
                  "w-full bg-secondary rounded-xl p-3 text-left transition-all",
                  product.status === "critical" && "ring-2 ring-red-500",
                  product.status === "expired" && "opacity-60"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex flex-col items-center justify-center",
                    getStatusBgColor(product.status)
                  )}>
                    <span className={cn("text-lg font-bold", getStatusColor(product.status))}>
                      {product.daysToExpiry >= 0 ? product.daysToExpiry : "!"}
                    </span>
                    <span className="text-[8px] text-muted-foreground">days</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{product.name}</p>
                      <span className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded capitalize",
                        getStatusBgColor(product.status),
                        getStatusColor(product.status)
                      )}>
                        {getStatusLabel(product.status)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {product.quantity} {product.unit} • Batch: {product.batchNumber}
                    </p>
                    <p className="text-xs text-muted-foreground">{product.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{formatCurrency(product.costPrice * product.quantity)}</p>
                    <p className="text-[10px] text-muted-foreground">Cost Value</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-tertiary rounded-xl p-3 space-y-2">
          <h4 className="text-xs font-medium">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-10 text-xs">
              <TrendingDown className="w-3 h-3 mr-1" />
              Apply Bulk Discount
            </Button>
            <Button variant="outline" className="h-10 text-xs">
              <RefreshCw className="w-3 h-3 mr-1" />
              Generate Report
            </Button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{selectedProduct.name}</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedProduct(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Status Card */}
              <div className={cn(
                "p-4 rounded-xl text-center",
                getStatusBgColor(selectedProduct.status)
              )}>
                <p className={cn("text-4xl font-bold", getStatusColor(selectedProduct.status))}>
                  {selectedProduct.daysToExpiry >= 0 ? selectedProduct.daysToExpiry : "!"}
                </p>
                <p className="text-sm text-muted-foreground">days until expiry</p>
                <p className={cn("text-xs mt-1 capitalize", getStatusColor(selectedProduct.status))}>
                  {getStatusLabel(selectedProduct.status)}
                </p>
              </div>

              {/* Details */}
              <div className="bg-secondary rounded-xl p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">SKU</span>
                  <span className="text-sm font-mono">{selectedProduct.sku}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Batch</span>
                  <span className="text-sm">{selectedProduct.batchNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Quantity</span>
                  <span className="text-sm">{selectedProduct.quantity} {selectedProduct.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Location</span>
                  <span className="text-sm">{selectedProduct.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Expiry Date</span>
                  <span className="text-sm">{selectedProduct.expiryDate}</span>
                </div>
              </div>

              {/* Value */}
              <div className="bg-secondary rounded-xl p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Cost Price</span>
                  <span className="text-sm">{formatCurrency(selectedProduct.costPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Sell Price</span>
                  <span className="text-sm">{formatCurrency(selectedProduct.sellPrice)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2">
                  <span className="text-muted-foreground text-sm">Total Value</span>
                  <span className="font-bold">{formatCurrency(selectedProduct.costPrice * selectedProduct.quantity)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                {(selectedProduct.status === "critical" || selectedProduct.status === "warning") && (
                  <>
                    <Button
                      className="w-full gradient-card h-11"
                      onClick={() => setShowDiscountModal(true)}
                    >
                      <TrendingDown className="w-4 h-4 mr-2" />
                      Apply Discount to Clear Stock
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="h-10" onClick={() => handleMarkExpired(selectedProduct.id)}>
                        Mark Expired
                      </Button>
                      <Button variant="outline" className="h-10 text-red-500" onClick={() => handleRemove(selectedProduct.id)}>
                        <Trash2 className="w-3 h-3 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </>
                )}

                {selectedProduct.status === "expired" && (
                  <Button variant="outline" className="w-full h-11 text-red-500" onClick={() => handleRemove(selectedProduct.id)}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove from Inventory
                  </Button>
                )}

                {selectedProduct.status === "good" && (
                  <Button variant="outline" className="w-full h-11">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Update Expiry Date
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discount Modal */}
      {showDiscountModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Apply Discount</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowDiscountModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              Discount {selectedProduct.name} to help clear stock before expiry.
            </p>

            <div className="grid grid-cols-3 gap-2 mb-4">
              {[10, 20, 30, 40, 50].map((percent) => (
                <button
                  key={percent}
                  onClick={() => applyDiscount(percent)}
                  className="p-3 bg-secondary rounded-xl text-center hover:bg-tertiary transition-all"
                >
                  <p className="font-bold text-lg">{percent}%</p>
                  <p className="text-xs text-muted-foreground">
                    {formatCurrency(selectedProduct.sellPrice * (1 - percent / 100))}
                  </p>
                </button>
              ))}
            </div>

            <Button variant="outline" className="w-full h-11" onClick={() => setShowDiscountModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
