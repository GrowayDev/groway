"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  CreditCard,
  Plus,
  Lock,
  Eye,
  EyeOff,
  Settings,
  Snowflake,
  MoreHorizontal,
  Copy,
  CheckCircle,
  Camera,
  Smartphone
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency, userCards, maskCardNumber } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const cardTypes = [
  { id: "visa", name: "Visa", color: "#1A1F71" },
  { id: "mastercard", name: "Mastercard", color: "#EB001B" },
  { id: "amex", name: "American Express", color: "#006FCF" },
];

const banks = [
  "FNB", "Standard Bank", "Absa", "Capitec", "Nedbank", "Discovery Bank", "TymeBank", "Bank Zero"
];

export default function CardsPage() {
  const { toast } = useToast();
  const [selectedCard, setSelectedCard] = useState(userCards[0]);
  const [showCardNumber, setShowCardNumber] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);
  const [showAddCard, setShowAddCard] = useState(false);
  const [addCardStep, setAddCardStep] = useState(1);
  
  // New card form
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [otp, setOtp] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    const groups = cleaned.match(/.{1,4}/g);
    return groups ? groups.join(" ") : cleaned;
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const handleAddCard = () => {
    if (addCardStep === 1) {
      if (!cardNumber || !expiryDate || !cvv || !cardName) {
        toast({ title: "Fill in all card details", variant: "destructive" });
        return;
      }
      setAddCardStep(2);
    } else if (addCardStep === 2) {
      if (!selectedBank) {
        toast({ title: "Select your bank", variant: "destructive" });
        return;
      }
      setAddCardStep(3);
      // Simulate OTP send
    } else if (addCardStep === 3) {
      if (otp.length !== 6) {
        toast({ title: "Enter 6-digit OTP", variant: "destructive" });
        return;
      }
      setShowAddCard(false);
      setShowSuccess(true);
      setAddCardStep(1);
      setCardNumber("");
      setExpiryDate("");
      setCvv("");
      setCardName("");
      setOtp("");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard" });
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="My Cards" />

      <div className="py-4 px-4 space-y-6 pb-24">
        {/* Card Display */}
        <div className="relative">
          <div
            className={cn(
              "relative w-full aspect-[1.6/1] rounded-2xl overflow-hidden shadow-2xl",
              "bg-gradient-to-br from-[#34ae7c] via-[#2d9a6c] to-[#3db571]",
              isFrozen && "opacity-60"
            )}
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/30 -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/20 translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="relative p-6 h-full flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white/80 text-xs mb-1">Virtual Card</p>
                  <p className="text-white font-bold text-lg">{selectedCard.brand}</p>
                </div>
                <Lock className="w-6 h-6 text-white/80" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <p className="text-white text-xl tracking-widest font-mono">
                    {showCardNumber
                      ? "4567 8901 2345 4567"
                      : maskCardNumber(selectedCard.lastFour)}
                  </p>
                  <button onClick={() => setShowCardNumber(!showCardNumber)}>
                    {showCardNumber ? (
                      <EyeOff className="w-5 h-5 text-white/80" />
                    ) : (
                      <Eye className="w-5 h-5 text-white/80" />
                    )}
                  </button>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/60 text-xs">CARD HOLDER</p>
                    <p className="text-white font-semibold">{selectedCard.holderName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-xs">EXPIRES</p>
                    <p className="text-white font-semibold">
                      {selectedCard.expiryMonth}/{selectedCard.expiryYear}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-8 h-8 rounded-full bg-white/80" />
                    <div className="w-8 h-8 rounded-full bg-white/60 -ml-4" />
                  </div>
                </div>
              </div>
            </div>

            {isFrozen && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                  <Snowflake className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Card Frozen</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Card Selector */}
        {userCards.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {userCards.map((card) => (
              <button
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className={cn(
                  "flex-shrink-0 px-4 py-3 rounded-xl border-2 transition-all",
                  selectedCard.id === card.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-secondary"
                )}
              >
                <p className="font-semibold text-sm">{card.brand}</p>
                <p className="text-xs text-muted-foreground">•••• {card.lastFour}</p>
              </button>
            ))}
          </div>
        )}

        {/* Card Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-secondary rounded-xl p-4">
            <p className="text-muted-foreground text-xs mb-1">Card Limit</p>
            <p className="text-xl font-bold">{formatCurrency(selectedCard.limit)}</p>
          </div>
          <div className="bg-secondary rounded-xl p-4">
            <p className="text-muted-foreground text-xs mb-1">Spent This Month</p>
            <p className="text-xl font-bold text-primary">{formatCurrency(selectedCard.spent)}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="font-semibold">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => setIsFrozen(!isFrozen)}
            >
              <Snowflake className={cn("w-5 h-5", isFrozen ? "text-primary" : "")} />
              <span className="text-sm">{isFrozen ? "Unfreeze" : "Freeze Card"}</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
              <Settings className="w-5 h-5" />
              <span className="text-sm">Card Settings</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={() => copyToClipboard("4567 8901 2345 4567")}
            >
              <Copy className="w-5 h-5" />
              <span className="text-sm">Copy Card Number</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
              <MoreHorizontal className="w-5 h-5" />
              <span className="text-sm">More Options</span>
            </Button>
          </div>
        </div>

        {/* Add New Card Button */}
        <Button 
          className="w-full gradient-card h-14"
          onClick={() => setShowAddCard(true)}
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Card
        </Button>
      </div>

      {/* Add Card Dialog */}
      <Dialog open={showAddCard} onOpenChange={setShowAddCard}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Card</DialogTitle>
            <DialogDescription>
              {addCardStep === 1 && "Enter your card details"}
              {addCardStep === 2 && "Select your issuing bank"}
              {addCardStep === 3 && "Verify your card"}
            </DialogDescription>
          </DialogHeader>
          
          {addCardStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground">Card Number</label>
                <Input
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  maxLength={19}
                  className="mt-1 text-lg tracking-wider"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground">Expiry Date</label>
                  <Input
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(formatExpiry(e.target.value))}
                    maxLength={5}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">CVV</label>
                  <Input
                    placeholder="123"
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    maxLength={4}
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Name on Card</label>
                <Input
                  placeholder="JOHN DOE"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  className="mt-1"
                />
              </div>
              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                <Lock className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-blue-800">Your card details are encrypted and secure</span>
              </div>
            </div>
          )}

          {addCardStep === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Select the bank that issued your card:</p>
              <div className="grid grid-cols-2 gap-2">
                {banks.map((bank) => (
                  <button
                    key={bank}
                    onClick={() => setSelectedBank(bank)}
                    className={cn(
                      "p-3 rounded-xl border-2 text-sm font-medium transition-all",
                      selectedBank === bank ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
                    )}
                  >
                    {bank}
                  </button>
                ))}
              </div>
            </div>
          )}

          {addCardStep === 3 && (
            <div className="space-y-4">
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="w-8 h-8 text-[#34ae7c]" />
                </div>
                <p className="font-medium">Enter OTP</p>
                <p className="text-sm text-muted-foreground">We sent a 6-digit code to your phone</p>
              </div>
              <Input
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="text-center text-2xl tracking-widest"
                maxLength={6}
              />
              <p className="text-xs text-center text-muted-foreground">
                Didn't receive? <button className="text-[#34ae7c] font-medium">Resend OTP</button>
              </p>
            </div>
          )}

          <div className="flex gap-2 mt-4">
            {addCardStep > 1 && (
              <Button variant="outline" onClick={() => setAddCardStep(addCardStep - 1)} className="flex-1">
                Back
              </Button>
            )}
            <Button onClick={handleAddCard} className="flex-1 bg-[#34ae7c]">
              {addCardStep === 3 ? "Verify & Add Card" : "Continue"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">Card Added Successfully!</DialogTitle>
          </DialogHeader>
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <p className="text-sm text-muted-foreground">Your card has been added and is ready to use</p>
          </div>
          <Button onClick={() => setShowSuccess(false)} className="w-full bg-[#34ae7c]">
            Done
          </Button>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
