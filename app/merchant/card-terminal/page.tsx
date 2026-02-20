"use client";

import { useState } from "react";
import {
  CreditCard, Bluetooth, Wifi, Usb, Check, X, ChevronRight,
  Smartphone, Nfc, AlertTriangle, Clock, DollarSign, RefreshCw,
  Settings, Power, Signal
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const supportedTerminals = [
  {
    id: "yoco",
    name: "Yoco Pro",
    logo: "Y",
    connectionTypes: ["bluetooth", "wifi"],
    features: ["Contactless", "Chip & PIN", "Magstripe"],
    color: "#00D4AA"
  },
  {
    id: "ikhokha",
    name: "iKhokha iKredo",
    logo: "iK",
    connectionTypes: ["bluetooth", "usb"],
    features: ["Contactless", "Chip & PIN"],
    color: "#FF6B00"
  },
  {
    id: "payfast",
    name: "PayFast Terminal",
    logo: "PF",
    connectionTypes: ["wifi"],
    features: ["Contactless", "Chip & PIN", "Magstripe"],
    color: "#00A8E8"
  },
];

const recentTransactions = [
  { id: "TXN001", amount: 450, type: "contactless", last4: "4532", time: "10:32 AM", status: "approved" },
  { id: "TXN002", amount: 1250, type: "chip_pin", last4: "8891", time: "10:15 AM", status: "approved" },
  { id: "TXN003", amount: 89, type: "contactless", last4: "2245", time: "09:58 AM", status: "approved" },
  { id: "TXN004", amount: 320, type: "magstripe", last4: "7763", time: "09:42 AM", status: "declined" },
];

export default function CardTerminalPage() {
  const [selectedTerminal, setSelectedTerminal] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<"disconnected" | "connecting" | "connected">("disconnected");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentStep, setPaymentStep] = useState<"amount" | "processing" | "result">("amount");
  const [paymentResult, setPaymentResult] = useState<"approved" | "declined" | null>(null);

  const getConnectionIcon = (type: string) => {
    switch (type) {
      case "bluetooth": return Bluetooth;
      case "wifi": return Wifi;
      case "usb": return Usb;
      default: return Signal;
    }
  };

  const handleConnect = () => {
    setConnectionStatus("connecting");
    setTimeout(() => {
      setConnectionStatus("connected");
    }, 2000);
  };

  const handlePayment = () => {
    if (!paymentAmount) return;
    setPaymentStep("processing");
    setTimeout(() => {
      const approved = Math.random() > 0.2; // 80% approval rate
      setPaymentResult(approved ? "approved" : "declined");
      setPaymentStep("result");
    }, 3000);
  };

  const resetPayment = () => {
    setPaymentAmount("");
    setPaymentStep("amount");
    setPaymentResult(null);
    setShowPaymentModal(false);
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Card Terminal" />

      <div className="py-3 px-3 space-y-3">
        {/* Connection Status */}
        <div className={cn(
          "rounded-xl p-4",
          connectionStatus === "connected" ? "bg-success/20" :
          connectionStatus === "connecting" ? "bg-warning/20" : "bg-secondary"
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center",
                connectionStatus === "connected" ? "bg-success/20" :
                connectionStatus === "connecting" ? "bg-warning/20" : "bg-tertiary"
              )}>
                {connectionStatus === "connected" ? (
                  <Check className="w-6 h-6 text-success" />
                ) : connectionStatus === "connecting" ? (
                  <RefreshCw className="w-6 h-6 text-warning animate-spin" />
                ) : (
                  <CreditCard className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
              <div>
                <p className="font-semibold">
                  {connectionStatus === "connected" ? "Terminal Connected" :
                   connectionStatus === "connecting" ? "Connecting..." : "No Terminal Connected"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {connectionStatus === "connected" ? "Ready to accept payments" :
                   connectionStatus === "connecting" ? "Please wait..." : "Select a terminal to connect"}
                </p>
              </div>
            </div>
            {connectionStatus === "connected" && (
              <button onClick={() => setConnectionStatus("disconnected")}>
                <Power className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        {/* Terminal Selection */}
        {connectionStatus === "disconnected" && (
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Select Terminal</h3>
            {supportedTerminals.map((terminal) => (
              <button
                key={terminal.id}
                onClick={() => setSelectedTerminal(terminal.id)}
                className={cn(
                  "w-full bg-secondary rounded-xl p-3 text-left transition-all",
                  selectedTerminal === terminal.id && "ring-2 ring-primary"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: terminal.color }}
                  >
                    {terminal.logo}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{terminal.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {terminal.connectionTypes.map((type) => {
                        const Icon = getConnectionIcon(type);
                        return (
                          <div key={type} className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Icon className="w-3 h-3" />
                            <span>{type}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </button>
            ))}

            <Button
              className="w-full gradient-card h-11 mt-3"
              disabled={!selectedTerminal}
              onClick={handleConnect}
            >
              <Bluetooth className="w-4 h-4 mr-2" />
              Connect Terminal
            </Button>
          </div>
        )}

        {/* Connected Terminal Actions */}
        {connectionStatus === "connected" && (
          <div className="space-y-3">
            {/* Quick Payment */}
            <div className="bg-secondary rounded-xl p-4">
              <h3 className="font-semibold text-sm mb-3">Accept Payment</h3>
              <div className="grid grid-cols-3 gap-2">
                {[100, 200, 500].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => {
                      setPaymentAmount(preset.toString());
                      setShowPaymentModal(true);
                    }}
                    className="p-3 bg-tertiary rounded-xl text-center"
                  >
                    <p className="font-bold text-sm">{formatCurrency(preset)}</p>
                  </button>
                ))}
              </div>
              <Button
                className="w-full gradient-card h-12 mt-3"
                onClick={() => setShowPaymentModal(true)}
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Enter Custom Amount
              </Button>
            </div>

            {/* Payment Methods */}
            <div className="bg-secondary rounded-xl p-3">
              <h3 className="font-semibold text-sm mb-2">Supported Methods</h3>
              <div className="flex gap-2">
                {[
                  { icon: Nfc, label: "Contactless" },
                  { icon: CreditCard, label: "Chip & PIN" },
                  { icon: Smartphone, label: "Magstripe" },
                ].map((method, index) => (
                  <div key={index} className="flex-1 bg-tertiary rounded-lg p-2 text-center">
                    <method.icon className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <p className="text-[10px]">{method.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recent Transactions */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Recent Transactions</h3>
            <button className="text-xs text-primary">View All</button>
          </div>
          {recentTransactions.map((txn) => (
            <div key={txn.id} className="bg-secondary rounded-xl p-3">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  txn.status === "approved" ? "bg-success/20" : "bg-error/20"
                )}>
                  {txn.status === "approved" ? (
                    <Check className="w-5 h-5 text-success" />
                  ) : (
                    <X className="w-5 h-5 text-error" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{formatCurrency(txn.amount)}</p>
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[10px]",
                      txn.status === "approved" ? "bg-success/20 text-success" : "bg-error/20 text-error"
                    )}>
                      {txn.status === "approved" ? "Approved" : "Declined"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    •••• {txn.last4} • {txn.type.replace("_", " ")} • {txn.time}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>

        {/* Terminal Info */}
        <div className="bg-tertiary rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-muted-foreground" />
            <h4 className="text-xs font-medium">Terminal Support</h4>
          </div>
          <p className="text-[10px] text-muted-foreground">
            Compatible with Yoco, iKhokha, and PayFast terminals. Contact support for device setup assistance.
          </p>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-2xl w-full max-w-sm overflow-hidden">
            {paymentStep === "amount" && (
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Enter Amount</h3>
                  <Button variant="ghost" size="icon" onClick={resetPayment}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <div className="text-center py-4">
                  <p className="text-xs text-muted-foreground mb-2">Amount (R)</p>
                  <Input
                    type="number"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    placeholder="0.00"
                    className="text-4xl font-bold text-center h-16 border-0 focus-visible:ring-0"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[100, 200, 500, 1000, 2000, 5000].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setPaymentAmount(preset.toString())}
                      className="p-2 bg-secondary rounded-lg text-sm font-medium"
                    >
                      R{preset}
                    </button>
                  ))}
                </div>
                <Button
                  className="w-full gradient-card h-12"
                  disabled={!paymentAmount || parseFloat(paymentAmount) <= 0}
                  onClick={handlePayment}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Start Transaction
                </Button>
              </div>
            )}

            {paymentStep === "processing" && (
              <div className="p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Nfc className="w-10 h-10 text-primary animate-pulse" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Present Card</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Tap, insert, or swipe card on terminal
                </p>
                <p className="text-3xl font-bold">{formatCurrency(parseFloat(paymentAmount))}</p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">Waiting for card...</span>
                </div>
              </div>
            )}

            {paymentStep === "result" && (
              <div className="p-8 text-center">
                <div className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4",
                  paymentResult === "approved" ? "bg-success/20" : "bg-error/20"
                )}>
                  {paymentResult === "approved" ? (
                    <Check className="w-10 h-10 text-success" />
                  ) : (
                    <X className="w-10 h-10 text-error" />
                  )}
                </div>
                <h3 className={cn(
                  "font-semibold text-lg mb-2",
                  paymentResult === "approved" ? "text-success" : "text-error"
                )}>
                  {paymentResult === "approved" ? "Payment Approved" : "Payment Declined"}
                </h3>
                <p className="text-3xl font-bold mb-2">{formatCurrency(parseFloat(paymentAmount))}</p>
                {paymentResult === "approved" && (
                  <p className="text-xs text-muted-foreground">Auth Code: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                )}
                <Button
                  className={cn("w-full mt-6 h-12", paymentResult === "approved" ? "gradient-card" : "")}
                  variant={paymentResult === "declined" ? "outline" : "default"}
                  onClick={resetPayment}
                >
                  {paymentResult === "approved" ? "Done" : "Try Again"}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  );
}
