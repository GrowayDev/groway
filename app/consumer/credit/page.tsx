"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  CreditCard,
  TrendingUp,
  Calculator,
  ChevronRight,
  CheckCircle,
  Star,
  Search,
  Filter,
  Clock,
  Shield,
  Percent,
  Building2,
  Wallet,
  Briefcase,
  FileText,
  Truck,
  DollarSign,
  HandHeart,
  AlertTriangle,
  Users,
  Phone,
  Mail,
  MapPin,
  Info,
  X,
  RefreshCw,
  BarChart3,
  Zap,
  Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { useToast } from "@/hooks/use-toast";

// Loan Types
const personalLoanTypes = [
  { 
    id: "personal", 
    icon: Wallet, 
    label: "Personal Loan", 
    description: "Flexible loans up to R350,000",
    color: "#34ae7c",
    lenders: 12,
    maxAmount: 350000,
    minApr: 10.5
  },
  { 
    id: "payday", 
    icon: CreditCard, 
    label: "Payday Loan", 
    description: "Short-term up to R8,000",
    color: "#F59E0B",
    lenders: 15,
    maxAmount: 8000,
    minApr: 25
  },
  { 
    id: "consolidation", 
    icon: TrendingUp, 
    label: "Debt Consolidation", 
    description: "Combine debts, one payment",
    color: "#3db571",
    lenders: 8,
    maxAmount: 500000,
    minApr: 11
  },
  { 
    id: "vehicle", 
    icon: Truck, 
    label: "Vehicle Finance", 
    description: "Car & bike loans",
    color: "#8B5CF6",
    lenders: 10,
    maxAmount: 750000,
    minApr: 9.5
  },
];

const businessLoanTypes = [
  { 
    id: "term", 
    icon: Briefcase, 
    label: "Business Term Loan", 
    description: "Fixed repayments up to R5M",
    color: "#34ae7c",
    lenders: 6,
    maxAmount: 5000000,
    minApr: 12.5,
    requirements: { minAge: 12, minTurnover: 500000 }
  },
  { 
    id: "overdraft", 
    icon: DollarSign, 
    label: "Business Overdraft", 
    description: "Flexible credit line up to R2M",
    color: "#3db571",
    lenders: 5,
    maxAmount: 2000000,
    minApr: 14.0,
    requirements: { minAge: 6, minTurnover: 250000 }
  },
  { 
    id: "invoice", 
    icon: FileText, 
    label: "Invoice Financing", 
    description: "Up to 90% of invoice value",
    color: "#10B981",
    lenders: 4,
    maxAmount: 3000000,
    minApr: 8.5,
    requirements: { minAge: 3, minTurnover: 100000 }
  },
  { 
    id: "equipment", 
    icon: Truck, 
    label: "Equipment Finance", 
    description: "Asset-backed up to R10M",
    color: "#8B5CF6",
    lenders: 5,
    maxAmount: 10000000,
    minApr: 9.0,
    requirements: { minAge: 6, minTurnover: 200000 }
  },
  { 
    id: "mca", 
    icon: Zap, 
    label: "Merchant Cash Advance", 
    description: "Based on card sales",
    color: "#F59E0B",
    lenders: 3,
    maxAmount: 1500000,
    minApr: 18.0,
    requirements: { minAge: 6, minTurnover: 100000 }
  },
];

