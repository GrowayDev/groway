"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import {
  Search, ArrowRight, Clock, Shield, Check, ChevronRight, AlertCircle,
  Building2, Smartphone, Banknote, Send, Globe, Info, Star, Zap,
  RefreshCw, TrendingUp, Filter
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const formatCurrency = (amount: number) => `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const formatFCurrency = (amount: number, currency: string) => `${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;

// Popular destinations for SA remittance (SARB regulated corridors)
const destinations = [
  { code: "NG", name: "Nigeria", currency: "NGN", flag: "🇳🇬", timezone: "WAT" },
  { code: "ZW", name: "Zimbabwe", currency: "USD", flag: "🇿🇼", timezone: "CAT" },
  { code: "MZ", name: "Mozambique", currency: "MZN", flag: "🇲🇿", timezone: "CAT" },
  { code: "KE", name: "Kenya", currency: "KES", flag: "🇰🇪", timezone: "EAT" },
  { code: "GH", name: "Ghana", currency: "GHS", flag: "🇬🇭", timezone: "GMT" },
  { code: "UG", name: "Uganda", currency: "UGX", flag: "🇺🇬", timezone: "EAT" },
  { code: "TZ", name: "Tanzania", currency: "TZS", flag: "🇹🇿", timezone: "EAT" },
  { code: "MW", name: "Malawi", currency: "MWK", flag: "🇲🇼", timezone: "CAT" },
  { code: "ZM", name: "Zambia", currency: "ZMW", flag: "🇿🇲", timezone: "CAT" },
  { code: "CD", name: "DRC", currency: "CDF", flag: "🇨🇩", timezone: "WAT" },
  { code: "IN", name: "India", currency: "INR", flag: "🇮🇳", timezone: "IST" },
  { code: "CN", name: "China", currency: "CNY", flag: "🇨🇳", timezone: "CST" },
  { code: "PK", name: "Pakistan", currency: "PKR", flag: "🇵🇰", timezone: "PKT" },
  { code: "BD", name: "Bangladesh", currency: "BDT", flag: "🇧🇩", timezone: "BST" },
];

// Delivery methods
type DeliveryMethod = "bank" | "mobile_money" | "cash_pickup" | "wallet";

interface DeliveryOption {
  id: DeliveryMethod;
  name: string;
  icon: React.ElementType;
  description: string;
}

const deliveryOptions: DeliveryOption[] = [
  { id: "bank", name: "Bank Deposit", icon: Building2, description: "Direct to bank account" },
  { id: "mobile_money", name: "Mobile Money", icon: Smartphone, description: "M-Pesa, MTN, etc." },
  { id: "cash_pickup", name: "Cash Pickup", icon: Banknote, description: "Collect at agent location" },
  { id: "wallet", name: "Digital Wallet", icon: Globe, description: "Crypto/USDC wallet" },
];

// Provider configuration - SARB regulated
interface Provider {
  id: string;
  name: string;
  logo: string;
  rating: number;
  color: string;
  bgColor: string;
  type: "traditional" | "fintech" | "crypto";
  sarbLicense: string;
  features: string[];
}

const providers: Provider[] = [
  {
    id: "chipper",
    name: "Chipper Cash",
    logo: "💸",
    rating: 4.8,
    color: "text-green-600",
    bgColor: "bg-green-500/20",
    type: "fintech",
    sarbLicense: "FSP 49684",
    features: ["Instant Transfer", "Low Fees", "Mobile Money"],
  },
  {
    id: "aza",
    name: "AZA Finance",
    logo: "🏦",
    rating: 4.6,
    color: "text-blue-600",
    bgColor: "bg-blue-500/20",
    type: "traditional",
    sarbLicense: "FSP 45219",
    features: ["Bank Transfers", "Competitive Rates", "Multi-Currency"],
  },
  {
    id: "terrapay",
    name: "TerraPay",
    logo: "🌍",
    rating: 4.5,
    color: "text-orange-600",
    bgColor: "bg-orange-500/20",
    type: "fintech",
    sarbLicense: "FSP 50123",
    features: ["Mobile Money", "Cash Pickup", "Global Coverage"],
  },
  {
    id: "worldremit",
    name: "WorldRemit",
    logo: "🌎",
    rating: 4.7,
    color: "text-purple-600",
    bgColor: "bg-purple-500/20",
    type: "traditional",
    sarbLicense: "FSP 46871",
    features: ["Bank Transfer", "Mobile Money", "Cash Pickup"],
  },
];

// SARB-compliant stablecoin providers
const stablecoinProviders = [
  {
    id: "circle_usdc",
    name: "USDC (Circle)",
    logo: "🔵",
    rating: 4.9,
    color: "text-blue-400",
    bgColor: "bg-blue-500/20",
    token: "USDC",
    issuer: "Circle Internet Financial",
    sarbStatus: "Approved Stablecoin",
    settlementNetwork: "Ethereum/Polygon/Solana",
  },
  {
    id: "tether_usdt",
    name: "USDT (Tether)",
    logo: "🟢",
    rating: 4.7,
    color: "text-green-400",
    bgColor: "bg-green-500/20",
    token: "USDT",
    issuer: "Tether Limited",
    sarbStatus: "Approved Stablecoin",
    settlementNetwork: "Tron/Ethereum",
  },
];

type Step = "amount" | "destination" | "compare" | "recipient" | "confirm" | "success";

export default function MoneyTransferPage() {
  const [step, setStep] = useState<Step>("amount");
  const [amount, setAmount] = useState("");
  const [destination, setDestination] = useState<typeof destinations[0] | null>(null);
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryMethod>("bank");
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [recipientName, setRecipientName] = useState("");
  const [recipientAccount, setRecipientAccount] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoadingRates, setIsLoadingRates] = useState(false);
  const [lastRateUpdate, setLastRateUpdate] = useState<Date | null>(null);

  // Simulated FX rates (would come from XE, Oanda APIs in production)
  const [rates, setRates] = useState<Record<string, { rate: number; fee: number; deliveryTime: string }>>({});

  // Base FX rates - defined before useEffect
  const getBaseRate = useCallback((currency: string): number => {
    const baseRates: Record<string, number> = {
      NGN: 1850, GHS: 12.5, KES: 125, UGX: 3600, TZS: 280, MWK: 480, ZMW: 2.8, 
      MZN: 5.8, CDF: 52, ZWL: 35, INR: 4.5, CNY: 0.78, PKR: 38, BDT: 13,
    };
    return baseRates[currency] || 1;
  }, []);

  const filteredDestinations = useMemo(() => {
    if (!searchQuery) return destinations;
    return destinations.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Generate rates when destination changes
  useEffect(() => {
    if (destination && amount) {
      setIsLoadingRates(true);
      // Simulate API call to FX aggregators
      setTimeout(() => {
        const baseRate = getBaseRate(destination.currency);
        setRates({
          chipper: { rate: baseRate * 1.001, fee: parseFloat(amount) > 5000 ? 0 : 25, deliveryTime: "Instant - 5 mins" },
          aza: { rate: baseRate * 0.998, fee: parseFloat(amount) * 0.01, deliveryTime: "Same day" },
          terrapay: { rate: baseRate * 0.995, fee: parseFloat(amount) * 0.015, deliveryTime: "1-24 hours" },
          worldremit: { rate: baseRate * 0.992, fee: 49 + parseFloat(amount) * 0.005, deliveryTime: "Instant - 2 hours" },
        });
        setLastRateUpdate(new Date());
        setIsLoadingRates(false);
      }, 1500);
    }
  }, [destination, amount, getBaseRate]);

  const sendAmount = parseFloat(amount) || 0;
  const providerRate = selectedProvider ? rates[selectedProvider] : null;
  const receiveAmount = providerRate ? sendAmount * providerRate.rate - providerRate.fee : 0;
  const totalFee = providerRate?.fee || 0;
  const totalZAR = sendAmount + totalFee;

  // Calculate best rate
  const bestRate = useMemo(() => {
    if (!rates || Object.keys(rates).length === 0) return null;
    let best = { provider: "", receiveAmount: 0 };
    Object.entries(rates).forEach(([provider, data]) => {
      const receive = sendAmount * data.rate - data.fee;
      if (receive > best.receiveAmount) {
        best = { provider, receiveAmount: receive };
      }
    });
    return best;
  }, [rates, sendAmount]);

  // Amount Step
  if (step === "amount") {
    return (
      <PageLayout mode="merchant">
        <Header title="International Transfer" />
        <div className="py-6 px-4 space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold">Send Money Abroad</h2>
            <p className="text-muted-foreground text-sm mt-1">Compare rates from SARB-licensed providers</p>
          </div>

          <div className="bg-secondary rounded-2xl p-4 space-y-4">
            <label className="text-sm font-medium">Amount to Send (ZAR)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">R</span>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="pl-12 h-16 text-3xl font-bold bg-background border-0"
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              {[500, 1000, 2000, 5000, 10000].map((val) => (
                <button
                  key={val}
                  onClick={() => setAmount(val.toString())}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                    amount === val.toString() ? "gradient-card text-white" : "bg-tertiary hover:bg-primary/20"
                  )}
                >
                  R{val.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-tertiary rounded-xl p-4 flex items-start gap-3">
            <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">SARB Regulated</p>
              All providers are licensed by the South African Reserve Bank. Your transfers are protected.
            </div>
          </div>

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            disabled={!amount || parseFloat(amount) < 100}
            onClick={() => setStep("destination")}
          >
            Continue <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Destination Step
  if (step === "destination") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("amount")} title="Select Destination" />
        <div className="py-4 px-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 bg-secondary border-0"
            />
          </div>

          <div className="space-y-2">
            {filteredDestinations.map((dest) => (
              <button
                key={dest.code}
                onClick={() => { setDestination(dest); setStep("compare"); }}
                className="w-full p-4 rounded-xl bg-secondary flex items-center gap-4 transition-all hover:bg-tertiary active:scale-[0.98]"
              >
                <span className="text-3xl">{dest.flag}</span>
                <div className="flex-1 text-left">
                  <p className="font-semibold">{dest.name}</p>
                  <p className="text-sm text-muted-foreground">Receive in {dest.currency} • {dest.timezone}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </PageLayout>
    );
  }

  // Compare Rates Step - Shows ALL providers simultaneously
  if (step === "compare" && destination) {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("destination")} title="Compare Rates" />
        <div className="py-4 px-4 space-y-4">
          {/* Summary */}
          <div className="bg-secondary rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">You Send</p>
                <p className="text-2xl font-bold">R{sendAmount.toLocaleString()}</p>
              </div>
              <ArrowRight className="w-6 h-6 text-muted-foreground" />
              <div className="text-right">
                <p className="text-sm text-muted-foreground">To</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <span className="text-2xl">{destination.flag}</span>
                  {destination.name}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Method Selection */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {deliveryOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedDelivery(option.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    selectedDelivery === option.id ? "gradient-card text-white" : "bg-secondary text-muted-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {option.name}
                </button>
              );
            })}
          </div>

          {/* Loading State */}
          {isLoadingRates && (
            <div className="flex items-center justify-center py-8">
              <RefreshCw className="w-6 h-6 text-primary animate-spin mr-2" />
              <span className="text-muted-foreground">Fetching live rates...</span>
            </div>
          )}

          {/* All Providers Comparison */}
          {!isLoadingRates && Object.keys(rates).length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">All Providers</h3>
                <button 
                  onClick={() => setLastRateUpdate(new Date())}
                  className="text-xs text-primary flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Refresh rates
                </button>
              </div>

              {/* Traditional/Fintech Providers */}
              {providers.map((provider) => {
                const rate = rates[provider.id];
                if (!rate) return null;
                const receive = sendAmount * rate.rate - rate.fee;
                const isBest = bestRate?.provider === provider.id;
                const isSelected = selectedProvider === provider.id;

                return (
                  <button
                    key={provider.id}
                    onClick={() => setSelectedProvider(provider.id)}
                    className={cn(
                      "w-full p-4 rounded-xl border-2 transition-all text-left",
                      isSelected ? "border-primary bg-primary/10" : "border-border bg-secondary hover:bg-tertiary"
                    )}
                  >
                    {isBest && (
                      <div className="flex items-center gap-1 text-xs text-green-500 mb-2">
                        <Star className="w-3 h-3 fill-green-500" />
                        <span className="font-semibold">Best Rate</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl", provider.bgColor)}>
                        {provider.logo}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{provider.name}</p>
                        <div className="flex items-center gap-2">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span className="text-xs text-muted-foreground">{provider.rating}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-green-600">{provider.sarbLicense}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">{formatFCurrency(receive, destination.currency)}</p>
                        <p className="text-xs text-muted-foreground">Recipient gets</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Rate: 1 ZAR = {rate.rate.toFixed(4)} {destination.currency}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {rate.deliveryTime}
                      </div>
                      <div className="flex items-center gap-1">
                        Fee: {formatCurrency(rate.fee)}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <div className="flex flex-wrap gap-1">
                          {provider.features.map((feature, i) => (
                            <span key={i} className="px-2 py-1 bg-tertiary rounded text-xs">{feature}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}

              {/* Stablecoin Section */}
              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-semibold">Stablecoin Transfer</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400">SARB Approved</span>
                </div>
                
                {stablecoinProviders.map((provider) => {
                  const usdAmount = sendAmount / 18.50; // ZAR to USD
                  const isSelected = selectedProvider === provider.id;

                  return (
                    <button
                      key={provider.id}
                      onClick={() => setSelectedProvider(provider.id)}
                      className={cn(
                        "w-full p-4 rounded-xl border-2 transition-all text-left mb-2",
                        isSelected ? "border-cyan-400 bg-cyan-500/10" : "border-border bg-secondary hover:bg-tertiary"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-2xl">
                          {provider.logo}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{provider.name}</p>
                          <div className="flex items-center gap-2">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span className="text-xs text-muted-foreground">{provider.rating}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-cyan-400">{provider.sarbStatus}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-cyan-400">${usdAmount.toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground">~0.1% fee</p>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>Settlement: {provider.settlementNetwork}</span>
                        <span>•</span>
                        <span>Instant delivery</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Last Updated */}
          {lastRateUpdate && (
            <p className="text-xs text-center text-muted-foreground">
              Rates updated: {lastRateUpdate.toLocaleTimeString()}
            </p>
          )}

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            disabled={!selectedProvider}
            onClick={() => setStep("recipient")}
          >
            Continue with {providers.find(p => p.id === selectedProvider)?.name || stablecoinProviders.find(p => p.id === selectedProvider)?.name || "Selected Provider"}
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Recipient Step
  if (step === "recipient") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("compare")} title="Recipient Details" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-secondary rounded-2xl p-4 text-center">
            <p className="text-sm text-muted-foreground">Sending to</p>
            <p className="text-xl font-bold">{destination?.flag} {destination?.name}</p>
            <p className="text-primary font-semibold mt-1">{formatFCurrency(receiveAmount, destination?.currency || "USD")}</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Recipient Full Name</label>
              <Input
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="As it appears on their ID"
                className="h-12 bg-secondary border-0"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">
                {selectedDelivery === "bank" && "Bank Account Number"}
                {selectedDelivery === "mobile_money" && "Mobile Money Number"}
                {selectedDelivery === "cash_pickup" && "ID Number"}
                {selectedDelivery === "wallet" && "Wallet Address"}
              </label>
              <Input
                value={recipientAccount}
                onChange={(e) => setRecipientAccount(e.target.value)}
                placeholder={
                  selectedDelivery === "bank" ? "Account number" :
                  selectedDelivery === "mobile_money" ? "+234 xxx xxx xxxx" :
                  selectedDelivery === "wallet" ? "0x..." : "ID Number"
                }
                className="h-12 bg-secondary border-0"
              />
            </div>

            {selectedDelivery === "bank" && (
              <div>
                <label className="text-sm font-medium mb-1.5 block">Bank Name</label>
                <Input placeholder="Select or enter bank name" className="h-12 bg-secondary border-0" />
              </div>
            )}
          </div>

          <div className="bg-tertiary rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Important</p>
              Ensure all details match the recipient's official documents to avoid delays.
            </div>
          </div>

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            disabled={!recipientName || !recipientAccount}
            onClick={() => setStep("confirm")}
          >
            Continue
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Confirm Step
  if (step === "confirm") {
    const provider = providers.find(p => p.id === selectedProvider) || stablecoinProviders.find(p => p.id === selectedProvider);
    
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("recipient")} title="Confirm Transfer" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">You Send</span>
              <span className="font-semibold">R{sendAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fee</span>
              <span className="font-semibold">{formatCurrency(totalFee)}</span>
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex justify-between">
                <span className="font-medium">Total</span>
                <span className="font-bold text-lg text-primary">{formatCurrency(totalZAR)}</span>
              </div>
            </div>
          </div>

          <div className="bg-secondary rounded-2xl p-4 space-y-3">
            <h3 className="font-semibold">Recipient</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span>{recipientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{selectedDelivery === "wallet" ? "Wallet" : "Account"}</span>
                <span className="font-mono text-xs">{recipientAccount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Destination</span>
                <span>{destination?.flag} {destination?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Receives</span>
                <span className="font-semibold text-primary">{formatFCurrency(receiveAmount, destination?.currency || "USD")}</span>
              </div>
            </div>
          </div>

          <div className="bg-secondary rounded-2xl p-4 space-y-2">
            <h3 className="font-semibold">Provider</h3>
            <div className="flex items-center gap-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl", provider?.bgColor)}>
                {provider?.logo}
              </div>
              <div>
                <p className="font-medium">{provider?.name}</p>
                <p className="text-xs text-muted-foreground">{provider?.sarbLicense || provider?.sarbStatus}</p>
              </div>
            </div>
          </div>

          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 text-green-600 mb-2">
              <Shield className="w-5 h-5" />
              <span className="font-medium">Protected Transfer</span>
            </div>
            <p className="text-xs text-muted-foreground">
              This transfer is regulated by the South African Reserve Bank and protected under the Financial Sector Regulation Act.
            </p>
          </div>

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            onClick={() => setStep("success")}
          >
            <Send className="w-5 h-5 mr-2" />
            Send {formatCurrency(totalZAR)}
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Success Step
  if (step === "success") {
    return (
      <PageLayout mode="merchant">
        <Header title="Transfer Complete" />
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="w-20 h-20 rounded-full gradient-card flex items-center justify-center mb-6 pulse-glow">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Transfer Sent!</h2>
          <p className="text-muted-foreground text-center mb-6">
            R{sendAmount.toLocaleString()} is on its way to {recipientName}
          </p>

          <div className="w-full max-w-sm bg-secondary rounded-2xl p-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span className="font-mono">GRO{Date.now().toString().slice(-8)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Recipient receives</span>
              <span className="font-semibold text-primary">{formatFCurrency(receiveAmount, destination?.currency || "USD")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Expected delivery</span>
              <span>{rates[selectedProvider || ""]?.deliveryTime || "Instant"}</span>
            </div>
          </div>

          <Button
            className="w-full max-w-sm mt-6 h-14 gradient-card"
            onClick={() => {
              setStep("amount");
              setAmount("");
              setDestination(null);
              setSelectedProvider(null);
              setSelectedDelivery("bank");
              setRecipientName("");
              setRecipientAccount("");
              setRates({});
            }}
          >
            New Transfer
          </Button>
        </div>
      </PageLayout>
    );
  }

  return null;
}
