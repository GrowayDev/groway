"use client";

import { useState } from "react";
import { 
  Globe,
  Send,
  CheckCircle,
  ArrowRight,
  Shield,
  Zap,
  RefreshCw,
  Lock,
  X,
  ArrowLeft
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const corridors = [
  { country: "Zimbabwe", code: "ZW", currency: "USD", flag: "🇿🇼", delivery: "Instant - 24h" },
  { country: "Nigeria", code: "NG", currency: "NGN", flag: "🇳🇬", delivery: "Same day" },
  { country: "Kenya", code: "KE", currency: "KES", flag: "🇰🇪", delivery: "Instant - 24h" },
  { country: "Mozambique", code: "MZ", currency: "MZN", flag: "🇲🇿", delivery: "Same day" },
  { country: "Ghana", code: "GH", currency: "GHS", flag: "🇬🇭", delivery: "24-48h" },
  { country: "Malawi", code: "MW", currency: "MWK", flag: "🇲🇼", delivery: "Same day" },
];

const getProviderRates = (country: string) => {
  const rates: Record<string, { chipper: { rate: number; fee: number; speed: string }; aza: { rate: number; fee: number; speed: string } }> = {
    ZW: {
      chipper: { rate: 0.053, fee: 15, speed: "Instant" },
      aza: { rate: 0.055, fee: 20, speed: "1-2 hours" }
    },
    NG: {
      chipper: { rate: 65.5, fee: 25, speed: "Same day" },
      aza: { rate: 64.8, fee: 30, speed: "Same day" }
    },
    KE: {
      chipper: { rate: 7.2, fee: 20, speed: "Instant" },
      aza: { rate: 7.15, fee: 25, speed: "Same day" }
    },
    MZ: {
      chipper: { rate: 4.8, fee: 15, speed: "Same day" },
      aza: { rate: 4.75, fee: 18, speed: "Same day" }
    },
    GH: {
      chipper: { rate: 1.35, fee: 25, speed: "24 hours" },
      aza: { rate: 1.38, fee: 28, speed: "24-48h" }
    },
    MW: {
      chipper: { rate: 180, fee: 20, speed: "Same day" },
      aza: { rate: 175, fee: 22, speed: "Same day" }
    },
  };
  return rates[country] || rates.ZW;
};

const deliveryMethods = [
  { id: "mobile", label: "Mobile Money", icon: "📱", description: "Instant to mobile wallet" },
  { id: "bank", label: "Bank Deposit", icon: "🏦", description: "Direct to bank account" },
  { id: "cash", label: "Cash Pickup", icon: "💵", description: "Collect at agent location" },
];

export default function RemittancePage() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [amount, setAmount] = useState<string>("5000");
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("mobile");
  const [selectedProvider, setSelectedProvider] = useState<"chipper" | "aza">("chipper");
  
  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStep, setDialogStep] = useState<'confirm' | 'pin' | 'processing' | 'success'>('confirm');
  const [pin, setPin] = useState("");
  const [processingProgress, setProcessingProgress] = useState(0);

  const selectedCorridor = corridors.find(c => c.code === selectedCountry);
  const providerRates = selectedCountry ? getProviderRates(selectedCountry) : null;

  const formatCurrency = (val: number, currency: string = "ZAR") => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
    }).format(val);
  };

  const calculateReceive = (provider: "chipper" | "aza") => {
    if (!providerRates || !amount) return 0;
    return Math.round(parseInt(amount) * providerRates[provider].rate);
  };

  const calculateFee = (provider: "chipper" | "aza") => {
    if (!providerRates) return 0;
    return providerRates[provider].fee + Math.round((parseInt(amount) || 0) * 0.02);
  };

  const handlePinInput = (value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setPin(value);
    }
  };

  const handleContinue = () => {
    if (step === 1 && !selectedCountry) {
      toast({ title: "Select destination country", variant: "destructive" });
      return;
    }
    if (step === 2 && (!amount || parseInt(amount) < 100)) {
      toast({ title: "Enter valid amount (min R100)", variant: "destructive" });
      return;
    }
    if (step === 3 && (!recipientName || !recipientPhone)) {
      toast({ title: "Enter recipient details", variant: "destructive" });
      return;
    }
    if (step < 4) {
      setStep(step + 1);
    } else {
      setDialogStep('confirm');
      setPin("");
      setDialogOpen(true);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirmSend = () => {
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
        return prev + 5;
      });
    }, 150);
  };

  const handleSuccessClose = () => {
    setDialogOpen(false);
    setStep(1);
    setSelectedCountry("");
    setAmount("5000");
    setRecipientName("");
    setRecipientPhone("");
    toast({
      title: "Transfer Complete!",
      description: `${formatCurrency(parseInt(amount))} sent to ${recipientName}`,
    });
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="International Transfer" />

      <main className="p-4 pb-32 max-w-lg mx-auto">
        {/* Provider Info */}
        <Card className="mb-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/80">Powered by</p>
                <p className="font-bold text-lg">Chipper Cash & AZA Finance</p>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="text-xs">FCA Regulated</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6 px-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                s <= step ? "bg-[#34ae7c] text-white" : "bg-secondary text-muted-foreground"
              }`}>
                {s < step ? <CheckCircle className="w-4 h-4" /> : s}
              </div>
              {s < 4 && <div className={`w-6 h-0.5 mx-1 transition-all ${s < step ? "bg-[#34ae7c]" : "bg-secondary"}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Select Country */}
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="font-semibold mb-3 px-1">Select Destination Country</h2>
            {corridors.map((corridor) => (
              <Card 
                key={corridor.code}
                className={`cursor-pointer transition-all ${
                  selectedCountry === corridor.code ? "border-[#34ae7c] border-2 ring-2 ring-[#34ae7c]/20" : "border"
                }`}
                onClick={() => setSelectedCountry(corridor.code)}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <span className="text-2xl">{corridor.flag}</span>
                  <div className="flex-1">
                    <p className="font-medium">{corridor.country}</p>
                    <p className="text-xs text-muted-foreground">{corridor.currency} • {corridor.delivery}</p>
                  </div>
                  {selectedCountry === corridor.code && (
                    <CheckCircle className="w-5 h-5 text-[#34ae7c]" />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Step 2: Enter Amount & Compare Rates */}
        {step === 2 && selectedCorridor && providerRates && (
          <div className="space-y-4">
            <Card className="border">
              <CardContent className="p-4 flex items-center gap-4">
                <span className="text-2xl">{selectedCorridor.flag}</span>
                <div className="flex-1">
                  <p className="font-medium">{selectedCorridor.country}</p>
                  <p className="text-xs text-muted-foreground">{selectedCorridor.currency}</p>
                </div>
                <Button variant="outline" size="sm" onClick={handleBack}>
                  Change
                </Button>
              </CardContent>
            </Card>

            <Card className="border">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">You send</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl text-muted-foreground">R</span>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-3xl font-bold border-0 p-0 h-auto focus:ring-0 focus-visible:ring-0"
                    placeholder="0"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Rate Comparison */}
            <Card className="border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Compare Rates</CardTitle>
                  <Button variant="ghost" size="sm" className="text-[#34ae7c]">
                    <RefreshCw className="w-4 h-4 mr-1" />
                    Refresh
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Chipper Cash */}
                <button
                  onClick={() => setSelectedProvider("chipper")}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedProvider === "chipper" ? "border-[#34ae7c] bg-[#34ae7c]/5" : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center text-white text-xs font-bold">C</div>
                      <span className="font-semibold">Chipper Cash</span>
                      {selectedProvider === "chipper" && <Badge className="bg-[#34ae7c] ml-1">Best Rate</Badge>}
                    </div>
                    <p className="font-bold text-lg text-[#34ae7c]">
                      {calculateReceive("chipper").toLocaleString()} {selectedCorridor.currency}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Rate: {providerRates.chipper.rate}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Zap className="w-3 h-3" />{providerRates.chipper.speed}</span>
                    <span>•</span>
                    <span>Fee: R{providerRates.chipper.fee}</span>
                  </div>
                </button>

                {/* AZA Finance */}
                <button
                  onClick={() => setSelectedProvider("aza")}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedProvider === "aza" ? "border-[#34ae7c] bg-[#34ae7c]/5" : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center text-white text-xs font-bold">A</div>
                      <span className="font-semibold">AZA Finance</span>
                    </div>
                    <p className="font-bold text-lg text-[#34ae7c]">
                      {calculateReceive("aza").toLocaleString()} {selectedCorridor.currency}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Rate: {providerRates.aza.rate}</span>
                    <span>•</span>
                    <span>{providerRates.aza.speed}</span>
                    <span>•</span>
                    <span>Fee: R{providerRates.aza.fee}</span>
                  </div>
                </button>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card className="border-[#34ae7c]/30 bg-[#34ae7c]/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Recipient receives</span>
                  <span className="text-xl font-bold text-[#34ae7c]">
                    {calculateReceive(selectedProvider).toLocaleString()} {selectedCorridor.currency}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>via {selectedProvider === "chipper" ? "Chipper Cash" : "AZA Finance"}</span>
                  <span>•</span>
                  <span>{providerRates[selectedProvider].speed}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 3: Recipient Details */}
        {step === 3 && (
          <div className="space-y-4">
            <Card className="border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Recipient Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Full Name</label>
                  <Input
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Enter recipient's full name"
                    className="h-12"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Phone Number</label>
                  <Input
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    placeholder="+263 77 123 4567"
                    className="h-12"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Method */}
            <Card className="border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Delivery Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {deliveryMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setDeliveryMethod(method.id)}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        deliveryMethod === method.id 
                          ? "border-[#34ae7c] bg-[#34ae7c]/10" 
                          : "border-gray-200"
                      }`}
                    >
                      <span className="text-2xl">{method.icon}</span>
                      <p className="text-xs font-medium mt-1">{method.label}</p>
                      <p className="text-[10px] text-muted-foreground">{method.description}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && selectedCorridor && providerRates && (
          <div className="space-y-4">
            <Card className="border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Transfer Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Provider</span>
                  <span className="font-medium">{selectedProvider === "chipper" ? "Chipper Cash" : "AZA Finance"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">You send</span>
                  <span className="font-bold">{formatCurrency(parseInt(amount))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fee</span>
                  <span>R{calculateFee(selectedProvider)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="font-medium">Total</span>
                  <span className="font-bold">{formatCurrency(parseInt(amount) + calculateFee(selectedProvider))}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{selectedCorridor.flag}</span>
                  <div>
                    <p className="font-medium">{recipientName}</p>
                    <p className="text-sm text-muted-foreground">{recipientPhone}</p>
                  </div>
                </div>
                <div className="bg-[#34ae7c]/10 rounded-lg p-3">
                  <p className="text-sm text-muted-foreground">Recipient receives</p>
                  <p className="text-xl font-bold text-[#34ae7c]">
                    {calculateReceive(selectedProvider).toLocaleString()} {selectedCorridor.currency}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-blue-800">FCA regulated & secure transfer</span>
            </div>
          </div>
        )}
      </main>

      {/* Fixed Bottom Action - Above Nav Bar */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t p-4 z-40">
        <div className="max-w-lg mx-auto flex gap-3">
          {step > 1 && (
            <Button variant="outline" onClick={handleBack} className="flex-1 h-12">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          <Button 
            onClick={handleContinue}
            className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90 h-12 text-lg"
            disabled={step === 1 && !selectedCountry}
          >
            {step < 4 ? (
              <>
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                Send via {selectedProvider === "chipper" ? "Chipper" : "AZA"}
                <Send className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Transfer Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {/* Step 1: Confirm */}
          {dialogStep === 'confirm' && selectedCorridor && providerRates && (
            <>
              <DialogHeader>
                <DialogTitle>Confirm Transfer</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="text-center py-4">
                  <p className="text-3xl font-bold">{formatCurrency(parseInt(amount) + calculateFee(selectedProvider))}</p>
                  <p className="text-sm text-muted-foreground">via {selectedProvider === "chipper" ? "Chipper Cash" : "AZA Finance"}</p>
                </div>
                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-blue-800">FCA regulated & secure transfer</span>
                </div>
                <Button onClick={handleConfirmSend} className="w-full bg-[#34ae7c] h-12">
                  Confirm & Send
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Step 2: PIN */}
          {dialogStep === 'pin' && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#34ae7c]" />
                  Enter PIN
                </DialogTitle>
                <DialogDescription>
                  Enter your 4-digit PIN to authorize transfer
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="text-center">
                  <p className="text-2xl font-bold mb-1">{formatCurrency(parseInt(amount) + calculateFee(selectedProvider))}</p>
                  <p className="text-sm text-muted-foreground">to {recipientName}</p>
                </div>

                {/* PIN Display */}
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

                {/* Keypad */}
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

                <Button 
                  onClick={handlePinSubmit} 
                  className="w-full bg-[#34ae7c] h-12"
                  disabled={pin.length < 4}
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Authorize Transfer
                </Button>
              </div>
            </>
          )}

          {/* Step 3: Processing */}
          {dialogStep === 'processing' && (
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
                    className="transition-all duration-150"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold">{processingProgress}%</span>
                </div>
              </div>
              <p className="font-medium text-lg">Processing Transfer</p>
              <p className="text-sm text-muted-foreground">Please wait...</p>
            </div>
          )}

          {/* Step 4: Success */}
          {dialogStep === 'success' && selectedCorridor && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center text-[#34ae7c]">Transfer Successful!</DialogTitle>
              </DialogHeader>
              <div className="py-4 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <p className="text-xl font-bold">{formatCurrency(parseInt(amount))}</p>
                <p className="text-sm text-muted-foreground">sent to {recipientName}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  They will receive {calculateReceive(selectedProvider).toLocaleString()} {selectedCorridor.currency}
                </p>
                <Badge className="mt-2 bg-[#34ae7c]">{selectedProvider === "chipper" ? "Chipper Cash" : "AZA Finance"}</Badge>
                
                <div className="bg-secondary rounded-xl p-3 mt-4 text-left">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Reference</span>
                    <span className="font-mono text-xs">TRF{Date.now().toString().slice(-8)}</span>
                  </div>
                </div>
              </div>
              <Button onClick={handleSuccessClose} className="w-full bg-[#34ae7c] h-12">
                Done
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