// Personal Lenders
const personalLenders = [
  { 
    name: "Discovery Personal Loans", 
    rating: 4.9, 
    minApr: 10.5, 
    maxApr: 22.5,
    maxAmount: 350000,
    minAmount: 5000,
    terms: ["12-84 months", "Vitality rewards", "Rate discount up to 2%"],
    approvalTime: "Same day",
    logo: "D",
    ncr: "NCRCP4892",
    features: ["No initiation fee", "Flexible repayment", "Online approval"]
  },
  { 
    name: "Standard Bank", 
    rating: 4.7, 
    minApr: 11.5, 
    maxApr: 24.5,
    maxAmount: 400000,
    minAmount: 3000,
    terms: ["6-72 months", "UCount rewards", "Flexible repayment"],
    approvalTime: "24 hours",
    logo: "SB",
    ncr: "NCRCP5",
    features: ["Existing customer discount", "Payment holiday option", "Branch support"]
  },
  { 
    name: "FNB Personal Loans", 
    rating: 4.6, 
    minApr: 11.0, 
    maxApr: 23.5,
    maxAmount: 300000,
    minAmount: 2000,
    terms: ["6-60 months", "eBucks rewards", "Online application"],
    approvalTime: "Same day",
    logo: "FNB",
    ncr: "NCRCP6",
    features: ["Instant payout", "No paperwork", "Mobile app"]
  },
  { 
    name: "Old Mutual Finance", 
    rating: 4.8, 
    minApr: 12.5, 
    maxApr: 25.5,
    maxAmount: 300000,
    minAmount: 5000,
    terms: ["12-84 months", "Green discount", "Rewards program"],
    approvalTime: "24 hours",
    logo: "OM",
    ncr: "NCRCP16397",
    features: ["Premium discounts", "Financial planning", "Insurance bundle"]
  },
  { 
    name: "Nedbank Personal Loan", 
    rating: 4.5, 
    minApr: 12.0, 
    maxApr: 24.0,
    maxAmount: 250000,
    minAmount: 2000,
    terms: ["6-72 months", "Greenbacks rewards", "Fixed rate"],
    approvalTime: "24 hours",
    logo: "N",
    ncr: "NCRCP16",
    features: ["Rate reduction", "Greenbacks earn", "Digital banking"]
  },
  { 
    name: "Capitec Credit", 
    rating: 4.8, 
    minApr: 13.0, 
    maxApr: 26.5,
    maxAmount: 150000,
    minAmount: 1000,
    terms: ["1-84 months", "Flexible terms", "Early settlement"],
    approvalTime: "Same day",
    logo: "C",
    ncr: "NCRCP20",
    features: ["No penalty fees", "Instant approval", "Low fees"]
  },
  { 
    name: "African Bank", 
    rating: 4.5, 
    minApr: 14.5, 
    maxApr: 28.5,
    maxAmount: 250000,
    minAmount: 1000,
    terms: ["3-84 months", "Fixed interest", "Credit life included"],
    approvalTime: "24 hours",
    logo: "AB",
    ncr: "NCRCP4417",
    features: ["Free credit life", "Consolidation specialist", "Fixed rates"]
  },
  { 
    name: "Absa Personal Loans", 
    rating: 4.4, 
    minApr: 13.5, 
    maxApr: 26.0,
    maxAmount: 250000,
    minAmount: 2000,
    terms: ["6-84 months", "Cash back", "Payment holiday"],
    approvalTime: "24 hours",
    logo: "A",
    ncr: "NCRCP4",
    features: ["Cash back rewards", "Payment break", "Branch network"]
  },
  { 
    name: "DirectAxis", 
    rating: 4.3, 
    minApr: 18.5, 
    maxApr: 30.5,
    maxAmount: 200000,
    minAmount: 4000,
    terms: ["6-72 months", "No hidden fees", "Protection plan"],
    approvalTime: "48 hours",
    logo: "DA",
    ncr: "NCRCP3370",
    features: ["Free protection plan", "Online only", "Quick process"]
  },
  { 
    name: "RCS Loans", 
    rating: 4.2, 
    minApr: 20.0, 
    maxApr: 32.0,
    maxAmount: 100000,
    minAmount: 1000,
    terms: ["6-60 months", "Quick approval", "RCS card option"],
    approvalTime: "2 hours",
    logo: "RCS",
    ncr: "NCRCP38",
    features: ["Super fast", "RCS network", "Easy apply"]
  },
  { 
    name: "Wesbank Personal", 
    rating: 4.3, 
    minApr: 15.0, 
    maxApr: 27.0,
    maxAmount: 200000,
    minAmount: 5000,
    terms: ["12-72 months", "Vehicle specialist", "Insurance options"],
    approvalTime: "48 hours",
    logo: "WB",
    ncr: "NCRCP3245",
    features: ["Asset finance", "Insurance bundle", "Dealership network"]
  },
  { 
    name: "Investec Personal Loans", 
    rating: 4.9, 
    minApr: 9.5, 
    maxApr: 18.5,
    maxAmount: 500000,
    minAmount: 50000,
    terms: ["12-84 months", "Private banking", "Premium rate"],
    approvalTime: "Same day",
    logo: "INV",
    ncr: "NCRCP92",
    features: ["Premium rates", "Private client", "Wealth management"]
  },
];

