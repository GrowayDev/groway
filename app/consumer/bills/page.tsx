"use client";

import { useState } from "react";
import { Search, Zap, Droplets, Tv, Wifi, Phone, Landmark, Play, Cloud, ChevronRight, Check } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { billers, formatCurrency } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  Zap,
  Droplets,
  Tv,
  Phone,
  Wifi,
  Landmark,
  Play,
  Cloud,
};

type Step = "select" | "details" | "success";

export default function BillsPage() {
  const [step, setStep] = useState<Step>("select");
  const [selectedBiller, setSelectedBiller] = useState<(typeof billers)[0] | null>(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBillers = billers.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [...new Set(billers.map((b) => b.category))];

  const handleSelectBiller = (biller: (typeof billers)[0]) => {
    setSelectedBiller(biller);
    setStep("details");
  };

  const handlePay = () => {
    setStep("success");
  };

  const handleBack = () => {
    if (step === "details") {
      setStep("select");
      setSelectedBiller(null);
      setAccountNumber("");
      setAmount("");
    } else if (step === "success") {
      setStep("select");
      setSelectedBiller(null);
      setAccountNumber("");
      setAmount("");
    }
  };

  if (step === "success") {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title="Payment Complete" />
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-20 h-20 rounded-full gradient-card flex items-center justify-center mb-6 pulse-glow">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground text-center mb-6">
            {formatCurrency(parseFloat(amount || "0"))} paid to {selectedBiller?.name}
          </p>

          <div className="w-full max-w-sm bg-secondary rounded-2xl p-6 space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Biller</span>
              <span className="font-medium">{selectedBiller?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Account</span>
              <span>{accountNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span>BIL20240115123</span>
            </div>
            <div className="border-t border-border pt-4">
              <div className="flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold text-primary">
                  {formatCurrency(parseFloat(amount || "0"))}
                </span>
              </div>
            </div>
          </div>

          <Button variant="outline" className="w-full max-w-sm mt-6" onClick={handleBack}>
            Done
          </Button>
        </div>
      </PageLayout>
    );
  }

  if (step === "details" && selectedBiller) {
    const Icon = iconMap[selectedBiller.icon] || Zap;

    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title={selectedBiller.name} />
        <div className="py-6 px-4 space-y-6">
          {/* Biller Header */}
          <div className="flex items-center gap-4 bg-secondary rounded-2xl p-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${selectedBiller.color}20` }}
            >
              <Icon className="w-7 h-7" style={{ color: selectedBiller.color }} />
            </div>
            <div>
              <h2 className="font-semibold text-lg">{selectedBiller.name}</h2>
              <p className="text-muted-foreground text-sm">{selectedBiller.category}</p>
            </div>
          </div>

          {/* Account Input */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">
              Account / Meter Number
            </label>
            <Input
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Enter your account number"
              className="h-14 bg-secondary border-0 text-lg"
            />
          </div>

          {/* Amount Input */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">
                R
              </span>
              <Input
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                placeholder="0.00"
                className="h-14 bg-secondary border-0 text-lg pl-10"
              />
            </div>
          </div>

          {/* Quick Amounts */}
          <div className="flex gap-2 flex-wrap">
            {[100, 200, 500, 1000].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className="px-4 py-2 rounded-full bg-secondary text-sm font-medium hover:bg-tertiary transition-colors"
              >
                R{quickAmount}
              </button>
            ))}
          </div>

          {/* Fee Info */}
          <div className="bg-tertiary rounded-xl p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Transaction fee</span>
              <span className="text-success">FREE</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-muted-foreground">Processing time</span>
              <span>Instant</span>
            </div>
          </div>

          <Button
            className="w-full gradient-card h-14 text-lg"
            disabled={!accountNumber || !amount || parseFloat(amount) <= 0}
            onClick={handlePay}
          >
            Pay {amount ? formatCurrency(parseFloat(amount)) : ""}
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Pay Bills" />

      <div className="py-4 px-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search billers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-secondary border-0"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-4 py-2 rounded-full bg-primary text-white text-sm font-medium whitespace-nowrap">
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full bg-secondary text-sm whitespace-nowrap"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Billers Grid */}
        <div className="grid grid-cols-3 gap-3">
          {filteredBillers.map((biller) => {
            const Icon = iconMap[biller.icon] || Zap;
            return (
              <button
                key={biller.id}
                onClick={() => handleSelectBiller(biller)}
                className="bg-secondary rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-tertiary transition-colors"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${biller.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: biller.color }} />
                </div>
                <span className="text-xs text-center font-medium">{biller.name}</span>
              </button>
            );
          })}
        </div>

        {/* Recent/Favorites Section */}
        <div className="space-y-3">
          <h3 className="font-semibold">Recent Payments</h3>
          <div className="space-y-2">
            {billers.slice(0, 3).map((biller) => {
              const Icon = iconMap[biller.icon] || Zap;
              return (
                <button
                  key={`recent-${biller.id}`}
                  onClick={() => handleSelectBiller(biller)}
                  className="w-full flex items-center gap-4 p-4 bg-secondary rounded-xl hover:bg-tertiary transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${biller.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: biller.color }} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium">{biller.name}</p>
                    <p className="text-xs text-muted-foreground">Last paid: R500</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
