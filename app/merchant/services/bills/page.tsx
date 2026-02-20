"use client";

import { useState } from "react";
import {
  Search, ArrowRight, Zap, Droplets, Car, FileText, Check, ChevronRight,
  AlertCircle, Clock, Shield, CreditCard, Smartphone, Building2
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const formatCurrency = (amount: number) => `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type BillType = "electricity" | "water" | "traffic_cpa" | "traffic_aarto" | "municipal" | "tv_license";
type Step = "select" | "details" | "payment" | "success";

interface Bill {
  id: string;
  type: BillType;
  accountNumber: string;
  amount: number;
  dueDate: string;
  status: "due" | "overdue" | "paid";
  description: string;
}

const billCategories = [
  { id: "electricity", name: "Electricity", icon: Zap, color: "text-yellow-500", bgColor: "bg-yellow-500/20", description: "Prepaid & Postpaid" },
  { id: "water", name: "Water", icon: Droplets, color: "text-blue-500", bgColor: "bg-blue-500/20", description: "Municipal water" },
  { id: "traffic_cpa", name: "Traffic Fines (CPA)", icon: Car, color: "text-red-500", bgColor: "bg-red-500/20", description: "Criminal Procedures Act" },
  { id: "traffic_aarto", name: "Traffic Fines (AARTO)", icon: FileText, color: "text-orange-500", bgColor: "bg-orange-500/20", description: "Road Traffic Offences" },
  { id: "municipal", name: "Municipal Bills", icon: Building2, color: "text-purple-500", bgColor: "bg-purple-500/20", description: "Rates & Taxes" },
  { id: "tv_license", name: "TV License", icon: FileText, color: "text-green-500", bgColor: "bg-green-500/20", description: "SABC TV License" },
];

// Mock saved bills
const savedBills: Bill[] = [
  { id: "1", type: "electricity", accountNumber: "ESKOM-123456", amount: 850.00, dueDate: "2024-02-25", status: "due", description: "City Power - Postpaid" },
  { id: "2", type: "water", accountNumber: "JHB-WATER-789", amount: 425.50, dueDate: "2024-02-28", status: "due", description: "Johannesburg Water" },
  { id: "3", type: "traffic_cpa", accountNumber: "CPA-2024-001234", amount: 500.00, dueDate: "2024-02-20", status: "overdue", description: "Speeding - 70km/h in 60 zone" },
];

export default function BillPaymentsPage() {
  const [step, setStep] = useState<Step>("select");
  const [selectedCategory, setSelectedCategory] = useState<typeof billCategories[0] | null>(null);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [meterNumber, setMeterNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "card" | "cash">("wallet");
  const [billType, setBillType] = useState<"prepaid" | "postpaid">("prepaid");
  const [fineSearchQuery, setFineSearchQuery] = useState("");

  // Traffic fine lookup simulation
  const [foundFines, setFoundFines] = useState<Bill[]>([]);

  const searchTrafficFine = () => {
    // Simulate finding fines
    if (fineSearchQuery.length >= 6) {
      setFoundFines([
        { id: "f1", type: "traffic_aarto", accountNumber: `AARTO-${fineSearchQuery}`, amount: 750.00, dueDate: "2024-03-15", status: "due", description: "Failure to stop at red traffic signal" },
        { id: "f2", type: "traffic_cpa", accountNumber: `CPA-${fineSearchQuery}`, amount: 300.00, dueDate: "2024-03-01", status: "due", description: "Parking in a no-parking zone" },
      ]);
    }
  };

  // Select Bill Type Step
  if (step === "select") {
    return (
      <PageLayout mode="merchant">
        <Header title="Bill Payments" />
        <div className="py-4 px-4 space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold">Pay Bills</h2>
            <p className="text-sm text-muted-foreground">Electricity, water, traffic fines & more</p>
          </div>

          {/* Saved Bills */}
          {savedBills.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Due Soon</h3>
              {savedBills.map((bill) => {
                const category = billCategories.find(c => c.id === bill.type);
                const Icon = category?.icon || FileText;
                return (
                  <button
                    key={bill.id}
                    onClick={() => { setSelectedBill(bill); setSelectedCategory(category || null); setAmount(bill.amount.toString()); setStep("payment"); }}
                    className="w-full p-4 rounded-xl bg-secondary flex items-center gap-4 transition-all hover:bg-tertiary"
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", category?.bgColor)}>
                      <Icon className={cn("w-6 h-6", category?.color)} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium">{bill.description}</p>
                      <p className="text-xs text-muted-foreground">Due: {bill.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <p className={cn("font-bold", bill.status === "overdue" ? "text-red-500" : "text-primary")}>
                        {formatCurrency(bill.amount)}
                      </p>
                      {bill.status === "overdue" && (
                        <span className="text-xs text-red-500">Overdue</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* All Categories */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">All Categories</h3>
            <div className="grid grid-cols-2 gap-3">
              {billCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => { setSelectedCategory(category); setStep("details"); }}
                    className="p-4 rounded-xl bg-secondary flex flex-col items-center gap-2 transition-all hover:bg-tertiary active:scale-95"
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", category.bgColor)}>
                      <Icon className={cn("w-6 h-6", category.color)} />
                    </div>
                    <p className="font-medium text-sm">{category.name}</p>
                    <p className="text-xs text-muted-foreground">{category.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Details Step
  if (step === "details" && selectedCategory) {
    const Icon = selectedCategory.icon;

    // Electricity flow
    if (selectedCategory.id === "electricity") {
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setStep("select")} title={selectedCategory.name} />
          <div className="py-4 px-4 space-y-4">
            <div className="flex items-center justify-center gap-4 mb-6">
              <button
                onClick={() => setBillType("prepaid")}
                className={cn(
                  "flex-1 p-4 rounded-xl border-2 transition-all",
                  billType === "prepaid" ? "border-primary bg-primary/10" : "border-border bg-secondary"
                )}
              >
                <Zap className={cn("w-6 h-6 mx-auto mb-2", billType === "prepaid" ? "text-primary" : "text-muted-foreground")} />
                <p className="font-medium text-sm">Prepaid</p>
                <p className="text-xs text-muted-foreground">Buy tokens</p>
              </button>
              <button
                onClick={() => setBillType("postpaid")}
                className={cn(
                  "flex-1 p-4 rounded-xl border-2 transition-all",
                  billType === "postpaid" ? "border-primary bg-primary/10" : "border-border bg-secondary"
                )}
              >
                <FileText className={cn("w-6 h-6 mx-auto mb-2", billType === "postpaid" ? "text-primary" : "text-muted-foreground")} />
                <p className="font-medium text-sm">Postpaid</p>
                <p className="text-xs text-muted-foreground">Pay bill</p>
              </button>
            </div>

            {billType === "prepaid" ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Meter Number</label>
                  <Input
                    value={meterNumber}
                    onChange={(e) => setMeterNumber(e.target.value.replace(/\D/g, "").slice(0, 20))}
                    placeholder="20-digit meter number"
                    className="h-12 bg-secondary border-0 font-mono"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R</span>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="pl-10 h-12 bg-secondary border-0"
                    />
                  </div>
                  <div className="flex gap-2 mt-2">
                    {[50, 100, 200, 500].map((val) => (
                      <button key={val} onClick={() => setAmount(val.toString())} className="px-3 py-1.5 rounded-full text-xs bg-tertiary">
                        R{val}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Account Number</label>
                  <Input
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Account number"
                    className="h-12 bg-secondary border-0"
                  />
                </div>
                <div className="bg-tertiary rounded-xl p-4 text-sm text-muted-foreground">
                  <p>Your account balance will be retrieved automatically.</p>
                </div>
              </div>
            )}

            <Button
              className="w-full h-14 gradient-card"
              disabled={billType === "prepaid" ? !meterNumber || !amount : !accountNumber}
              onClick={() => setStep("payment")}
            >
              Continue
            </Button>
          </div>
        </PageLayout>
      );
    }

    // Traffic fines flow
    if (selectedCategory.id === "traffic_cpa" || selectedCategory.id === "traffic_aarto") {
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setStep("select")} title={selectedCategory.name} />
          <div className="py-4 px-4 space-y-4">
            <div className="bg-tertiary rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">
                  {selectedCategory.id === "traffic_cpa" ? "CPA Fines" : "AARTO Fines"}
                </p>
                {selectedCategory.id === "traffic_cpa" 
                  ? "Fines issued under the Criminal Procedures Act. These can result in a criminal record if unpaid."
                  : "Fines issued under the AARTO system. Points are allocated to your driving license."
                }
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">ID Number or Notice Number</label>
              <Input
                value={fineSearchQuery}
                onChange={(e) => setFineSearchQuery(e.target.value)}
                placeholder="Enter ID or notice number"
                className="h-12 bg-secondary border-0"
              />
            </div>

            <Button onClick={searchTrafficFine} className="w-full h-12" variant="outline">
              <Search className="w-4 h-4 mr-2" /> Search for Fines
            </Button>

            {foundFines.length > 0 && (
              <div className="space-y-2 mt-4">
                <h3 className="font-semibold text-sm">Found Fines</h3>
                {foundFines.map((fine) => (
                  <button
                    key={fine.id}
                    onClick={() => { setSelectedBill(fine); setAmount(fine.amount.toString()); setStep("payment"); }}
                    className="w-full p-4 rounded-xl bg-secondary flex items-center gap-4 transition-all hover:bg-tertiary"
                  >
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                      <Car className="w-6 h-6 text-red-500" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium">{fine.description}</p>
                      <p className="text-xs text-muted-foreground">{fine.accountNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{formatCurrency(fine.amount)}</p>
                      <p className="text-xs text-muted-foreground">Due: {fine.dueDate}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </PageLayout>
      );
    }

    // Default bill details flow
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("select")} title={selectedCategory.name} />
        <div className="py-4 px-4 space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Account Number</label>
            <Input
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder={`Enter your ${selectedCategory.name.toLowerCase()} account number`}
              className="h-12 bg-secondary border-0"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R</span>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="pl-10 h-12 bg-secondary border-0"
              />
            </div>
          </div>
          <Button
            className="w-full h-14 gradient-card"
            disabled={!accountNumber || !amount}
            onClick={() => setStep("payment")}
          >
            Continue
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Payment Step
  if (step === "payment") {
    const paymentAmount = parseFloat(amount) || selectedBill?.amount || 0;
    
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("details")} title="Confirm Payment" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-secondary rounded-2xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bill Type</span>
              <span className="font-medium">{selectedCategory?.name || selectedBill?.description}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Account</span>
              <span className="font-mono text-sm">{accountNumber || selectedBill?.accountNumber || meterNumber}</span>
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex justify-between text-lg font-bold">
                <span>Amount</span>
                <span className="text-primary">{formatCurrency(paymentAmount)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Payment Method</h3>
            {[
              { id: "wallet", icon: Smartphone, label: "Groway Wallet", balance: "R 15,250.00" },
              { id: "card", icon: CreditCard, label: "Card Payment", balance: "" },
              { id: "cash", icon: Building2, label: "Cash", balance: "" },
            ].map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id as any)}
                  className={cn(
                    "w-full p-4 rounded-xl flex items-center gap-4 transition-all",
                    paymentMethod === method.id ? "bg-primary/20 ring-2 ring-primary" : "bg-secondary"
                  )}
                >
                  <Icon className={cn("w-6 h-6", paymentMethod === method.id ? "text-primary" : "text-muted-foreground")} />
                  <div className="flex-1 text-left">
                    <p className="font-medium">{method.label}</p>
                    {method.balance && <p className="text-xs text-muted-foreground">{method.balance}</p>}
                  </div>
                  {paymentMethod === method.id && <Check className="w-5 h-5 text-primary" />}
                </button>
              );
            })}
          </div>

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            onClick={() => setStep("success")}
          >
            Pay {formatCurrency(paymentAmount)}
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Success Step
  if (step === "success") {
    const paymentAmount = parseFloat(amount) || selectedBill?.amount || 0;
    
    return (
      <PageLayout mode="merchant">
        <Header title="Payment Complete" />
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="w-20 h-20 rounded-full gradient-card flex items-center justify-center mb-6 pulse-glow">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground text-center mb-6">
            {formatCurrency(paymentAmount)} paid for {selectedCategory?.name || selectedBill?.description}
          </p>

          <div className="w-full max-w-sm bg-secondary rounded-2xl p-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span className="font-mono">PAY{Date.now().toString().slice(-8)}</span>
            </div>
            {billType === "prepaid" && selectedCategory?.id === "electricity" && (
              <div className="bg-tertiary rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Token</p>
                <p className="font-mono font-bold text-lg">{Math.random().toString(36).substring(2, 8).toUpperCase()}-{Math.random().toString(36).substring(2, 8).toUpperCase()}-{Math.random().toString(36).substring(2, 8).toUpperCase()}-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
              </div>
            )}
          </div>

          <Button
            className="w-full max-w-sm mt-6 h-14 gradient-card"
            onClick={() => { setStep("select"); setAccountNumber(""); setMeterNumber(""); setAmount(""); setSelectedBill(null); setSelectedCategory(null); }}
          >
            Pay Another Bill
          </Button>
        </div>
      </PageLayout>
    );
  }

  return null;
}