// Business Lenders
const businessLenders = [
  { 
    name: "Business Partners Ltd", 
    rating: 4.8, 
    minApr: 12.5, 
    maxApr: 22.5,
    maxAmount: 5000000,
    minAmount: 50000,
    terms: ["12-120 months", "SME specialist", "Mentorship included"],
    approvalTime: "5-7 days",
    logo: "BP",
    ncr: "NCRCP2189",
    minAge: 12,
    minTurnover: 500000,
    collateral: "Optional",
    fundingSpeed: "5-7 days",
    features: ["Business mentorship", "Flexible security", "Growth support"]
  },
  { 
    name: "FNB Business", 
    rating: 4.7, 
    minApr: 13.0, 
    maxApr: 21.5,
    maxAmount: 3000000,
    minAmount: 25000,
    terms: ["6-84 months", "eBucks for business", "Digital banking"],
    approvalTime: "24-48 hours",
    logo: "FNB",
    ncr: "NCRCP6",
    minAge: 6,
    minTurnover: 250000,
    collateral: "Required over R500K",
    fundingSpeed: "24-48 hours",
    features: ["Instant pre-approval", "Business cheque account", "Nav tools"]
  },
  { 
    name: "Standard Bank Business", 
    rating: 4.6, 
    minApr: 12.0, 
    maxApr: 20.0,
    maxAmount: 5000000,
    minAmount: 50000,
    terms: ["12-84 months", "Business growth", "Sector expertise"],
    approvalTime: "2-3 days",
    logo: "SB",
    ncr: "NCRCP5",
    minAge: 12,
    minTurnover: 500000,
    collateral: "Required",
    fundingSpeed: "2-3 days",
    features: ["Sector specialists", "Business advisors", "Digital platform"]
  },
  { 
    name: "Nedbank Business", 
    rating: 4.5, 
    minApr: 13.5, 
    maxApr: 22.0,
    maxAmount: 2500000,
    minAmount: 25000,
    terms: ["12-72 months", "Green business", "Sustainability focus"],
    approvalTime: "3-5 days",
    logo: "N",
    ncr: "NCRCP16",
    minAge: 12,
    minTurnover: 300000,
    collateral: "Required over R1M",
    fundingSpeed: "3-5 days",
    features: ["Green financing", "SME support", "Digital tools"]
  },
  { 
    name: "Absa Business Banking", 
    rating: 4.4, 
    minApr: 14.0, 
    maxApr: 23.5,
    maxAmount: 3000000,
    minAmount: 50000,
    terms: ["12-60 months", "Enterprise development", "Sector solutions"],
    approvalTime: "2-4 days",
    logo: "A",
    ncr: "NCRCP4",
    minAge: 12,
    minTurnover: 500000,
    collateral: "Required",
    fundingSpeed: "2-4 days",
    features: ["Enterprise dev", "Business support", "Online banking"]
  },
  { 
    name: "Bidvest Bank Business", 
    rating: 4.3, 
    minApr: 14.5, 
    maxApr: 24.0,
    maxAmount: 2000000,
    minAmount: 100000,
    terms: ["6-60 months", "Forex specialist", "International trade"],
    approvalTime: "3-5 days",
    logo: "BV",
    ncr: "NCRCP1765",
    minAge: 12,
    minTurnover: 1000000,
    collateral: "Required",
    fundingSpeed: "3-5 days",
    features: ["Forex services", "Trade finance", "International support"]
  },
];

// Debt Counsellors
const debtCounsellors = [
  { 
    name: "DebtSafe", 
    rating: 4.8, 
    established: 2008,
    clientsHelped: "50,000+",
    ncr: "NCRDC2380",
    location: "National",
    phone: "0861 332 872",
    features: ["Online application", "Free assessment", "24/7 support", "Debt protection"],
    fees: "Regulated by NCR"
  },
  { 
    name: "DebtBusters", 
    rating: 4.7, 
    established: 2005,
    clientsHelped: "80,000+",
    ncr: "NCRDC670",
    location: "National",
    phone: "0861 998 887",
    features: ["Online tools", "Budget planning", "Legal protection", "Single payment"],
    fees: "Regulated by NCR"
  },
  { 
    name: "National Debt Advisors", 
    rating: 4.6, 
    established: 2010,
    clientsHelped: "35,000+",
    ncr: "NCRDC3267",
    location: "Cape Town & National",
    phone: "021 020 0600",
    features: ["Personal counsellor", "Court representation", "Free assessment", "Online portal"],
    fees: "Regulated by NCR"
  },
  { 
    name: "ZeroDebt", 
    rating: 4.5, 
    established: 2012,
    clientsHelped: "25,000+",
    ncr: "NCRDC3021",
    location: "Johannesburg & National",
    phone: "011 234 6666",
    features: ["Free consultation", "Quick process", "Credit clearance", "Financial education"],
    fees: "Regulated by NCR"
  },
];

const activeLoans = [
  { lender: "Discovery", amount: 50000, balance: 42000, monthlyPayment: 2450, nextPayment: "2026-03-01", type: "personal" },
  { lender: "FNB Business", amount: 200000, balance: 165000, monthlyPayment: 8900, nextPayment: "2026-03-05", type: "business" },
];

