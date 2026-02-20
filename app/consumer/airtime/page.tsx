"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Phone, 
  Zap,
  CheckCircle,
  Lock,
  ArrowRight,
  Shield,
  X,
  ArrowLeft,
  Wifi,
  Receipt
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const networks = [
  { id: "vodacom", name: "Vodacom", color: "#E60000", logo: "V" },
  { id: "mtn", name: "MTN", color: "#FFCC00", textColor: "#000", logo: "M" },
  { id: "cellc", name: "Cell C", color: "#00A0E3", logo: "C" },
  { id: "telkom", name: "Telkom", color: "#0066B3", logo: "T" },
];

const airtimeAmounts = [10, 20, 50, 100, 200, 500];
const dataBundles = [
  { id: "d1", name: "Daily 100MB", size: "100MB", price: 15, validity: "1 day" },
  { id: "d2", name: "Weekly 500MB", size: "500MB", price: 49, validity: "7 days" },
  { id: "d3", name: "Monthly 1GB", size: "1GB", price: 99, validity: "30 days" },
  { id: "d4", name: "Monthly 2GB", size: "2GB", price: 149, validity: "30 days" },
  { id: "d5", name: "Monthly 5GB", size: "5GB", price: 299, validity: "30 days" },
  { id: "d6", name: "Monthly 10GB", size: "10GB", price: 499, validity: "30 days" },
];

