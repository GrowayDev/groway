"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Wallet,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Zap,
  Percent,
  Eye,
  EyeOff,
  X,
  Lock,
  Shield,
  ArrowRight,
  ArrowLeft,
  Building2
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function EWAPage() {
  const { toast } = useToast();
  const [showBalance, setShowBalance] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"per_use" | "unlimited">("per_use");
  
  // Withdrawal state
  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);
  const [withdrawStep, setWithdrawStep] = useState<'amount' | 'confirm' | 'pin' | 'processing' | 'success'>('amount');
  const [withdrawAmount, setWithdrawAmount] = useState(500);
  const [pin, setPin] = useState("");
  const [processingProgress, setProcessingProgress] = useState(0);
  
  // Mock data
  const monthlySalary = 25000;
  const daysWorked = 18;
  const daysInMonth = 28;
  const earnedThisMonth = Math.round((daysWorked / daysInMonth) * monthlySalary);
  const availableToWithdraw = Math.round(earnedThisMonth * 0.5);
  const alreadyWithdrawn = 2500;
  const remainingAvailable = availableToWithdraw - alreadyWithdrawn;

  const weeksWorked = [
    { week: "Week 1 (1-7 Feb)", days: 5, hours: 40, earned: 4167 },
    { week: "Week 2 (8-14 Feb)", days: 5, hours: 40, earned: 4167 },
    { week: "Week 3 (15-18 Feb)", days: 3, hours: 24, earned: 2500 },
  ];

  const withdrawalHistory = [
    { date: "12 Feb 2026", amount: 2500, fee: 75, reason: "Emergency expense" },
    { date: "5 Feb 2026", amount: 1000, fee: 30, reason: "Groceries" },
    { date: "28 Jan 2026", amount: 3000, fee: 90, reason: "Rent assistance" },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateFee = (amount: number) => {
    if (selectedPlan === "unlimited") return 0;
    return Math.round(amount * 0.03);
  };

  const handlePinInput = (value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setPin(value);
    }
  };

  const openWithdrawDialog = () => {
    setWithdrawStep('amount');
    setWithdrawAmount(500);
    setPin("");
    setProcessingProgress(0);
    setWithdrawDialogOpen(true);
  };

  const handleWithdrawBack = () => {
    if (withdrawStep === 'confirm') {
      setWithdrawStep('amount');
    } else if (withdrawStep === 'pin') {
      setWithdrawStep('confirm');
    }
  };

  const handleWithdrawContinue = () => {
    if (withdrawStep === 'amount') {
      if (withdrawAmount < 50) {
        toast({ title: "Minimum withdrawal is R50", variant: "destructive" });
        return;
      }
      if (withdrawAmount > remainingAvailable) {
        toast({ title: "Amount exceeds available balance", variant: "destructive" });
        return;
      }
      setWithdrawStep('confirm');
    } else if (withdrawStep === 'confirm') {
      setWithdrawStep('pin');
      setPin("");
    } else if (withdrawStep === 'pin') {
      if (pin.length < 4) {
        toast({ title: "Enter 4-digit PIN", variant: "destructive" });
        return;
      }
      setWithdrawStep('processing');
      setProcessingProgress(0);
      
      const interval = setInterval(() => {
        setProcessingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setWithdrawStep('success');
            return 100;
          }
          return prev + 8;
        });
      }, 150);
    }
  };

  const handleSuccessClose = () => {
    setWithdrawDialogOpen(false);
    toast({
      title: "Withdrawal Complete!",
      description: `${formatCurrency(withdrawAmount - calculateFee(withdrawAmount))} added to your wallet`,
    });
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Pay+ EWA" />

      <main className="p-4 pb-32 max-w-lg mx-auto">
        {/* Hero Card */}
        <Card className="mb-6 bg-gradient-to-br from-[#34ae7c] to-[#3db571] text-white overflow-hidden border-0 shadow-lg">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-5 h-5" />
                <span className="text-sm font-medium text-white/80">Pay+</span>
                <span className="text-xs px-2 py-0.5 bg-white/20 rounded-full">Earned Wage Access</span>
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <p className="text-sm text-white/80">Available to withdraw</p>
                <button 
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              <p className="text-4xl font-bold mb-2">
                {showBalance ? formatCurrency(remainingAvailable) : "R ••••••"}
              </p>
              
              <div className="bg-white/20 rounded-xl p-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-white/80">Earned this month</span>
                  <span className="font-semibold">{showBalance ? formatCurrency(earnedThisMonth) : "R •••••"}</span>
                </div>
                <Progress value={(daysWorked / daysInMonth) * 100} className="h-2 bg-white/30" />
                <div className="flex items-center justify-between text-xs mt-2 text-white/70">
                  <span>{daysWorked} days worked</span>
                  <span>{daysInMonth - daysWorked} days remaining</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Days Worked */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Days Worked This Month</CardTitle>
              <span className="text-xs text-muted-foreground">February 2026</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-3 bg-secondary rounded-xl">
                <p className="text-2xl font-bold text-[#34ae7c]">{daysWorked}</p>
                <p className="text-xs text-muted-foreground">Days Worked</p>
              </div>
              <div className="text-center p-3 bg-secondary rounded-xl">
                <p className="text-2xl font-bold">{daysInMonth - daysWorked}</p>
                <p className="text-xs text-muted-foreground">Days Left</p>
              </div>
              <div className="text-center p-3 bg-secondary rounded-xl">
                <p className="text-2xl font-bold">{daysInMonth}</p>
                <p className="text-xs text-muted-foreground">Total Days</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {weeksWorked.map((week, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{week.week}</p>
                    <p className="text-xs text-muted-foreground">{week.days} days • {week.hours} hours</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#34ae7c]">{formatCurrency(week.earned)}</p>
                    <p className="text-xs text-muted-foreground">earned</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* How It Works */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">How Pay+ Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3">
                <div className="w-10 h-10 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-5 h-5 text-[#34ae7c]" />
                </div>
                <p className="text-xs font-medium">Work Days</p>
                <p className="text-[10px] text-muted-foreground">Earn daily</p>
              </div>
              <div className="p-3">
                <div className="w-10 h-10 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-2">
                  <Wallet className="w-5 h-5 text-[#34ae7c]" />
                </div>
                <p className="text-xs font-medium">Withdraw</p>
                <p className="text-[10px] text-muted-foreground">Up to 50% earned</p>
              </div>
              <div className="p-3">
                <div className="w-10 h-10 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-5 h-5 text-[#34ae7c]" />
                </div>
                <p className="text-xs font-medium">Instant</p>
                <p className="text-[10px] text-muted-foreground">Cash in wallet</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing Plans */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Choose Your Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button
              onClick={() => setSelectedPlan("per_use")}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                selectedPlan === "per_use" ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Percent className="w-4 h-4 text-[#34ae7c]" />
                    <span className="font-semibold">Pay Per Use</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">3% per withdrawal</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPlan === "per_use" ? "border-[#34ae7c] bg-[#34ae7c]" : "border-gray-300"}`}>
                  {selectedPlan === "per_use" && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedPlan("unlimited")}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                selectedPlan === "unlimited" ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#34ae7c]" />
                    <span className="font-semibold">Unlimited</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#34ae7c] text-white">BEST VALUE</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">R99/month - Unlimited withdrawals</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPlan === "unlimited" ? "border-[#34ae7c] bg-[#34ae7c]" : "border-gray-300"}`}>
                  {selectedPlan === "unlimited" && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>
          </CardContent>
        </Card>

        {/* Employer */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Employer Integration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50 border border-green-200">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-sm">ACME Corp (Pty) Ltd</p>
                <p className="text-xs text-muted-foreground">Payroll synced • Last updated 2 hours ago</p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
            </div>
          </CardContent>
        </Card>

        {/* History */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Withdrawal History</CardTitle>
              <Link href="/consumer/ewa/history" className="text-xs text-[#34ae7c]">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {withdrawalHistory.slice(0, 3).map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-2">
                  <div className="w-10 h-10 rounded-full bg-[#34ae7c]/10 flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-[#34ae7c]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{formatCurrency(item.amount)}</p>
                    <p className="text-xs text-muted-foreground">{item.date} • {item.reason}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Fee: {formatCurrency(item.fee)}</p>
                    <CheckCircle className="w-4 h-4 text-green-600 inline" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="bg-blue-50 border-blue-200 mb-4">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-900">No credit check required</p>
                <p className="text-blue-700 text-xs">This is your money, not a loan. Amount is deducted from your next paycheck automatically.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Fixed Bottom Action - ABOVE Nav Bar */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t p-4 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Available</p>
            <p className="text-xl font-bold text-[#34ae7c]">{formatCurrency(remainingAvailable)}</p>
          </div>
          <Button 
            onClick={openWithdrawDialog}
            className="bg-gradient-to-r from-[#34ae7c] to-[#3db571] hover:opacity-90 px-8 h-14 text-lg font-semibold"
          >
            <Wallet className="w-5 h-5 mr-2" />
            WITHDRAW
          </Button>
        </div>
      </div>

      {/* Withdraw Dialog */}
      <Dialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {/* Step 1: Amount */}
          {withdrawStep === 'amount' && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-[#34ae7c]" />
                  Withdraw Earnings
                </DialogTitle>
                <DialogDescription>
                  Available: {formatCurrency(remainingAvailable)}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                {/* Amount Input */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Enter Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">R</span>
                    <Input
                      type="number"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(parseInt(e.target.value) || 0)}
                      className="h-14 text-2xl font-bold pl-10"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Preset Amounts */}
                <div className="grid grid-cols-4 gap-2">
                  {[100, 500, 1000, 2000].map((amt) => (
                    <Button
                      key={amt}
                      variant="outline"
                      size="sm"
                      onClick={() => setWithdrawAmount(amt)}
                      disabled={amt > remainingAvailable}
                      className={cn("h-10", withdrawAmount === amt && "border-[#34ae7c] bg-[#34ae7c]/10 text-[#34ae7c]")}
                    >
                      R{amt}
                    </Button>
                  ))}
                </div>

                {/* Reason */}
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Reason (optional)</label>
                  <Input placeholder="e.g., Emergency expense" className="h-10" />
                </div>

                {/* Summary */}
                <div className="bg-secondary rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-medium">{formatCurrency(withdrawAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Fee ({selectedPlan === "per_use" ? "3%" : "Unlimited"})</span>
                    <span>{formatCurrency(calculateFee(withdrawAmount))}</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t">
                    <span>You receive</span>
                    <span className="text-[#34ae7c]">{formatCurrency(withdrawAmount - calculateFee(withdrawAmount))}</span>
                  </div>
                </div>

                <Button onClick={handleWithdrawContinue} className="w-full bg-[#34ae7c] h-12">
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Step 2: Confirm */}
          {withdrawStep === 'confirm' && (
            <>
              <DialogHeader>
                <DialogTitle>Confirm Withdrawal</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-3">
                    <Wallet className="w-8 h-8 text-[#34ae7c]" />
                  </div>
                  <p className="text-3xl font-bold">{formatCurrency(withdrawAmount)}</p>
                  <p className="text-sm text-muted-foreground">You receive {formatCurrency(withdrawAmount - calculateFee(withdrawAmount))}</p>
                </div>

                <div className="bg-secondary rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount</span>
                    <span>{formatCurrency(withdrawAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Fee</span>
                    <span>{formatCurrency(calculateFee(withdrawAmount))}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold pt-2 border-t">
                    <span>You receive</span>
                    <span className="text-[#34ae7c]">{formatCurrency(withdrawAmount - calculateFee(withdrawAmount))}</span>
                  </div>
                </div>

                <div className="bg-secondary rounded-xl p-4">
                  <p className="text-sm text-muted-foreground mb-2">Deduction schedule</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">28 Feb 2026 (Next payday)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-800">Secure transaction verified by Groway</span>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleWithdrawBack} className="flex-1 h-12">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button onClick={handleWithdrawContinue} className="flex-1 bg-[#34ae7c] h-12">
                    Confirm
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </>
          )}

          {/* Step 3: PIN */}
          {withdrawStep === 'pin' && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#34ae7c]" />
                  Enter PIN to Authorize
                </DialogTitle>
                <DialogDescription>
                  Enter your 4-digit PIN to complete withdrawal
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="text-center">
                  <p className="text-2xl font-bold mb-4">{formatCurrency(withdrawAmount - calculateFee(withdrawAmount))}</p>
                  
                  {/* PIN Display */}
                  <div className="flex justify-center gap-3 mb-6">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "w-14 h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold transition-all",
                          pin.length > i 
                            ? "border-[#34ae7c] bg-[#34ae7c]/10" 
                            : "border-gray-200"
                        )}
                      >
                        {pin.length > i ? "•" : ""}
                      </div>
                    ))}
                  </div>

                  {/* Numeric Keypad */}
                  <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                      <button
                        key={num}
                        onClick={() => handlePinInput(pin + num.toString())}
                        className="h-14 rounded-xl bg-secondary hover:bg-tertiary font-semibold text-lg transition-colors"
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      onClick={() => setPin(pin.slice(0, -1))}
                      className="h-14 rounded-xl bg-secondary hover:bg-tertiary transition-colors"
                    >
                      <X className="w-5 h-5 mx-auto" />
                    </button>
                    <button
                      onClick={() => handlePinInput(pin + "0")}
                      className="h-14 rounded-xl bg-secondary hover:bg-tertiary font-semibold text-lg transition-colors"
                    >
                      0
                    </button>
                    <button className="h-14 rounded-xl bg-secondary transition-colors" />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleWithdrawBack} className="flex-1 h-12">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button 
                    onClick={handleWithdrawContinue} 
                    className="flex-1 bg-[#34ae7c] h-12"
                    disabled={pin.length < 4}
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Authorize
                  </Button>
                </div>
              </div>
            </>
          )}

          {/* Step 4: Processing */}
          {withdrawStep === 'processing' && (
            <div className="py-8 text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
                <svg className="w-24 h-24 -rotate-90 transform">
                  <circle
                    cx="48"
                    cy="48"
                    r="46"
                    stroke="#34ae7c"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={`${processingProgress * 2.89} 289`}
                    className="transition-all duration-200"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold">{processingProgress}%</span>
                </div>
              </div>
              <p className="font-medium">Processing withdrawal...</p>
              <p className="text-sm text-muted-foreground">Please wait</p>
            </div>
          )}

          {/* Step 5: Success */}
          {withdrawStep === 'success' && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center text-[#34ae7c]">Withdrawal Successful!</DialogTitle>
              </DialogHeader>
              <div className="py-4 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-[#34ae7c]">{formatCurrency(withdrawAmount - calculateFee(withdrawAmount))}</p>
                <p className="text-muted-foreground">credited to your Groway Wallet</p>

                <div className="bg-secondary rounded-xl p-4 text-left mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount</span>
                    <span>{formatCurrency(withdrawAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Fee</span>
                    <span>{formatCurrency(calculateFee(withdrawAmount))}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t">
                    <span className="text-muted-foreground">Deduction date</span>
                    <span className="font-medium">28 Feb 2026</span>
                  </div>
                </div>
              </div>
              <Button onClick={handleSuccessClose} className="w-full bg-[#34ae7c] h-12">
                <CheckCircle className="w-4 h-4 mr-2" />
                Done
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