export default function CreditPage() {
  const { toast } = useToast();
  const [loanAmount, setLoanAmount] = useState(50000);
  const [loanTerm, setLoanTerm] = useState(24);
  const [loanType, setLoanType] = useState<"personal" | "business">("personal");
  const [selectedLoanType, setSelectedLoanType] = useState<string | null>(null);
  const [selectedLender, setSelectedLender] = useState<any>(null);
  const [showQuoteDetails, setShowQuoteDetails] = useState(false);
  const [sortBy, setSortBy] = useState("lowest_apr");
  const [showApply, setShowApply] = useState(false);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [showDebtForm, setShowDebtForm] = useState(false);
  const [showRateCheck, setShowRateCheck] = useState(false);
  const [creditScore, setCreditScore] = useState(680);
  const [isCheckingRate, setIsCheckingRate] = useState(false);
  const [rateCheckComplete, setRateCheckComplete] = useState(false);
  
  // Debt counselling form
  const [debtForm, setDebtForm] = useState({
    name: "",
    email: "",
    phone: "",
    totalDebt: "",
    monthlyIncome: "",
    message: ""
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateMonthly = (amount: number, term: number, apr: number) => {
    const monthlyRate = apr / 100 / 12;
    const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    return Math.round(payment);
  };

  const getCreditScoreLabel = (score: number) => {
    if (score >= 750) return { label: "Excellent", color: "#34ae7c" };
    if (score >= 700) return { label: "Good", color: "#3db571" };
    if (score >= 650) return { label: "Fair", color: "#F59E0B" };
    if (score >= 600) return { label: "Below Average", color: "#F97316" };
    return { label: "Poor", color: "#EF4444" };
  };

  const currentLenders = useMemo(() => {
    const lenders = loanType === "personal" ? personalLenders : businessLenders;
    return [...lenders].sort((a, b) => {
      switch (sortBy) {
        case "lowest_apr":
          return a.minApr - b.minApr;
        case "highest_amount":
          return b.maxAmount - a.maxAmount;
        case "fastest_approval":
          const parseTime = (t: string) => {
            if (t.includes("Same day") || t.includes("hours")) return 1;
            if (t.includes("days")) return parseInt(t) * 24;
            return 999;
          };
          return parseTime(a.approvalTime) - parseTime(b.approvalTime);
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
  }, [loanType, sortBy]);

  const handleApply = (lender: any) => {
    setSelectedLender(lender);
    setShowApply(true);
  };

  const toggleCompare = (lenderName: string) => {
    if (compareList.includes(lenderName)) {
      setCompareList(compareList.filter(l => l !== lenderName));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, lenderName]);
    } else {
      toast({
        title: "Maximum 3 lenders",
        description: "You can compare up to 3 lenders at a time.",
      });
    }
  };

  const handleCheckRate = () => {
    setIsCheckingRate(true);
    setShowRateCheck(true);
    // Simulate rate check
    setTimeout(() => {
      setIsCheckingRate(false);
      setRateCheckComplete(true);
      // Random credit score between 600-780
      setCreditScore(Math.floor(Math.random() * 180) + 600);
    }, 2500);
  };

  const handleDebtSubmit = () => {
    toast({
      title: "Assessment Request Submitted",
      description: "A debt counsellor will contact you within 24 hours.",
    });
    setShowDebtForm(false);
    setDebtForm({
      name: "",
      email: "",
      phone: "",
      totalDebt: "",
      monthlyIncome: "",
      message: ""
    });
  };

  const getLendersToCompare = () => {
    const allLenders = [...personalLenders, ...businessLenders];
    return allLenders.filter(l => compareList.includes(l.name));
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Credit & Loan Marketplace" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Toggle: Business vs Personal */}
        <Card className="mb-4">
          <CardContent className="p-3">
            <div className="flex bg-secondary rounded-lg p-1">
              <button
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  loanType === "personal" 
                    ? "bg-[#34ae7c] text-white shadow-md" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => {
                  setLoanType("personal");
                  setSelectedLoanType(null);
                  setCompareList([]);
                }}
              >
                <Wallet className="w-4 h-4 inline-block mr-2" />
                Personal
              </button>
              <button
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  loanType === "business" 
                    ? "bg-[#3db571] text-white shadow-md" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => {
                  setLoanType("business");
                  setSelectedLoanType(null);
                  setCompareList([]);
                }}
              >
                <Briefcase className="w-4 h-4 inline-block mr-2" />
                Business
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mb-6 bg-gradient-to-r from-[#34ae7c] to-[#3db571] text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-semibold">One Application, Multiple Offers</h2>
                <p className="text-sm text-white/80">Compare rates from {loanType === "personal" ? "12+" : "6+"} lenders in 60 seconds</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white/10 rounded-lg p-2">
                <p className="text-xs text-white/80">From</p>
                <p className="font-bold">{loanType === "personal" ? "10.5%" : "12%"} APR</p>
              </div>
              <div className="bg-white/10 rounded-lg p-2">
                <p className="text-xs text-white/80">Up to</p>
                <p className="font-bold">{loanType === "personal" ? "R350K" : "R5M"}</p>
              </div>
              <div className="bg-white/10 rounded-lg p-2">
                <p className="text-xs text-white/80">Terms</p>
                <p className="font-bold">3-84 mo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Credit Score & Pre-qualification */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Your Credit Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {rateCheckComplete ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Estimated Credit Score</span>
                  <span className="text-2xl font-bold" style={{ color: getCreditScoreLabel(creditScore).color }}>
                    {creditScore}
                  </span>
                </div>
                <Progress 
                  value={((creditScore - 300) / 550) * 100} 
                  className="h-3"
                />
                <div className="flex items-center justify-between">
                  <Badge style={{ backgroundColor: getCreditScoreLabel(creditScore).color }}>
                    {getCreditScoreLabel(creditScore).label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">300 - 850 scale</span>
                </div>
                <div className="bg-[#34ae7c]/10 rounded-lg p-3 border border-[#34ae7c]/20">
                  <div className="flex items-center gap-2 text-[#34ae7c] mb-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="font-medium text-sm">Pre-qualified for</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-medium ml-1">Up to R{Math.round(creditScore * 400).toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Rate from:</span>
                      <span className="font-medium ml-1">{(28 - (creditScore - 600) * 0.03).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    setRateCheckComplete(false);
                    setShowRateCheck(false);
                  }}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Recheck Score
                </Button>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-3">
                  <Lock className="w-8 h-8 text-[#34ae7c]" />
                </div>
                <h3 className="font-semibold mb-1">Check Your Rate</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get your estimated credit score and see what you qualify for. This is a soft enquiry and won&apos;t affect your score.
                </p>
                <Button 
                  className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                  onClick={handleCheckRate}
                >
                  Check Your Rate
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Loan Calculator */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              Loan Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-muted-foreground">Loan Amount</label>
                <span className="font-bold text-lg">{formatCurrency(loanAmount)}</span>
              </div>
              <Slider
                value={[loanAmount]}
                onValueChange={(value) => setLoanAmount(value[0])}
                min={loanType === "personal" ? 1000 : 25000}
                max={loanType === "personal" ? 350000 : 5000000}
                step={loanType === "personal" ? 1000 : 25000}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{formatCurrency(loanType === "personal" ? 1000 : 25000)}</span>
                <span>{formatCurrency(loanType === "personal" ? 350000 : 5000000)}</span>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-muted-foreground">Repayment Period</label>
                <span className="font-bold">{loanTerm} months</span>
              </div>
              <Slider
                value={[loanTerm]}
                onValueChange={(value) => setLoanTerm(value[0])}
                min={loanType === "personal" ? 6 : 12}
                max={loanType === "personal" ? 84 : 120}
                step={loanType === "personal" ? 6 : 12}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{loanType === "personal" ? "6 months" : "12 months"}</span>
                <span>{loanType === "personal" ? "84 months" : "120 months"}</span>
              </div>
            </div>

            <div className="bg-[#34ae7c]/10 rounded-xl p-4 border border-[#34ae7c]/20">
              <p className="text-sm text-muted-foreground mb-1">Estimated monthly from</p>
              <p className="text-2xl font-bold text-[#34ae7c]">
                {formatCurrency(calculateMonthly(loanAmount, loanTerm, loanType === "personal" ? 10.5 : 12))}
              </p>
              <p className="text-xs text-muted-foreground">at {loanType === "personal" ? "10.5%" : "12%"} APR</p>
            </div>
          </CardContent>
        </Card>

        {/* Loan Types */}
        <h2 className="font-semibold mb-3">
          {loanType === "personal" ? "Personal" : "Business"} Loan Types
        </h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {(loanType === "personal" ? personalLoanTypes : businessLoanTypes).map((type) => {
            const Icon = type.icon;
            return (
              <Card 
                key={type.id} 
                className={`cursor-pointer transition-all ${
                  selectedLoanType === type.id ? "border-[#34ae7c] border-2" : ""
                }`}
                onClick={() => setSelectedLoanType(selectedLoanType === type.id ? null : type.id)}
              >
                <CardContent className="p-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${type.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: type.color }} />
                  </div>
                  <h3 className="font-semibold text-sm">{type.label}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{type.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{type.lenders} lenders</span>
                    <span className="text-xs font-semibold text-[#34ae7c]">from {type.minApr}%</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Compare Bar */}
        {compareList.length > 0 && (
          <Card className="mb-4 bg-[#34ae7c]/10 border-[#34ae7c]/30 sticky top-16 z-10">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-[#34ae7c]">{compareList.length} selected</Badge>
                  <span className="text-sm">{compareList.join(", ")}</span>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setCompareList([])}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                    onClick={() => setShowCompare(true)}
                  >
                    Compare
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lender Offers */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">
            {loanType === "personal" ? "Personal" : "Business"} Lenders
          </h2>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-36 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lowest_apr">Lowest APR</SelectItem>
              <SelectItem value="highest_amount">Highest Amount</SelectItem>
              <SelectItem value="fastest_approval">Fastest Approval</SelectItem>
              <SelectItem value="rating">Best Rating</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3 mb-6">
          {currentLenders.slice(0, 6).map((lender, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  {/* Rank & Compare Checkbox */}
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? "bg-[#34ae7c] text-white" : 
                      index === 1 ? "bg-gray-400 text-white" : 
                      index === 2 ? "bg-amber-600 text-white" : 
                      "bg-secondary text-muted-foreground"
                    }`}>
                      {index + 1}
                    </div>
                    <Checkbox 
                      checked={compareList.includes(lender.name)}
                      onCheckedChange={() => toggleCompare(lender.name)}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{lender.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs">{lender.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>APR: {lender.minApr}% - {lender.maxApr}%</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {lender.approvalTime}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="bg-secondary rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground">Max Amount</p>
                    <p className="font-bold text-sm">{formatCurrency(lender.maxAmount)}</p>
                  </div>
                  <div className="bg-secondary rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground">Monthly</p>
                    <p className="font-bold text-sm text-[#34ae7c]">
                      {formatCurrency(calculateMonthly(loanAmount, loanTerm, lender.minApr))}
                    </p>
                  </div>
                  <div className="bg-secondary rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground">Term</p>
                    <p className="font-bold text-sm">{lender.terms[0]}</p>
                  </div>
                </div>

                {/* Business-specific requirements */}
                {loanType === "business" && (
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-secondary rounded-lg p-2 text-center">
                      <p className="text-xs text-muted-foreground">Min Age</p>
                      <p className="font-bold text-sm">{(lender as any).minAge || 12} mo</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-2 text-center">
                      <p className="text-xs text-muted-foreground">Min Turnover</p>
                      <p className="font-bold text-sm">R{((lender as any).minTurnover || 500000) / 1000}K</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-2 text-center">
                      <p className="text-xs text-muted-foreground">Security</p>
                      <p className="font-bold text-sm text-xs">{(lender as any).collateral || "Required"}</p>
                    </div>
                  </div>
                )}

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {lender.features?.slice(0, 3).map((feature: string, i: number) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-[#34ae7c]/10 text-[#34ae7c]">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => {
                      setSelectedLender(lender);
                      setShowQuoteDetails(true);
                    }}
                  >
                    View Details
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                    onClick={() => handleApply(lender)}
                  >
                    Apply Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Loans */}
        {activeLoans.length > 0 && (
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Your Active Loans</CardTitle>
                <Link href="/consumer/loans" className="text-xs text-[#34ae7c]">View all</Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeLoans.map((loan, i) => (
                <div key={i} className="p-3 rounded-xl bg-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{loan.lender}</span>
                      {loan.type === "business" && (
                        <Badge variant="outline" className="text-xs">Business</Badge>
                      )}
                    </div>
                    <Badge className="bg-[#34ae7c]">Active</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">Original</p>
                      <p className="font-medium">{formatCurrency(loan.amount)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Balance</p>
                      <p className="font-medium">{formatCurrency(loan.balance)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Monthly</p>
                      <p className="font-medium">{formatCurrency(loan.monthlyPayment)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Debt Counselling Section */}
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2 text-amber-800">
              <HandHeart className="w-5 h-5" />
              Debt Counselling Services
            </CardTitle>
            <CardDescription className="text-amber-700">
              NCR registered debt counsellors to help you manage your debt
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Process Explanation */}
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-600" />
                Debt Review Process
              </h4>
              <div className="space-y-2">
                {[
                  { step: 1, title: "Free Assessment", desc: "Evaluate your financial situation" },
                  { step: 2, title: "Application", desc: "Apply for debt review with NCR counsellor" },
                  { step: 3, title: "Negotiation", desc: "Counsellor negotiates with creditors" },
                  { step: 4, title: "Payment Plan", desc: "Single affordable monthly payment" },
                  { step: 5, title: "Clearance", desc: "Debt clearance certificate when settled" },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#34ae7c] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Debt Counsellors */}
            <h4 className="font-medium text-sm">Registered Debt Counsellors</h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {debtCounsellors.map((counsellor, i) => (
                <div key={i} className="bg-white rounded-lg p-3 border border-amber-200">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h5 className="font-medium text-sm">{counsellor.name}</h5>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          {counsellor.rating}
                        </span>
                        <span>•</span>
                        <span>{counsellor.clientsHelped} helped</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs border-amber-300 text-amber-700">
                      NCR Verified
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {counsellor.features.slice(0, 2).map((feature, j) => (
                      <span key={j} className="text-xs px-2 py-0.5 rounded-full bg-[#34ae7c]/10 text-[#34ae7c]">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">NCR: {counsellor.ncr}</span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="h-7 text-xs"
                      onClick={() => setShowDebtForm(true)}
                    >
                      Contact
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Free Assessment CTA */}
            <Button 
              className="w-full bg-amber-600 hover:bg-amber-700"
              onClick={() => setShowDebtForm(true)}
            >
              <HandHeart className="w-4 h-4 mr-2" />
              Free Debt Assessment
            </Button>
          </CardContent>
        </Card>

        {/* Regulatory Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-900">NCR Registered Credit Providers</p>
                <p className="text-blue-700 text-xs">All lenders displayed are registered with the National Credit Regulator. Loans subject to credit approval and responsible lending criteria.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Quote Details Dialog */}
      <Dialog open={showQuoteDetails} onOpenChange={setShowQuoteDetails}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedLender?.name} Loan Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-[#34ae7c]/10 rounded-xl p-4">
              <p className="text-sm text-muted-foreground mb-1">Monthly repayment from</p>
              <p className="text-3xl font-bold text-[#34ae7c]">
                {formatCurrency(calculateMonthly(loanAmount, loanTerm, selectedLender?.minApr || 15))}
              </p>
              <p className="text-xs text-muted-foreground">for {loanTerm} months at {selectedLender?.minApr}% APR</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground">APR Range</p>
                <p className="font-bold">{selectedLender?.minApr}% - {selectedLender?.maxApr}%</p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Max Amount</p>
                <p className="font-bold">{formatCurrency(selectedLender?.maxAmount || 0)}</p>
              </div>
            </div>

            {loanType === "business" && selectedLender && (
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-secondary rounded-lg p-2 text-center">
                  <p className="text-xs text-muted-foreground">Min Age</p>
                  <p className="font-bold text-sm">{(selectedLender as any).minAge || 12} mo</p>
                </div>
                <div className="bg-secondary rounded-lg p-2 text-center">
                  <p className="text-xs text-muted-foreground">Turnover</p>
                  <p className="font-bold text-sm">R{((selectedLender as any).minTurnover || 500000) / 1000}K+</p>
                </div>
                <div className="bg-secondary rounded-lg p-2 text-center">
                  <p className="text-xs text-muted-foreground">Security</p>
                  <p className="font-bold text-xs">{(selectedLender as any).collateral || "Required"}</p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <p className="font-medium text-sm">Features:</p>
              {selectedLender?.features?.map((feature: string, i: number) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#34ae7c]" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="text-xs text-muted-foreground">
              <p>NCR: {selectedLender?.ncr}</p>
              <p>Approval time: {selectedLender?.approvalTime}</p>
            </div>

            <Button className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90">
              Start Application
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Apply Dialog */}
      <Dialog open={showApply} onOpenChange={setShowApply}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Apply for {loanType === "personal" ? "Personal" : "Business"} Loan</DialogTitle>
            <DialogDescription>
              {selectedLender?.name} - {formatCurrency(loanAmount)} over {loanTerm} months
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto mb-3">
                <CreditCard className="w-8 h-8 text-[#34ae7c]" />
              </div>
              <p className="font-semibold">One application, multiple offers</p>
              <p className="text-sm text-muted-foreground">We&apos;ll check your eligibility and show you the best offers</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Loan amount</span>
                <span className="font-medium">{formatCurrency(loanAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Term</span>
                <span className="font-medium">{loanTerm} months</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Est. monthly</span>
                <span className="font-bold text-[#34ae7c]">
                  {formatCurrency(calculateMonthly(loanAmount, loanTerm, selectedLender?.minApr || 15))}
                </span>
              </div>
            </div>
            <Button className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90">
              Check Eligibility
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              This will not affect your credit score
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Compare Dialog */}
      <Dialog open={showCompare} onOpenChange={setShowCompare}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Compare Lenders</DialogTitle>
            <DialogDescription>
              Side-by-side comparison of your selected lenders
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 font-medium">Feature</th>
                  {getLendersToCompare().map((lender) => (
                    <th key={lender.name} className="text-center p-2 font-medium">{lender.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">Rating</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        {lender.rating}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">APR Range</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2 font-medium">
                      {lender.minApr}% - {lender.maxApr}%
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">Max Amount</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2 font-medium">
                      {formatCurrency(lender.maxAmount)}
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">Est. Monthly</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2 font-bold text-[#34ae7c]">
                      {formatCurrency(calculateMonthly(loanAmount, loanTerm, lender.minApr))}
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">Approval Time</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2">
                      {lender.approvalTime}
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">Term Range</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2">
                      {lender.terms[0]}
                    </td>
                  ))}
                </tr>
                <tr className="border-b">
                  <td className="p-2 text-muted-foreground">NCR Number</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2 text-xs">
                      {lender.ncr}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-2 text-muted-foreground">Actions</td>
                  {getLendersToCompare().map((lender) => (
                    <td key={lender.name} className="text-center p-2">
                      <Button 
                        size="sm" 
                        className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                        onClick={() => {
                          setSelectedLender(lender);
                          setShowCompare(false);
                          setShowApply(true);
                        }}
                      >
                        Apply
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </DialogContent>
      </Dialog>

      {/* Debt Assessment Form Dialog */}
      <Dialog open={showDebtForm} onOpenChange={setShowDebtForm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Free Debt Assessment</DialogTitle>
            <DialogDescription>
              A registered debt counsellor will contact you within 24 hours for a free, confidential assessment.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                placeholder="Enter your full name"
                value={debtForm.name}
                onChange={(e) => setDebtForm({...debtForm, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                placeholder="your@email.com"
                value={debtForm.email}
                onChange={(e) => setDebtForm({...debtForm, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input 
                id="phone" 
                placeholder="083 123 4567"
                value={debtForm.phone}
                onChange={(e) => setDebtForm({...debtForm, phone: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="debt">Total Debt</Label>
                <Select value={debtForm.totalDebt} onValueChange={(value) => setDebtForm({...debtForm, totalDebt: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under50">Under R50,000</SelectItem>
                    <SelectItem value="50-100">R50,000 - R100,000</SelectItem>
                    <SelectItem value="100-250">R100,000 - R250,000</SelectItem>
                    <SelectItem value="250-500">R250,000 - R500,000</SelectItem>
                    <SelectItem value="over500">Over R500,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="income">Monthly Income</Label>
                <Select value={debtForm.monthlyIncome} onValueChange={(value) => setDebtForm({...debtForm, monthlyIncome: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under10">Under R10,000</SelectItem>
                    <SelectItem value="10-20">R10,000 - R20,000</SelectItem>
                    <SelectItem value="20-35">R20,000 - R35,000</SelectItem>
                    <SelectItem value="35-50">R35,000 - R50,000</SelectItem>
                    <SelectItem value="over50">Over R50,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Additional Information (Optional)</Label>
              <Textarea 
                id="message" 
                placeholder="Tell us about your situation..."
                value={debtForm.message}
                onChange={(e) => setDebtForm({...debtForm, message: e.target.value})}
                rows={3}
              />
            </div>
            <div className="bg-blue-50 rounded-lg p-3 text-xs text-blue-700">
              <Shield className="w-4 h-4 inline mr-1" />
              Your information is confidential and protected. Only NCR registered counsellors will contact you.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDebtForm(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
              onClick={handleDebtSubmit}
              disabled={!debtForm.name || !debtForm.email || !debtForm.phone}
            >
              Submit Assessment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rate Check Dialog */}
      <Dialog open={showRateCheck} onOpenChange={setShowRateCheck}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Checking Your Rate</DialogTitle>
            <DialogDescription>
              Performing a soft credit enquiry...
            </DialogDescription>
          </DialogHeader>
          <div className="py-8 text-center">
            {isCheckingRate ? (
              <div className="space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto animate-pulse">
                  <RefreshCw className="w-10 h-10 text-[#34ae7c] animate-spin" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Checking your credit profile...
                </p>
                <Progress value={66} className="h-2" />
              </div>
            ) : rateCheckComplete ? (
              <div className="space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#34ae7c]/10 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-[#34ae7c]" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Your estimated credit score:</p>
                  <p className="text-4xl font-bold text-[#34ae7c]">{creditScore}</p>
                  <Badge className="mt-2" style={{ backgroundColor: getCreditScoreLabel(creditScore).color }}>
                    {getCreditScoreLabel(creditScore).label}
                  </Badge>
                </div>
                <Button 
                  className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                  onClick={() => setShowRateCheck(false)}
                >
                  View Offers
                </Button>
              </div>
            ) : null}
          </div>
          <div className="text-xs text-center text-muted-foreground">
            <Lock className="w-3 h-3 inline mr-1" />
            This soft enquiry will not affect your credit score
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
