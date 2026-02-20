"use client";

import { useState } from "react";
import {
  Zap, Droplets, Tv, Phone, Building, Shield, ChevronRight,
  Search, Clock, Check, X, AlertTriangle, Calendar, Plus,
  Repeat, FileText, History
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const billerCategories = [
  { id: "electricity", name: "Electricity", icon: Zap, color: "text-yellow-500", bgColor: "bg-yellow-500/20" },
  { id: "water", name: "Water", icon: Droplets, color: "text-blue-500", bgColor: "bg-blue-500/20" },
  { id: "tv", name: "TV & Streaming", icon: Tv, color: "text-purple-500", bgColor: "bg-purple-500/20" },
  { id: "telco", name: "Phone & Internet", icon: Phone, color: "text-green-500", bgColor: "bg-green-500/20" },
  { id: "municipal", name: "Municipal", icon: Building, color: "text-orange-500", bgColor: "bg-orange-500/20" },
  { id: "insurance", name: "Insurance", icon: Shield, color: "text-red-500", bgColor: "bg-red-500/20" },
];

const popularBillers = [
  { id: "eskom", name: "Eskom", category: "electricity", icon: Zap },
  { id: "citypower", name: "City Power", category: "electricity", icon: Zap },
  { id: "dstv", name: "DStv", category: "tv", icon: Tv },
  { id: "telkom", name: "Telkom", category: "telco", icon: Phone },
  { id: "vodacom", name: "Vodacom", category: "telco", icon: Phone },
  { id: "sars", name: "SARS", category: "municipal", icon: Building },
];

const scheduledPayments = [
  { id: "SCH001", biller: "Eskom", amount: 2500, date: "2024-01-25", frequency: "monthly", account: "123456789" },
  { id: "SCH002", biller: "DStv", amount: 899, date: "2024-01-28", frequency: "monthly", account: "987654321" },
  { id: "SCH003", biller: "Vodacom", amount: 450, date: "2024-01-20", frequency: "monthly", account: "555123456" },
];

const paymentHistory = [
  { id: "PAY001", biller: "City Power", amount: 1850, date: "2024-01-10", status: "success", ref: "CPW-2024-78945" },
  { id: "PAY002", biller: "Telkom", amount: 650, date: "2024-01-08", status: "success", ref: "TLK-2024-45678" },
  { id: "PAY003", biller: "SARS", amount: 15000, date: "2024-01-05", status: "success", ref: "SARS-2024-12345" },
];

export default function BillsPage() {
  const [selectedTab, setSelectedTab] = useState<"pay" | "scheduled" | "history">("pay");
  const [showBillerSearch, setShowBillerSearch] = useState(false);
  const [selectedBiller, setSelectedBiller] = useState<typeof popularBillers[0] | null>(null);
  const [showPaymentFlow, setShowPaymentFlow] = useState(false);
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentStep, setPaymentStep] = useState<"details" | "verify" | "processing" | "success">("details");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBillers = popularBillers.filter(b =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartPayment = (biller: typeof popularBillers[0]) => {
    setSelectedBiller(biller);
    setShowBillerSearch(false);
    setShowPaymentFlow(true);
    setPaymentStep("details");
  };

  const handleVerify = () => {
    setPaymentStep("verify");
  };

  const handleProcessPayment = () => {
    setPaymentStep("processing");
    setTimeout(() => {
      setPaymentStep("success");
    }, 2500);
  };

  const resetPayment = () => {
    setSelectedBiller(null);
    setAccountNumber("");
    setAmount("");
    setShowPaymentFlow(false);
    setPaymentStep("details");
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Bill Payments" />

      <div className="py-3 px-3 space-y-3">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-secondary rounded-xl p-3">
            <p className="text-xs text-muted-foreground">This Month</p>
            <p className="text-xl font-bold">{formatCurrency(17500)}</p>
            <p className="text-[10px] text-muted-foreground">Total Paid</p>
          </div>
          <div className="bg-secondary rounded-xl p-3">
            <p className="text-xs text-muted-foreground">Scheduled</p>
            <p className="text-xl font-bold text-primary">{scheduledPayments.length}</p>
            <p className="text-[10px] text-muted-foreground">Upcoming Payments</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-secondary rounded-xl">
          {[
            { id: "pay", label: "Pay Bill" },
            { id: "scheduled", label: "Scheduled" },
            { id: "history", label: "History" },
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

        {/* Pay Bill Tab */}
        {selectedTab === "pay" && (
          <div className="space-y-3">
            {/* Categories */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Categories</h3>
              <div className="grid grid-cols-3 gap-2">
                {billerCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setShowBillerSearch(true)}
                      className={cn("rounded-xl p-3 flex flex-col items-center gap-1", category.bgColor)}
                    >
                      <Icon className={cn("w-5 h-5", category.color)} />
                      <span className="text-[10px] font-medium text-center">{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Popular Billers */}
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Popular Billers</h3>
              {popularBillers.map((biller) => {
                const category = billerCategories.find(c => c.id === biller.category);
                const Icon = biller.icon;
                return (
                  <button
                    key={biller.id}
                    onClick={() => handleStartPayment(biller)}
                    className="w-full bg-secondary rounded-xl p-3 flex items-center gap-3"
                  >
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", category?.bgColor)}>
                      <Icon className={cn("w-5 h-5", category?.color)} />
                    </div>
                    <span className="flex-1 text-left font-medium text-sm">{biller.name}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="h-11" onClick={() => setShowBillerSearch(true)}>
                <Search className="w-4 h-4 mr-2" />
                Search Billers
              </Button>
              <Button variant="outline" className="h-11">
                <Plus className="w-4 h-4 mr-2" />
                Add Beneficiary
              </Button>
            </div>
          </div>
        )}

        {/* Scheduled Tab */}
        {selectedTab === "scheduled" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm">Upcoming Payments</h3>
              <Button variant="outline" size="sm" className="h-8 text-xs">
                <Plus className="w-3 h-3 mr-1" />
                Schedule
              </Button>
            </div>
            {scheduledPayments.map((payment) => (
              <div key={payment.id} className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Repeat className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{payment.biller}</p>
                    <p className="text-xs text-muted-foreground">
                      Due: {payment.date} • {payment.frequency}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(payment.amount)}</p>
                    <p className="text-[10px] text-muted-foreground">Acc: ••{payment.account.slice(-4)}</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-2">
                  <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                    Pay Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* History Tab */}
        {selectedTab === "history" && (
          <div className="space-y-3">
            {paymentHistory.map((payment) => (
              <div key={payment.id} className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
                    <Check className="w-5 h-5 text-success" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{payment.biller}</p>
                    <p className="text-xs text-muted-foreground">{payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(payment.amount)}</p>
                    <p className="text-[10px] text-muted-foreground">{payment.ref}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Card */}
        <div className="bg-tertiary rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-muted-foreground" />
            <h4 className="text-xs font-medium">Payment Processing</h4>
          </div>
          <p className="text-[10px] text-muted-foreground">
            Payments typically reflect within 24-48 hours. For urgent payments, contact the biller directly.
          </p>
        </div>
      </div>

      {/* Biller Search Modal */}
      {showBillerSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Select Biller</h3>
                <Button variant="ghost" size="icon" onClick={() => {
                  setShowBillerSearch(false);
                  setSearchQuery("");
                }}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search billers..."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="p-3 space-y-2 max-h-[60vh] overflow-y-auto">
              {filteredBillers.map((biller) => {
                const category = billerCategories.find(c => c.id === biller.category);
                const Icon = biller.icon;
                return (
                  <button
                    key={biller.id}
                    onClick={() => handleStartPayment(biller)}
                    className="w-full bg-secondary rounded-xl p-3 flex items-center gap-3"
                  >
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", category?.bgColor)}>
                      <Icon className={cn("w-5 h-5", category?.color)} />
                    </div>
                    <span className="flex-1 text-left font-medium text-sm">{biller.name}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Payment Flow Modal */}
      {showPaymentFlow && selectedBiller && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-2xl w-full max-w-sm overflow-hidden">
            {paymentStep === "details" && (
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Pay {selectedBiller.name}</h3>
                  <Button variant="ghost" size="icon" onClick={resetPayment}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium">Account Number</label>
                    <Input
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      placeholder="Enter account number"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium">Amount (R)</label>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="h-11 text-lg font-bold"
                    />
                  </div>

                  <div className="bg-tertiary rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Payment will be debited from your Groway wallet</p>
                    <p className="text-sm font-medium mt-1">Balance: R 45,000</p>
                  </div>
                </div>

                <Button
                  className="w-full gradient-card h-11"
                  disabled={!accountNumber || !amount}
                  onClick={handleVerify}
                >
                  Continue
                </Button>
              </div>
            )}

            {paymentStep === "verify" && (
              <div className="p-4 space-y-4">
                <h3 className="font-semibold text-center">Confirm Payment</h3>

                <div className="bg-secondary rounded-xl p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Biller</span>
                    <span className="text-sm font-medium">{selectedBiller.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Account</span>
                    <span className="text-sm font-medium">{accountNumber}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3">
                    <span className="text-sm font-medium">Amount</span>
                    <span className="text-lg font-bold text-primary">{formatCurrency(parseFloat(amount))}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 h-11" onClick={() => setPaymentStep("details")}>
                    Back
                  </Button>
                  <Button className="flex-1 gradient-card h-11" onClick={handleProcessPayment}>
                    Confirm
                  </Button>
                </div>
              </div>
            )}

            {paymentStep === "processing" && (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
                <h3 className="font-semibold text-lg">Processing Payment</h3>
                <p className="text-sm text-muted-foreground mt-2">Please wait...</p>
              </div>
            )}

            {paymentStep === "success" && (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-success" />
                </div>
                <h3 className="font-semibold text-lg text-success">Payment Successful</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {formatCurrency(parseFloat(amount))} paid to {selectedBiller.name}
                </p>
                <p className="text-xs text-muted-foreground mt-4">
                  Ref: {selectedBiller.id.toUpperCase()}-{Date.now().toString().slice(-8)}
                </p>
                <Button className="w-full gradient-card h-11 mt-6" onClick={resetPayment}>
                  Done
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  );
}
