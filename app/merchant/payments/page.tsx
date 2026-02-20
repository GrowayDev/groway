"use client";

import { useState } from "react";
import {
  CreditCard, Smartphone, QrCode, Plus, Check,
  ChevronRight, Wallet, Clock, X, Zap, Building
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const linkedAccounts = [
  { id: "acc_1", bank: "FNB", type: "Business Cheque", number: "****4567", primary: true },
  { id: "acc_2", bank: "Capitec", type: "Savings", number: "****8901", primary: false },
];

const paymentMethods = [
  { id: "card", label: "Card Payments", enabled: true, fee: "2.5%" },
  { id: "qr", label: "QR Payments", enabled: true, fee: "1.5%" },
  { id: "wallet", label: "Groway Wallet", enabled: true, fee: "1.0%" },
  { id: "eft", label: "EFT/Bank Transfer", enabled: true, fee: "R2.50" },
];

export default function PaymentsPage() {
  const [methods, setMethods] = useState(paymentMethods);
  const [showAddAccount, setShowAddAccount] = useState(false);

  const toggleMethod = (id: string) => {
    setMethods(prev => prev.map(m => 
      m.id === id ? { ...m, enabled: !m.enabled } : m
    ));
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Payment Methods" />

      <div className="py-4 px-4 space-y-4">
        {/* Settlement Account */}
        <div className="bg-secondary rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Settlement Account</h3>
            <span className="px-2 py-1 rounded-full bg-success/20 text-success text-xs">Active</span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            Funds are settled to your primary bank account within 24 hours.
          </p>
          <div className="flex items-center gap-3 p-3 bg-tertiary rounded-lg">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">
              FNB
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">Business Cheque</p>
              <p className="text-xs text-muted-foreground">****4567</p>
            </div>
            <Check className="w-5 h-5 text-success" />
          </div>
        </div>

        {/* Linked Bank Accounts */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Linked Bank Accounts</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowAddAccount(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
          <div className="space-y-2">
            {linkedAccounts.map((account) => (
              <div key={account.id} className="bg-secondary rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">
                  {account.bank.slice(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{account.bank}</p>
                  <p className="text-xs text-muted-foreground">{account.type} • {account.number}</p>
                </div>
                {account.primary && (
                  <span className="px-2 py-1 rounded-full bg-primary/20 text-primary text-xs">Primary</span>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-2">
          <h3 className="font-semibold">Accepted Payment Methods</h3>
          <div className="bg-secondary rounded-xl divide-y divide-border">
            {methods.map((method) => (
              <div key={method.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  {method.id === "card" && <CreditCard className="w-5 h-5 text-primary" />}
                  {method.id === "qr" && <QrCode className="w-5 h-5 text-primary" />}
                  {method.id === "wallet" && <Wallet className="w-5 h-5 text-primary" />}
                  {method.id === "eft" && <Building className="w-5 h-5 text-primary" />}
                  <div>
                    <p className="font-medium text-sm">{method.label}</p>
                    <p className="text-xs text-muted-foreground">Fee: {method.fee}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleMethod(method.id)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    method.enabled ? "bg-primary" : "bg-tertiary"
                  )}
                >
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform",
                      method.enabled ? "translate-x-6" : "translate-x-0.5"
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Settlement Schedule */}
        <div className="bg-secondary rounded-xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Settlement Schedule
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Card Payments</span>
              <span>T+1 Business Day</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">QR Payments</span>
              <span>Instant</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">EFT Settlement</span>
              <span>Same Day (before 2pm)</span>
            </div>
          </div>
        </div>

        {/* Instant Settlement */}
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-semibold text-sm">Instant Settlement Available</p>
              <p className="text-xs text-muted-foreground mt-1">
                Get your funds instantly for a 1% fee. Enable instant settlement for faster access to your money.
              </p>
              <Button size="sm" className="mt-3 gradient-card">
                Enable Instant Settlement
              </Button>
            </div>
          </div>
        </div>

        {/* Fee Schedule */}
        <div className="bg-tertiary rounded-xl p-4">
          <h3 className="font-semibold mb-3">Fee Schedule</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Card Transactions</span>
              <span>2.5% - 3.5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">QR Payments</span>
              <span>1.5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Wallet Transactions</span>
              <span>1.0%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">EFT Withdrawals</span>
              <span>R2.50</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Account Modal */}
      {showAddAccount && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add Bank Account</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowAddAccount(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Select your bank to link your account securely.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {["FNB", "Absa", "Standard Bank", "Nedbank", "Capitec", "Discovery"].map((bank) => (
                  <button
                    key={bank}
                    className="p-3 bg-secondary rounded-lg text-sm font-medium hover:bg-tertiary transition-colors active:scale-95"
                  >
                    {bank}
                  </button>
                ))}
              </div>
              <Button className="w-full gradient-card h-12">
                Continue with Bank Selection
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