export default function AirtimePage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<"airtime" | "data">("airtime");
  const [selectedNetwork, setSelectedNetwork] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [selectedData, setSelectedData] = useState<string>("");
  
  // Purchase flow state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [purchaseStep, setPurchaseStep] = useState<'confirm' | 'pin' | 'processing' | 'success'>('confirm');
  const [pin, setPin] = useState("");
  const [processingProgress, setProcessingProgress] = useState(0);
  
  const beneficiaries = [
    { name: "Mom", phone: "0821234567", network: "vodacom" },
    { name: "Dad", phone: "0839876543", network: "mtn" },
    { name: "Sister", phone: "0845551234", network: "cellc" },
  ];

  const selectedNetworkData = networks.find(n => n.id === selectedNetwork);
  const selectedDataBundle = dataBundles.find(d => d.id === selectedData);
  const finalAmount = tab === "airtime" ? amount : (selectedDataBundle?.price.toString() || "0");

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(val);
  };

  const handlePinInput = (value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setPin(value);
    }
  };

  const handleBuy = () => {
    if (!selectedNetwork) {
      toast({ title: "Select a network", variant: "destructive" });
      return;
    }
    if (!phoneNumber || phoneNumber.length < 10) {
      toast({ title: "Enter valid phone number", variant: "destructive" });
      return;
    }
    if (tab === "airtime" && !amount) {
      toast({ title: "Select an amount", variant: "destructive" });
      return;
    }
    if (tab === "data" && !selectedData) {
      toast({ title: "Select a data bundle", variant: "destructive" });
      return;
    }
    
    setPurchaseStep('confirm');
    setPin("");
    setDialogOpen(true);
  };

  const handleConfirm = () => {
    setPurchaseStep('pin');
    setPin("");
  };

  const handlePinSubmit = () => {
    if (pin.length < 4) {
      toast({ title: "Enter 4-digit PIN", variant: "destructive" });
      return;
    }
    setPurchaseStep('processing');
    setProcessingProgress(0);
    
    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setPurchaseStep('success');
          return 100;
        }
        return prev + 8;
      });
    }, 150);
  };

  const handleSuccessClose = () => {
    setDialogOpen(false);
    setPhoneNumber("");
    setAmount("");
    setSelectedData("");
    toast({
      title: "Purchase Complete!",
      description: `${tab === "airtime" ? "Airtime" : "Data"} sent to ${phoneNumber}`,
    });
  };

  const handleBack = () => {
    if (purchaseStep === 'pin') {
      setPurchaseStep('confirm');
    }
  };

  const isValid = selectedNetwork && phoneNumber.length >= 10 && ((tab === "airtime" && amount) || (tab === "data" && selectedData));

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Airtime & Data" />

      <main className="p-4 pb-32 max-w-lg mx-auto">
        {/* Tab Selector */}
        <div className="flex gap-2 mb-6 p-1 bg-secondary rounded-xl">
          <button
            onClick={() => setTab("airtime")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${
              tab === "airtime" 
                ? "bg-[#34ae7c] text-white shadow-md" 
                : "text-muted-foreground"
            }`}
          >
            <Phone className="w-4 h-4 inline mr-2" />
            Airtime
          </button>
          <button
            onClick={() => setTab("data")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${
              tab === "data" 
                ? "bg-[#34ae7c] text-white shadow-md" 
                : "text-muted-foreground"
            }`}
          >
            <Wifi className="w-4 h-4 inline mr-2" />
            Data Bundles
          </button>
        </div>

        {/* Network Selection */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Select Network</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-2">
              {networks.map((network) => (
                <button
                  key={network.id}
                  onClick={() => setSelectedNetwork(network.id)}
                  className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    selectedNetwork === network.id
                      ? "border-[#34ae7c] bg-[#34ae7c]/10 shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-inner"
                    style={{ backgroundColor: network.color, color: network.textColor || "white" }}
                  >
                    {network.logo}
                  </div>
                  <span className="text-xs font-medium">{network.name}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Phone Number */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Phone Number</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="e.g. 0821234567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))}
                className="pl-12 h-14 text-lg font-medium"
              />
            </div>

            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-2">Saved Numbers</p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {beneficiaries.map((b, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setPhoneNumber(b.phone);
                      setSelectedNetwork(b.network);
                    }}
                    className={cn(
                      "flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      phoneNumber === b.phone 
                        ? "bg-[#34ae7c] text-white" 
                        : "bg-secondary hover:bg-tertiary"
                    )}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Airtime Amounts */}
        {tab === "airtime" && (
          <Card className="mb-4 border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Select Amount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {airtimeAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setAmount(amt.toString())}
                    className={`py-4 rounded-xl font-semibold text-lg transition-all ${
                      amount === amt.toString()
                        ? "bg-[#34ae7c] text-white shadow-md"
                        : "bg-secondary hover:bg-tertiary"
                    }`}
                  >
                    R{amt}
                  </button>
                ))}
              </div>
              
              {/* Custom Amount */}
              <div className="mt-4">
                <label className="text-xs text-muted-foreground mb-2 block">Or enter custom amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R</span>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="pl-10 h-12"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Data Bundles */}
        {tab === "data" && (
          <Card className="mb-4 border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Select Data Bundle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dataBundles.map((bundle) => (
                  <button
                    key={bundle.id}
                    onClick={() => setSelectedData(bundle.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedData === bundle.id
                        ? "border-[#34ae7c] bg-[#34ae7c]/10 shadow-md"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-[#34ae7c]/10 flex items-center justify-center">
                          <Wifi className="w-6 h-6 text-[#34ae7c]" />
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{bundle.size}</p>
                          <p className="text-xs text-muted-foreground">{bundle.validity}</p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        <p className="font-bold text-xl">R{bundle.price}</p>
                        {selectedData === bundle.id && (
                          <CheckCircle className="w-5 h-5 text-[#34ae7c]" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Purchases</CardTitle>
              <Link href="/consumer/history" className="text-xs text-[#34ae7c]">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="font-bold text-red-600 text-sm">V</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">Vodacom - 082***4567</p>
                  <p className="text-xs text-muted-foreground">Airtime R50</p>
                </div>
                <p className="text-xs text-muted-foreground">2h ago</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <span className="font-bold text-yellow-600 text-sm">M</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">MTN - 083***1234</p>
                  <p className="text-xs text-muted-foreground">Data 1GB</p>
                </div>
                <p className="text-xs text-muted-foreground">Yesterday</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Fixed Bottom Action - Above Nav Bar */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t p-4 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="text-2xl font-bold">R{finalAmount || "0"}</p>
          </div>
          <Button
            onClick={handleBuy}
            disabled={!isValid}
            className="bg-[#34ae7c] hover:bg-[#34ae7c]/90 px-10 h-14 text-lg font-semibold"
          >
            <Zap className="w-5 h-5 mr-2" />
            BUY NOW
          </Button>
        </div>
      </div>

      {/* Purchase Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {/* Step 1: Confirm */}
          {purchaseStep === 'confirm' && (
            <>
              <DialogHeader>
                <DialogTitle>Confirm Purchase</DialogTitle>
                <DialogDescription>
                  Review your {tab === "airtime" ? "airtime" : "data"} purchase
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="bg-secondary rounded-xl p-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div 
                      className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner"
                      style={{ backgroundColor: selectedNetworkData?.color, color: selectedNetworkData?.textColor || "white" }}
                    >
                      {selectedNetworkData?.logo}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg">{selectedNetworkData?.name}</p>
                      <p className="text-muted-foreground">{phoneNumber}</p>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">
                        {tab === "airtime" ? "Airtime" : selectedDataBundle?.name}
                      </span>
                      <span className="font-bold text-xl text-[#34ae7c]">{formatCurrency(Number(finalAmount))}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg text-sm">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-800">Secure transaction via Groway Wallet</span>
                </div>

                <Button onClick={handleConfirm} className="w-full bg-[#34ae7c] h-12 text-lg">
                  Confirm Purchase
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Step 2: PIN */}
          {purchaseStep === 'pin' && (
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
                  <p className="text-2xl font-bold mb-1">{formatCurrency(Number(finalAmount))}</p>
                  <p className="text-sm text-muted-foreground">
                    {tab === "airtime" ? "Airtime" : "Data"} for {phoneNumber}
                  </p>
                </div>

                {/* PIN Display */}
                <div className="flex justify-center gap-3">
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

                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleBack} className="flex-1 h-12">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button 
                    onClick={handlePinSubmit} 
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

          {/* Step 3: Processing */}
          {purchaseStep === 'processing' && (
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
              <p className="font-medium text-lg">Processing purchase...</p>
              <p className="text-sm text-muted-foreground">Please wait</p>
            </div>
          )}

          {/* Step 4: Success / Receipt */}
          {purchaseStep === 'success' && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center text-[#34ae7c]">Purchase Successful!</DialogTitle>
              </DialogHeader>
              <div className="py-4">
                {/* Success Icon */}
                <div className="text-center mb-4">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-[#34ae7c]">{formatCurrency(Number(finalAmount))}</p>
                  <p className="text-muted-foreground mt-1">
                    {tab === "airtime" ? "Airtime" : "Data"} sent to {phoneNumber}
                  </p>
                </div>
                
                {/* Receipt */}
                <div className="bg-secondary rounded-xl p-4 border">
                  <div className="flex items-center gap-2 mb-3 pb-3 border-b">
                    <Receipt className="w-5 h-5 text-[#34ae7c]" />
                    <span className="font-semibold">Receipt</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Network</span>
                      <span className="font-medium">{selectedNetworkData?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone Number</span>
                      <span className="font-medium">{phoneNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type</span>
                      <span className="font-medium">{tab === "airtime" ? "Airtime" : selectedDataBundle?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="font-medium">{formatCurrency(Number(finalAmount))}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-muted-foreground">Reference</span>
                      <span className="font-mono text-xs">AIR{Date.now().toString().slice(-8)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-medium">{new Date().toLocaleDateString('en-ZA')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span className="font-medium">{new Date().toLocaleTimeString('en-ZA')}</span>
                    </div>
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
