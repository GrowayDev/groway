"use client";

import { useState } from "react";
import { Check, ChevronRight, Gift, Search, Sparkles, Lock, ArrowRight, X, ArrowLeft, Shield } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type Step = "select" | "amount" | "confirm" | "pin" | "success";

// Real brand logos - using public CDN URLs and brand colors
const merchants = [
  // Grocery
  { id: "woolworths", name: "Woolworths", category: "Grocery", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/woolworths.co.za", color: "#000000", fallback: "W" },
  { id: "picknpay", name: "Pick n Pay", category: "Grocery", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/picknpay.co.za", color: "#E31D3C", fallback: "PnP" },
  { id: "checkers", name: "Checkers", category: "Grocery", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/checkers.co.za", color: "#F7931E", fallback: "CHK" },
  { id: "shoprite", name: "Shoprite", category: "Grocery", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/shoprite.co.za", color: "#0066B3", fallback: "SHP" },
  
  // Online Shopping
  { id: "takealot", name: "Takealot", category: "Online Shopping", minAmount: 100, maxAmount: 10000, logo: "https://logo.clearbit.com/takealot.com", color: "#00B04F", fallback: "TKT" },
  
  // Pharmacy & Health
  { id: "clicks", name: "Clicks", category: "Pharmacy", minAmount: 50, maxAmount: 2000, logo: "https://logo.clearbit.com/clicks.co.za", color: "#E31D3C", fallback: "CLK" },
  { id: "dischem", name: "Dis-Chem", category: "Pharmacy", minAmount: 50, maxAmount: 2000, logo: "https://logo.clearbit.com/dischem.co.za", color: "#00A651", fallback: "DCM" },
  { id: "mediclinic", name: "Mediclinic", category: "Health", minAmount: 100, maxAmount: 5000, logo: "https://logo.clearbit.com/mediclinic.com", color: "#0066B3", fallback: "MED" },
  
  // Food & Dining
  { id: "nandos", name: "Nando's", category: "Food", minAmount: 25, maxAmount: 500, logo: "https://logo.clearbit.com/nandos.co.za", color: "#E31D3C", fallback: "NAN" },
  { id: "kfc", name: "KFC", category: "Food", minAmount: 25, maxAmount: 500, logo: "https://logo.clearbit.com/kfc.co.za", color: "#E31D3C", fallback: "KFC" },
  { id: "steers", name: "Steers", category: "Food", minAmount: 25, maxAmount: 500, logo: "https://logo.clearbit.com/steers.co.za", color: "#E31D3C", fallback: "STR" },
  { id: "spur", name: "Spur", category: "Food", minAmount: 50, maxAmount: 1000, logo: "https://logo.clearbit.com/spur.co.za", color: "#E31D3C", fallback: "SPR" },
  { id: "mcdonalds", name: "McDonald's", category: "Food", minAmount: 25, maxAmount: 500, logo: "https://logo.clearbit.com/mcdonalds.co.za", color: "#FFC72C", fallback: "MCD" },
  { id: "debonairs", name: "Debonairs", category: "Food", minAmount: 50, maxAmount: 500, logo: "https://logo.clearbit.com/debonairspizza.co.za", color: "#E31D3C", fallback: "DEB" },
  
  // Transport
  { id: "uber", name: "Uber", category: "Transport", minAmount: 50, maxAmount: 2000, logo: "https://logo.clearbit.com/uber.com", color: "#000000", fallback: "UBR" },
  { id: "bolt", name: "Bolt", category: "Transport", minAmount: 50, maxAmount: 2000, logo: "https://logo.clearbit.com/bolt.eu", color: "#25D366", fallback: "BLT" },
  
  // Streaming
  { id: "netflix", name: "Netflix", category: "Streaming", minAmount: 99, maxAmount: 449, logo: "https://logo.clearbit.com/netflix.com", color: "#E50914", fallback: "NTF" },
  { id: "showmax", name: "Showmax", category: "Streaming", minAmount: 99, maxAmount: 449, logo: "https://logo.clearbit.com/showmax.com", color: "#8B5CF6", fallback: "SHW" },
  { id: "dstv", name: "DStv", category: "Streaming", minAmount: 99, maxAmount: 999, logo: "https://logo.clearbit.com/dstv.com", color: "#004C8C", fallback: "DST" },
  { id: "spotify", name: "Spotify", category: "Streaming", minAmount: 59, maxAmount: 199, logo: "https://logo.clearbit.com/spotify.com", color: "#1DB954", fallback: "SPT" },
  
  // Gaming
  { id: "steam", name: "Steam", category: "Gaming", minAmount: 50, maxAmount: 2000, logo: "https://logo.clearbit.com/steampowered.com", color: "#1B2838", fallback: "STM" },
  { id: "playstation", name: "PlayStation", category: "Gaming", minAmount: 100, maxAmount: 2000, logo: "https://logo.clearbit.com/playstation.com", color: "#003791", fallback: "PSN" },
  { id: "xbox", name: "Xbox", category: "Gaming", minAmount: 100, maxAmount: 2000, logo: "https://logo.clearbit.com/xbox.com", color: "#107C10", fallback: "XBX" },
  
  // Betting
  { id: "hollywoodbets", name: "Hollywoodbets", category: "Betting", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/hollywoodbets.net", color: "#6B2D5B", fallback: "HB" },
  { id: "betway", name: "Betway", category: "Betting", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/betway.co.za", color: "#000000", fallback: "BTW" },
  { id: "supabets", name: "Supabets", category: "Betting", minAmount: 50, maxAmount: 5000, logo: "https://logo.clearbit.com/supabets.co.za", color: "#E31D3C", fallback: "SUP" },
  
  // Vouchers
  { id: "1voucher", name: "1Voucher", category: "Multi-use", minAmount: 25, maxAmount: 5000, logo: "https://logo.clearbit.com/1voucher.co.za", color: "#34ae7c", fallback: "1VC" },
  { id: "easyvoucher", name: "Easy Voucher", category: "Multi-use", minAmount: 25, maxAmount: 5000, logo: "https://logo.clearbit.com/easyvoucher.co.za", color: "#F7931E", fallback: "EV" },
  { id: "ott", name: "OTT", category: "Vouchers", minAmount: 25, maxAmount: 500, logo: "https://logo.clearbit.com/ott.co.za", color: "#00A0E3", fallback: "OTT" },
  
  // Gifts & Flowers
  { id: "netflorist", name: "Netflorist", category: "Gifts", minAmount: 100, maxAmount: 3000, logo: "https://logo.clearbit.com/netflorist.co.za", color: "#E91E63", fallback: "NFL" },
  
  // Fashion
  { id: "zara", name: "Zara", category: "Fashion", minAmount: 100, maxAmount: 5000, logo: "https://logo.clearbit.com/zara.com", color: "#000000", fallback: "ZAR" },
  { id: "hm", name: "H&M", category: "Fashion", minAmount: 100, maxAmount: 5000, logo: "https://logo.clearbit.com/hm.com", color: "#E50010", fallback: "H&M" },
  { id: "mrprice", name: "Mr Price", category: "Fashion", minAmount: 50, maxAmount: 2000, logo: "https://logo.clearbit.com/mrprice.co.za", color: "#E31D3C", fallback: "MRP" },
];

export default function VouchersPage() {
  const { toast } = useToast();
  const [selectedMerchant, setSelectedMerchant] = useState<typeof merchants[0] | null>(null);
  const [amount, setAmount] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAmountScreen, setShowAmountScreen] = useState(false);
  
  // Purchase flow
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStep, setDialogStep] = useState<'confirm' | 'pin' | 'processing' | 'success'>('confirm');
  const [pin, setPin] = useState("");
  const [processingProgress, setProcessingProgress] = useState(0);

  const filteredMerchants = merchants.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [...new Set(merchants.map((m) => m.category))];

  const handleSelectMerchant = (merchant: typeof merchants[0]) => {
    setSelectedMerchant(merchant);
    setAmount("");
    setShowAmountScreen(true);
  };

  const handlePinInput = (value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setPin(value);
    }
  };

  const handleContinue = () => {
    if (!amount || parseInt(amount) < (selectedMerchant?.minAmount || 0)) {
      toast({ title: `Minimum amount is R${selectedMerchant?.minAmount}`, variant: "destructive" });
      return;
    }
    setDialogStep('confirm');
    setPin("");
    setDialogOpen(true);
  };

  const handleConfirm = () => {
    setDialogStep('pin');
    setPin("");
  };

  const handlePinSubmit = () => {
    if (pin.length < 4) {
      toast({ title: "Enter 4-digit PIN", variant: "destructive" });
      return;
    }
    setDialogStep('processing');
    setProcessingProgress(0);
    
    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDialogStep('success');
          return 100;
        }
        return prev + 8;
      });
    }, 150);
  };

  const handleSuccessClose = () => {
    setDialogOpen(false);
    setShowAmountScreen(false);
    setAmount("");
    setSelectedMerchant(null);
    toast({
      title: "Voucher Purchased!",
      description: `${selectedMerchant?.name} voucher of R${amount} created`,
    });
  };

  const handleBack = () => {
    setShowAmountScreen(false);
    setSelectedMerchant(null);
    setAmount("");
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(val);
  };

  const presetAmounts = selectedMerchant
    ? [100, 200, 500, 1000, 2000].filter(
        (a) => a >= selectedMerchant.minAmount && a <= selectedMerchant.maxAmount
      )
    : [];

  // Amount Screen
  if (showAmountScreen && selectedMerchant) {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title={selectedMerchant.name} />
        <div className="py-6 px-4 space-y-6 max-w-lg mx-auto pb-24">
          {/* Merchant Info with Logo */}
          <div className="flex items-center gap-4 bg-secondary rounded-2xl p-4 border">
            <div className="w-16 h-16 rounded-xl overflow-hidden flex items-center justify-center bg-white shadow-sm">
              <img 
                src={selectedMerchant.logo} 
                alt={selectedMerchant.name}
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-sm hidden"
                style={{ backgroundColor: selectedMerchant.color }}
              >
                {selectedMerchant.fallback}
              </div>
            </div>
            <div>
              <p className="font-semibold text-lg">{selectedMerchant.name}</p>
              <p className="text-sm text-muted-foreground">{selectedMerchant.category}</p>
            </div>
          </div>

          {/* Preset Amounts */}
          <div>
            <h3 className="font-semibold mb-3">Select Amount</h3>
            <div className="grid grid-cols-3 gap-3">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset.toString())}
                  className={cn(
                    "py-4 rounded-xl font-semibold text-lg transition-all border-2",
                    amount === preset.toString() 
                      ? "bg-[#34ae7c] text-white border-[#34ae7c] shadow-md" 
                      : "bg-secondary border-transparent hover:border-gray-200"
                  )}
                >
                  R{preset}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <h3 className="font-semibold mb-3">Or Enter Custom Amount</h3>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg font-medium">R</span>
              <Input
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder={`${selectedMerchant.minAmount} - ${selectedMerchant.maxAmount}`}
                className="h-14 bg-secondary border-0 text-lg font-medium pl-10"
                type="number"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Min: R{selectedMerchant.minAmount} • Max: R{selectedMerchant.maxAmount}
            </p>
          </div>

          {/* Summary */}
          {amount && parseInt(amount) >= selectedMerchant.minAmount && (
            <div className="bg-secondary rounded-xl p-4 border">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Voucher amount</span>
                <span className="font-medium">{formatCurrency(parseInt(amount))}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Service fee</span>
                <span className="text-[#34ae7c] font-medium">FREE</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-[#34ae7c]">{formatCurrency(parseInt(amount))}</span>
              </div>
            </div>
          )}

          {/* Continue Button - Fixed */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
            <div className="max-w-lg mx-auto">
              <Button
                className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90 h-12"
                disabled={!amount || parseInt(amount) < selectedMerchant.minAmount}
                onClick={handleContinue}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Purchase Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-md">
            {/* Confirm Step */}
            {dialogStep === 'confirm' && (
              <>
                <DialogHeader>
                  <DialogTitle>Confirm Purchase</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="bg-secondary rounded-xl p-4 flex items-center gap-4 border">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex items-center justify-center bg-white">
                      <img 
                        src={selectedMerchant.logo} 
                        alt={selectedMerchant.name} 
                        className="w-10 h-10 object-contain" 
                        onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                      />
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs" 
                        style={{ backgroundColor: selectedMerchant.color }}
                      >
                        {selectedMerchant.fallback}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{selectedMerchant.name}</p>
                      <p className="text-xl font-bold text-[#34ae7c]">{formatCurrency(parseInt(amount))}</p>
                    </div>
                  </div>
                  
                  <div className="bg-secondary rounded-xl p-4 border">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Voucher amount</span>
                      <span>{formatCurrency(parseInt(amount))}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Service fee</span>
                      <span className="text-[#34ae7c]">FREE</span>
                    </div>
                    <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-[#34ae7c]">{formatCurrency(parseInt(amount))}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-800">Secure purchase via Groway Wallet</span>
                  </div>

                  <Button onClick={handleConfirm} className="w-full bg-[#34ae7c] h-12">
                    Purchase Voucher
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </>
            )}

            {/* PIN Step */}
            {dialogStep === 'pin' && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[#34ae7c]" />
                    Enter PIN
                  </DialogTitle>
                  <DialogDescription>
                    Enter your 4-digit PIN to authorize
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{formatCurrency(parseInt(amount))}</p>
                    <p className="text-sm text-muted-foreground">{selectedMerchant.name} voucher</p>
                  </div>

                  <div className="flex justify-center gap-3">
                    {[0, 1, 2, 3].map((i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "w-14 h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold transition-all", 
                          pin.length > i ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
                        )}
                      >
                        {pin.length > i ? "•" : ""}
                      </div>
                    ))}
                  </div>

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
                    <button onClick={() => setPin(pin.slice(0, -1))} className="h-14 rounded-xl bg-secondary hover:bg-tertiary transition-colors">
                      <X className="w-5 h-5 mx-auto" />
                    </button>
                    <button onClick={() => handlePinInput(pin + "0")} className="h-14 rounded-xl bg-secondary hover:bg-tertiary font-semibold text-lg transition-colors">
                      0
                    </button>
                    <button className="h-14 rounded-xl bg-secondary transition-colors" />
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setDialogStep('confirm')} className="flex-1 h-12">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button onClick={handlePinSubmit} className="flex-1 bg-[#34ae7c] h-12" disabled={pin.length < 4}>
                      <Lock className="w-4 h-4 mr-2" />
                      Authorize
                    </Button>
                  </div>
                </div>
              </>
            )}

            {/* Processing Step */}
            {dialogStep === 'processing' && (
              <div className="py-8 text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
                  <svg className="w-24 h-24 -rotate-90">
                    <circle cx="48" cy="48" r="46" stroke="#34ae7c" strokeWidth="4" fill="none" strokeDasharray={`${processingProgress * 2.89} 289`} className="transition-all duration-150" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold">{processingProgress}%</span>
                  </div>
                </div>
                <p className="font-medium text-lg">Processing purchase...</p>
                <p className="text-sm text-muted-foreground">Please wait</p>
              </div>
            )}

            {/* Success Step */}
            {dialogStep === 'success' && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-center text-[#34ae7c]">Voucher Purchased!</DialogTitle>
                </DialogHeader>
                <div className="py-4 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-12 h-12 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-[#34ae7c]">{formatCurrency(parseInt(amount))}</p>
                  <p className="text-muted-foreground">{selectedMerchant.name} voucher</p>
                  
                  <div className="bg-secondary rounded-xl p-4 mt-4 text-left space-y-2 border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Voucher Code</span>
                      <span className="font-mono font-bold">GROW-{Date.now().toString().slice(-8)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Valid Until</span>
                      <span className="font-medium">90 days</span>
                    </div>
                  </div>
                </div>
                <Button onClick={handleSuccessClose} className="w-full bg-[#34ae7c] h-12">
                  <Check className="w-4 h-4 mr-2" />
                  Done
                </Button>
              </>
            )}
          </DialogContent>
        </Dialog>
      </PageLayout>
    );
  }

  // Main Selection Screen
  return (
    <PageLayout mode="consumer">
      <Header showBack title="Buy Vouchers" />

      <div className="py-4 px-4 space-y-4 max-w-lg mx-auto">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search merchants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 bg-secondary border-0"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-4 py-2 rounded-full bg-[#34ae7c] text-white text-sm font-medium whitespace-nowrap">
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full bg-secondary text-sm whitespace-nowrap hover:bg-tertiary transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Merchants Grid */}
        <div className="grid grid-cols-3 gap-3">
          {filteredMerchants.map((merchant) => (
            <button
              key={merchant.id}
              onClick={() => handleSelectMerchant(merchant)}
              className="bg-secondary rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-tertiary transition-colors border"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden flex items-center justify-center bg-white shadow-sm">
                <img 
                  src={merchant.logo} 
                  alt={merchant.name}
                  className="w-10 h-10 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs hidden"
                  style={{ backgroundColor: merchant.color }}
                >
                  {merchant.fallback}
                </div>
              </div>
              <span className="text-xs text-center font-medium line-clamp-2">{merchant.name}</span>
            </button>
          ))}
        </div>

        {/* AI Suggestions */}
        <div className="bg-gradient-to-r from-[#34ae7c]/10 to-[#3db571]/10 rounded-2xl p-4 border border-[#34ae7c]/20">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-[#34ae7c]" />
            <h3 className="font-semibold">Personalized for You</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Based on your spending, we recommend these vouchers:
          </p>
          <div className="flex gap-2 overflow-x-auto">
            {["Woolworths", "Takealot", "Uber", "Netflix"].map((name) => {
              const merchant = merchants.find((m) => m.name === name);
              return merchant ? (
                <button
                  key={name}
                  onClick={() => handleSelectMerchant(merchant)}
                  className="flex-shrink-0 px-4 py-2 rounded-lg bg-secondary text-sm font-medium flex items-center gap-2 hover:bg-tertiary transition-colors"
                >
                  <div className="w-5 h-5 rounded overflow-hidden bg-white">
                    <img src={merchant.logo} alt={name} className="w-full h-full object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                  {name}
                </button>
              ) : null;
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
