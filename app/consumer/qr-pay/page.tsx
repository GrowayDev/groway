"use client";

import { useState } from "react";
import { Camera, FlashlightOff, Flashlight, Keyboard, ChevronRight, Check } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";

type Step = "scan" | "manual" | "confirm" | "success";

const mockMerchant = {
  name: "Woolworths",
  location: "Sandton City Mall",
  merchantId: "WOL20240001",
};

export default function QRPayPage() {
  const [step, setStep] = useState<Step>("scan");
  const [manualCode, setManualCode] = useState("");
  const [amount, setAmount] = useState("");
  const [flashOn, setFlashOn] = useState(false);

  const handleScanSuccess = () => {
    setStep("confirm");
  };

  const handleManualSubmit = () => {
    if (manualCode.length >= 6) {
      setStep("confirm");
    }
  };

  const handleConfirm = () => {
    setStep("success");
  };

  const handleBack = () => {
    if (step === "manual") {
      setStep("scan");
    } else if (step === "confirm") {
      setStep("scan");
      setManualCode("");
      setAmount("");
    } else if (step === "success") {
      setStep("scan");
      setManualCode("");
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
            {formatCurrency(parseFloat(amount || "0"))} paid to {mockMerchant.name}
          </p>

          <div className="w-full max-w-sm bg-secondary rounded-2xl p-6 space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Merchant</span>
              <span className="font-medium">{mockMerchant.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Location</span>
              <span>{mockMerchant.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span>QR20240115123</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span>{new Date().toLocaleDateString("en-ZA")}</span>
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

          <div className="w-full max-w-sm mt-6 space-y-3">
            <Button className="w-full gradient-card">Share Receipt</Button>
            <Button variant="outline" className="w-full" onClick={handleBack}>
              Done
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (step === "confirm") {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title="Confirm Payment" />
        <div className="py-6 px-4 space-y-6">
          {/* Merchant Info */}
          <div className="flex items-center gap-4 bg-secondary rounded-2xl p-4">
            <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center text-xl font-bold text-primary">
              {mockMerchant.name.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-lg">{mockMerchant.name}</p>
              <p className="text-muted-foreground text-sm">{mockMerchant.location}</p>
            </div>
          </div>

          {/* Amount Input */}
          <div className="text-center py-6">
            <p className="text-muted-foreground mb-4">Enter amount</p>
            <div className="flex items-center justify-center gap-1">
              <span className="text-3xl text-muted-foreground">R</span>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                placeholder="0.00"
                className="bg-transparent text-5xl font-bold text-center focus:outline-none w-48"
              />
            </div>
          </div>

          {/* Security Info */}
          <div className="bg-tertiary rounded-xl p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>Verified merchant • EMVCo compliant QR</span>
            </div>
          </div>

          <Button
            className="w-full gradient-card h-14 text-lg"
            disabled={!amount || parseFloat(amount) <= 0}
            onClick={handleConfirm}
          >
            Pay {amount ? formatCurrency(parseFloat(amount)) : ""}
          </Button>
        </div>
      </PageLayout>
    );
  }

  if (step === "manual") {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title="Enter QR Code" />
        <div className="py-6 px-4 space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Enter the QR code or merchant ID manually
            </p>
            <Input
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value.toUpperCase())}
              placeholder="e.g. GROW-XXXX-XXXX"
              className="text-center text-lg h-14 bg-secondary border-0"
              maxLength={20}
            />
          </div>

          <div className="bg-tertiary rounded-xl p-4">
            <p className="text-sm text-muted-foreground">
              You can find the QR code at the merchant&apos;s counter or on their payment terminal.
            </p>
          </div>

          <Button
            className="w-full gradient-card h-14"
            disabled={manualCode.length < 6}
            onClick={handleManualSubmit}
          >
            Continue
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Scan to Pay" />
      <div className="flex flex-col h-[calc(100vh-120px)]">
        {/* Camera Preview Area */}
        <div className="flex-1 relative bg-black">
          {/* Simulated camera view */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* QR Frame */}
              <div className="w-64 h-64 border-4 border-primary rounded-3xl relative">
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-3xl" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-3xl" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-3xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-3xl" />

                {/* Scanning animation */}
                <div className="absolute inset-4 border-2 border-primary/50 rounded-xl animate-pulse" />
              </div>

              {/* Instructions */}
              <p className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-white text-sm whitespace-nowrap">
                Point camera at QR code
              </p>
            </div>
          </div>

          {/* Flash toggle */}
          <button
            onClick={() => setFlashOn(!flashOn)}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/50 flex items-center justify-center"
          >
            {flashOn ? (
              <Flashlight className="w-6 h-6 text-yellow-400" />
            ) : (
              <FlashlightOff className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Bottom Actions */}
        <div className="bg-secondary p-6 space-y-4">
          {/* Demo Scan Button */}
          <Button
            className="w-full gradient-card h-14"
            onClick={handleScanSuccess}
          >
            <Camera className="w-5 h-5 mr-2" />
            Simulate QR Scan (Demo)
          </Button>

          <button
            onClick={() => setStep("manual")}
            className="w-full flex items-center justify-center gap-2 py-3 text-primary font-medium"
          >
            <Keyboard className="w-5 h-5" />
            Enter code manually
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
