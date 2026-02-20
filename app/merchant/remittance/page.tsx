"use client";

import { useState } from "react";
import {
  Send, ArrowRight, Globe, Clock, Shield, AlertTriangle,
  Check, ChevronDown, Search, History, X, Info
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// SA Remittance corridors
const corridors = [
  { code: "ZW", country: "Zimbabwe", flag: "🇿🇼", currency: "USD", rate: 1.0, fee: 45, avgTime: "10 min", popular: true },
  { code: "NG", country: "Nigeria", flag: "🇳🇬", currency: "NGN", rate: 475.5, fee: 65, avgTime: "15 min", popular: true },
  { code: "KE", country: "Kenya", flag: "🇰🇪", currency: "KES", rate: 18.85, fee: 55, avgTime: "10 min", popular: true },
  { code: "MZ", country: "Mozambique", flag: "🇲🇿", currency: "MZN", rate: 5.65, fee: 35, avgTime: "20 min", popular: false },
  { code: "GH", country: "Ghana", flag: "🇬🇭", currency: "GHS", rate: 12.4, fee: 60, avgTime: "15 min", popular: false },
  { code: "ZW2", country: "Malawi", flag: "🇲🇼", currency: "MWK", rate: 1725, fee: 40, avgTime: "20 min", popular: false },
  { code: "ZM", country: "Zambia", flag: "🇿🇲", currency: "ZMW", rate: 26.8, fee: 45, avgTime: "15 min", popular: false },
  { code: "CD", country: "DRC", flag: "🇨🇩", currency: "CDF", rate: 2850, fee: 55, avgTime: "25 min", popular: false },
];

const recentTransfers = [
  { id: "TRX001", recipient: "Tendai Moyo", country: "Zimbabwe", amount: 2500, currency: "USD", status: "completed", date: "2024-01-15" },
  { id: "TRX002", recipient: "Emeka Okonkwo", country: "Nigeria", amount: 15000, currency: "NGN", status: "completed", date: "2024-01-14" },
  { id: "TRX003", recipient: "Wanjiku Kamau", country: "Kenya", amount: 850, currency: "KES", status: "pending", date: "2024-01-14" },
];

const savedRecipients = [
  { id: "1", name: "Tendai Moyo", country: "Zimbabwe", phone: "+263 77 123 4567", bank: "EcoCash" },
  { id: "2", name: "Emeka Okonkwo", country: "Nigeria", phone: "+234 80 123 45678", bank: "GTBank" },
  { id: "3", name: "Wanjiku Kamau", country: "Kenya", phone: "+254 71 123 4567", bank: "M-Pesa" },
];

export default function RemittancePage() {
  const [step, setStep] = useState(1);
  const [selectedCorridor, setSelectedCorridor] = useState<typeof corridors[0] | null>(null);
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState<typeof savedRecipients[0] | null>(null);
  const [showCorridorSelector, setShowCorridorSelector] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCorridors = corridors.filter(c =>
    c.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateReceiveAmount = () => {
    if (!selectedCorridor || !amount) return 0;
    const sendAmount = parseFloat(amount);
    const receiveAmount = (sendAmount - selectedCorridor.fee) * selectedCorridor.rate;
    return receiveAmount.toFixed(2);
  };

  const handleSend = () => {
    if (step === 1 && selectedCorridor && amount) {
      setStep(2);
    } else if (step === 2 && recipient) {
      setStep(3);
    } else if (step === 3) {
      // Simulate transfer
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setStep(1);
        setAmount("");
        setSelectedCorridor(null);
        setRecipient(null);
      }, 3000);
    }
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="International Transfers" />

      <div className="py-3 px-3 space-y-3">
        {/* AML Compliance Notice */}
        <div className="bg-primary/10 rounded-xl p-3 flex items-start gap-2">
          <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-primary">FSCA Regulated</p>
            <p className="text-[10px] text-muted-foreground">Licensed money remittance services. AML/CFT compliant.</p>
          </div>
        </div>

        {/* Corridor Selection */}
        <div className="bg-secondary rounded-xl p-3">
          <label className="text-xs text-muted-foreground mb-2 block">Send to Country</label>
          <button
            onClick={() => setShowCorridorSelector(true)}
            className="w-full flex items-center justify-between p-3 bg-tertiary rounded-xl"
          >
            {selectedCorridor ? (
              <div className="flex items-center gap-3">
                <span className="text-2xl">{selectedCorridor.flag}</span>
                <div className="text-left">
                  <p className="font-medium text-sm">{selectedCorridor.country}</p>
                  <p className="text-xs text-muted-foreground">1 ZAR = {selectedCorridor.rate} {selectedCorridor.currency}</p>
                </div>
              </div>
            ) : (
              <span className="text-muted-foreground text-sm">Select destination country</span>
            )}
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Amount Input */}
        {selectedCorridor && (
          <div className="bg-secondary rounded-xl p-3 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs text-muted-foreground">Amount to Send</label>
              <span className="text-xs text-primary">Balance: R 45,000</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-muted-foreground">R</span>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="text-2xl font-bold h-12 border-0 bg-transparent p-0 focus-visible:ring-0"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {[500, 1000, 2500, 5000].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset.toString())}
                  className="px-3 py-1.5 bg-tertiary rounded-full text-xs font-medium whitespace-nowrap"
                >
                  R {preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Transfer Summary */}
        {selectedCorridor && amount && (
          <div className="bg-secondary rounded-xl p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Send Amount</span>
              <span>R {parseFloat(amount).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Transfer Fee</span>
              <span className="text-red-400">-R {selectedCorridor.fee}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Exchange Rate</span>
              <span>1 ZAR = {selectedCorridor.rate} {selectedCorridor.currency}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between font-semibold">
              <span>Recipient Gets</span>
              <span className="text-primary">
                {calculateReceiveAmount()} {selectedCorridor.currency}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>Estimated arrival: {selectedCorridor.avgTime}</span>
            </div>
          </div>
        )}

        {/* Recipient Selection (Step 2) */}
        {step >= 2 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Select Recipient</h3>
            <div className="space-y-2">
              {savedRecipients.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRecipient(r)}
                  className={cn(
                    "w-full bg-secondary rounded-xl p-3 flex items-center gap-3 transition-all",
                    recipient?.id === r.id && "ring-2 ring-primary"
                  )}
                >
                  <div className="w-10 h-10 rounded-full gradient-card flex items-center justify-center">
                    <span className="font-bold text-white text-sm">{r.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-sm">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.bank} • {r.phone}</p>
                  </div>
                  <span className="text-lg">
                    {corridors.find(c => c.country === r.country)?.flag}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation (Step 3) */}
        {step === 3 && selectedCorridor && amount && recipient && (
          <div className="bg-secondary rounded-xl p-4 space-y-3">
            <h3 className="font-semibold text-center">Confirm Transfer</h3>
            <div className="flex items-center justify-center gap-4 py-4">
              <div className="text-center">
                <p className="text-2xl font-bold">R {parseFloat(amount).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">You Send</p>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{calculateReceiveAmount()}</p>
                <p className="text-xs text-muted-foreground">{selectedCorridor.currency} to {recipient.name}</p>
              </div>
            </div>
            <div className="bg-tertiary rounded-lg p-3 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Recipient</span>
                <span>{recipient.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bank/Mobile</span>
                <span>{recipient.bank}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone</span>
                <span>{recipient.phone}</span>
              </div>
            </div>
          </div>
        )}

        {/* Send Button */}
        {selectedCorridor && amount && (
          <Button
            className="w-full gradient-card h-12"
            disabled={step === 2 && !recipient}
            onClick={handleSend}
          >
            <Send className="w-4 h-4 mr-2" />
            {step === 1 ? "Continue" : step === 2 ? "Continue" : "Send Money"}
          </Button>
        )}

        {/* Recent Transfers */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Recent Transfers</h3>
            <button className="text-xs text-primary">View All</button>
          </div>
          {recentTransfers.map((transfer) => (
            <div key={transfer.id} className="bg-secondary rounded-xl p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-card flex items-center justify-center">
                  <span className="font-bold text-white text-sm">{transfer.recipient.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{transfer.recipient}</p>
                  <p className="text-xs text-muted-foreground">{transfer.country}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">
                    {transfer.currency === "USD" && "$"}
                    {transfer.amount.toLocaleString()} {transfer.currency}
                  </p>
                  <div className={cn(
                    "flex items-center justify-end gap-1 text-[10px]",
                    transfer.status === "completed" ? "text-success" : "text-warning"
                  )}>
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      transfer.status === "completed" ? "bg-success" : "bg-warning"
                    )} />
                    {transfer.status === "completed" ? "Completed" : "Processing"}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance Info */}
        <div className="bg-tertiary rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-muted-foreground" />
            <h4 className="text-xs font-medium">Important Information</h4>
          </div>
          <ul className="text-[10px] text-muted-foreground space-y-1">
            <li>• Daily limit: R25,000 per transaction</li>
            <li>• Monthly limit: R100,000</li>
            <li>• FICA verification required for amounts over R5,000</li>
            <li>• OFAC/UN sanctions screening applied</li>
          </ul>
        </div>

        {/* Partner Logos */}
        <div className="bg-secondary rounded-xl p-3">
          <p className="text-xs text-muted-foreground text-center mb-2">Powered by</p>
          <div className="flex items-center justify-center gap-4">
            <div className="bg-tertiary rounded px-3 py-1.5 text-xs font-medium">WorldRemit</div>
            <div className="bg-tertiary rounded px-3 py-1.5 text-xs font-medium">MoneyGram</div>
          </div>
        </div>
      </div>

      {/* Corridor Selector Modal */}
      {showCorridorSelector && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Select Country</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowCorridorSelector(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search country..."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="overflow-y-auto max-h-[60vh] p-3 space-y-2">
              {filteredCorridors.map((corridor) => (
                <button
                  key={corridor.code}
                  onClick={() => {
                    setSelectedCorridor(corridor);
                    setShowCorridorSelector(false);
                    setSearchQuery("");
                  }}
                  className="w-full bg-secondary rounded-xl p-3 flex items-center gap-3"
                >
                  <span className="text-2xl">{corridor.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{corridor.country}</p>
                      {corridor.popular && (
                        <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] rounded">Popular</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      1 ZAR = {corridor.rate} {corridor.currency} • Fee: R{corridor.fee}
                    </p>
                  </div>
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{corridor.avgTime}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-2xl p-6 max-w-sm w-full text-center">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-success" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Transfer Successful!</h3>
            <p className="text-sm text-muted-foreground mb-4">
              R {amount} sent to {recipient?.name}
            </p>
            <p className="text-xs text-muted-foreground">
              Transaction ID: TRX{Date.now().toString().slice(-8)}
            </p>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
