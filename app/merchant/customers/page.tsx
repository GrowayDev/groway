"use client";

import { useState } from "react";
import { Search, Plus, User, Star, Phone, Mail, ChevronRight, Gift, TrendingUp, X, Check, MessageCircle } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { merchantCustomers, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const tierColors: Record<string, string> = {
  Bronze: "bg-amber-700",
  Silver: "bg-gray-400",
  Gold: "bg-yellow-500",
  Platinum: "bg-slate-200 text-gray-900",
};

const tierTextColors: Record<string, string> = {
  Bronze: "text-amber-600",
  Silver: "text-gray-400",
  Gold: "text-yellow-500",
  Platinum: "text-slate-300",
};

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalSpent: number;
  visitCount: number;
  lastVisit: string;
  tier: string;
}

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    email: "",
  });
  
  const [customers, setCustomers] = useState<Customer[]>(merchantCustomers as Customer[]);

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          customer.phone.includes(searchQuery) ||
                          customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = !selectedTier || customer.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const totalCustomers = customers.length;
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);
  const avgSpent = totalRevenue / totalCustomers;

  const handleAddCustomer = () => {
    if (newCustomer.name && newCustomer.phone.length >= 9) {
      const customer: Customer = {
        id: `cust_${Date.now()}`,
        name: newCustomer.name,
        phone: `+27 ${newCustomer.phone}`,
        email: newCustomer.email || "N/A",
        totalSpent: 0,
        visitCount: 0,
        lastVisit: new Date().toISOString().split('T')[0],
        tier: "Bronze",
      };
      setCustomers([customer, ...customers]);
      setNewCustomer({ name: "", phone: "", email: "" });
      setShowAddModal(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 2000);
    }
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Customers" />

      <div className="py-4 px-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{totalCustomers}</p>
            <p className="text-xs text-muted-foreground">Customers</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-primary">{formatCurrency(totalRevenue)}</p>
            <p className="text-xs text-muted-foreground">Total Revenue</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{formatCurrency(avgSpent)}</p>
            <p className="text-xs text-muted-foreground">Avg. Spent</p>
          </div>
        </div>

        {/* Tier Distribution */}
        <div className="bg-secondary rounded-xl p-4">
          <h3 className="font-semibold mb-3">Customer Tiers</h3>
          <div className="grid grid-cols-4 gap-2">
            {["Bronze", "Silver", "Gold", "Platinum"].map((tier) => {
              const count = customers.filter(c => c.tier === tier).length;
              const percentage = (count / totalCustomers) * 100;
              return (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(selectedTier === tier ? null : tier)}
                  className={cn(
                    "p-3 rounded-xl text-center transition-all active:scale-95",
                    selectedTier === tier ? "ring-2 ring-primary" : ""
                  )}
                  style={{ backgroundColor: `var(--color-tertiary)` }}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center text-white text-xs font-bold",
                    tierColors[tier]
                  )}>
                    {count}
                  </div>
                  <p className="text-xs">{tier}</p>
                  <p className="text-xs text-muted-foreground">{percentage.toFixed(0)}%</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search customers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-secondary border-0"
          />
        </div>

        {/* Top Customers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Top Customers</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {customers
              .sort((a, b) => b.totalSpent - a.totalSpent)
              .slice(0, 4)
              .map((customer, index) => (
                <div
                  key={customer.id}
                  className="flex-shrink-0 w-36 bg-secondary rounded-xl p-3 text-center"
                >
                  <div className="relative inline-block mb-2">
                    <div className="w-12 h-12 rounded-full gradient-card flex items-center justify-center">
                      <span className="text-lg font-bold text-white">
                        {customer.name.charAt(0)}
                      </span>
                    </div>
                    {index === 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-yellow-500 flex items-center justify-center">
                        <Star className="w-3 h-3 text-white fill-white" />
                      </div>
                    )}
                  </div>
                  <p className="font-semibold text-sm truncate">{customer.name.split(" ")[0]}</p>
                  <p className="text-xs text-muted-foreground">{customer.visitCount} visits</p>
                  <p className={cn("text-sm font-bold mt-1", tierTextColors[customer.tier])}>
                    {formatCurrency(customer.totalSpent)}
                  </p>
                </div>
              ))}
          </div>
        </div>

        {/* Customer List */}
        <div className="space-y-3">
          <h3 className="font-semibold">
            {selectedTier ? `${selectedTier} Customers` : "All Customers"}
          </h3>
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              className="bg-secondary rounded-xl p-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full gradient-card flex items-center justify-center">
                  <span className="text-lg font-bold text-white">
                    {customer.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold truncate">{customer.name}</h3>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium text-white",
                      tierColors[customer.tier]
                    )}>
                      {customer.tier}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {customer.phone}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Total Spent</p>
                  <p className="font-bold text-primary">{formatCurrency(customer.totalSpent)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Visits</p>
                  <p className="font-bold">{customer.visitCount}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Visit</p>
                  <p className="font-medium text-sm">{customer.lastVisit}</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  <Gift className="w-4 h-4 mr-1" />
                  Send Offer
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  View History
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Customer Button */}
        <Button 
          className="w-full gradient-card h-14 flex items-center gap-2"
          onClick={() => setShowAddModal(true)}
        >
          <Plus className="w-5 h-5" />
          Add New Customer
        </Button>
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add New Customer</h3>
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8" 
                onClick={() => setShowAddModal(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name *</label>
                <Input
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                  placeholder="Enter customer name"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-green-500" />
                  WhatsApp Number *
                </label>
                <div className="flex gap-2">
                  <div className="flex items-center px-4 bg-secondary rounded-xl border border-border">
                    <span className="text-muted-foreground">+27</span>
                  </div>
                  <Input
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value.replace(/\D/g, "").slice(0, 9) })}
                    placeholder="82 123 4567"
                    className="flex-1 h-12"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Receipts and offers will be sent via WhatsApp</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email (optional)</label>
                <Input
                  type="email"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  placeholder="customer@email.com"
                  className="h-12"
                />
              </div>

              <div className="bg-tertiary rounded-xl p-3">
                <p className="text-xs text-muted-foreground">
                  New customers start at Bronze tier and can earn rewards with each purchase.
                </p>
              </div>

              <Button 
                className="w-full gradient-card h-12"
                disabled={!newCustomer.name || newCustomer.phone.length < 9}
                onClick={handleAddCustomer}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-3 rounded-xl flex items-center gap-2 shadow-lg z-50 animate-in fade-in">
          <Check className="w-5 h-5" />
          <span className="font-medium">Customer added successfully!</span>
        </div>
      )}
    </PageLayout>
  );
}
