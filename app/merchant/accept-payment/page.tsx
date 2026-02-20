"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  CreditCard, 
  QrCode, 
  Banknote, 
  Smartphone,
  CheckCircle,
  User,
  Phone,
  FileText,
  Plus,
  Minus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function AcceptPaymentPage() {
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [reference, setReference] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showQRDisplay, setShowQRDisplay] = useState(false);

  const paymentMethods = [
    { id: "card", name: "Card Payment", icon: CreditCard, color: "text-blue-600" },
    { id: "cash", name: "Cash", icon: Banknote, color: "text-green-600" },
    { id: "qr", name: "QR Payment", icon: QrCode, color: "text-purple-600" },
    { id: "mobile", name: "Mobile Money", icon: Smartphone, color: "text-orange-600" },
  ];

  const mobileProviders = [
    "Vodapay",
    "FNB Pay",
    "Standard Bank Pay",
    "Capitec Pay",
    "PayShap",
    "SnapScan"
  ];

  const handleAmountChange = (value: string) => {
    // Only allow numbers and decimal point
    const cleaned = value.replace(/[^0-9.]/g, "");
    setAmount(cleaned);
  };

  const quickAmounts = [50, 100, 200, 500];

  const addQuickAmount = (qty: number) => {
    const current = parseFloat(amount) || 0;
    const newAmount = current + qty;
    setAmount(newAmount.toFixed(2));
  };

  const setExactAmount = (qty: number) => {
    setAmount(qty.toFixed(2));
  };

  const handleProcessPayment = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid payment amount",
        variant: "destructive",
      });
      return;
    }

    if (!paymentMethod) {
      toast({
        title: "Select payment method",
        description: "Please choose how the customer will pay",
        variant: "destructive",
      });
      return;
    }

    // If QR payment, show QR code for customer to scan
    if (paymentMethod === "qr") {
      setShowQRDisplay(true);
      return;
    }

    // Process payment and show success
    setShowSuccess(true);
  };

  const handleConfirmPayment = () => {
    setShowQRDisplay(false);
    setShowSuccess(true);
  };

  const resetForm = () => {
    setAmount("");
    setPaymentMethod("");
    setCustomerName("");
    setCustomerPhone("");
    setReference("");
    setDescription("");
    setShowSuccess(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/merchant" className="p-2 -ml-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-semibold text-lg">Accept Payment</h1>
              <p className="text-xs text-gray-500">Manual payment entry</p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-4 max-w-lg mx-auto pb-24">
        {/* Amount Entry */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Payment Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative mb-3">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">R</span>
              <Input
                type="text"
                placeholder="0.00"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="text-3xl font-bold h-14 pl-10 text-center border-2 focus:border-[#34ae7c]"
              />
            </div>
            
            {/* Quick Amount Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-3">
              {quickAmounts.map((qty) => (
                <Button
                  key={qty}
                  variant="outline"
                  size="sm"
                  onClick={() => setExactAmount(qty)}
                  className="text-xs"
                >
                  R{qty}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => addQuickAmount(10)}
                className="flex-1"
              >
                <Plus className="w-3 h-3 mr-1" /> R10
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const current = parseFloat(amount) || 0;
                  if (current >= 10) {
                    setAmount((current - 10).toFixed(2));
                  }
                }}
                className="flex-1"
              >
                <Minus className="w-3 h-3 mr-1" /> R10
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method Selection */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === method.id
                        ? "border-[#34ae7c] bg-[#34ae7c]/10"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${paymentMethod === method.id ? "text-[#34ae7c]" : method.color}`} />
                    <span className={`text-xs font-medium ${paymentMethod === method.id ? "text-[#34ae7c]" : ""}`}>
                      {method.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === "mobile" && (
              <div className="mt-4">
                <Label className="text-xs text-gray-600">Select Provider</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choose mobile payment provider" />
                  </SelectTrigger>
                  <SelectContent>
                    {mobileProviders.map((provider) => (
                      <SelectItem key={provider} value={provider.toLowerCase()}>
                        {provider}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Customer Details (Optional) */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Customer Details (Optional)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-xs text-gray-600">Customer Name</Label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Enter customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs text-gray-600">Phone / WhatsApp</Label>
              <div className="relative mt-1">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="e.g. 0821234567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="pl-10"
                />
              </div>
              <p className="text-[10px] text-gray-500 mt-1">For sending digital receipt</p>
            </div>
          </CardContent>
        </Card>

        {/* Reference & Notes */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Additional Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-xs text-gray-600">Reference / Invoice #</Label>
              <div className="relative mt-1">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="e.g. INV-001"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs text-gray-600">Description / Notes</Label>
              <Textarea
                placeholder="What is this payment for?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 text-sm"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <div className="max-w-lg mx-auto">
          <Button
            onClick={handleProcessPayment}
            className="w-full h-12 bg-gradient-to-r from-[#34ae7c] to-[#3db571] hover:opacity-90 text-white font-semibold"
            disabled={!amount || parseFloat(amount) <= 0}
          >
            {paymentMethod === "qr" ? "Generate QR Code" : `Process Payment${amount ? ` - R${parseFloat(amount).toFixed(2)}` : ""}`}
          </Button>
        </div>
      </div>

      {/* QR Code Display Modal */}
      <Dialog open={showQRDisplay} onOpenChange={setShowQRDisplay}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">Scan to Pay</DialogTitle>
            <DialogDescription className="text-center">
              Customer scans this QR code with their banking app
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center py-4">
            {/* Simulated QR Code */}
            <div className="w-48 h-48 bg-white border-2 rounded-lg flex items-center justify-center mb-4">
              <div className="grid grid-cols-8 gap-0.5 p-2">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 ${Math.random() > 0.5 ? "bg-black" : "bg-white"}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-2xl font-bold text-[#34ae7c]">R{parseFloat(amount || "0").toFixed(2)}</p>
            <p className="text-sm text-gray-500 mt-1">Waiting for payment...</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Payment polling active
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowQRDisplay(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleConfirmPayment} className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90">
              Payment Received
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="sr-only">Payment Successful</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold mb-1">Payment Successful!</h2>
            <p className="text-3xl font-bold text-[#34ae7c] my-2">R{parseFloat(amount || "0").toFixed(2)}</p>
            {paymentMethod && (
              <p className="text-sm text-gray-500 capitalize">{paymentMethod.replace("-", " ")} payment</p>
            )}
            {customerPhone && (
              <p className="text-xs text-gray-400 mt-2">Receipt sent via WhatsApp</p>
            )}
          </div>
          <div className="space-y-2">
            <Button
              onClick={resetForm}
              className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
            >
              New Payment
            </Button>
            <Button variant="outline" onClick={() => setShowSuccess(false)} className="w-full">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
