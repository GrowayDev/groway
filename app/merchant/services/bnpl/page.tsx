"use client";

import { useState, useMemo } from "react";
import {
  CreditCard, Plus, Calendar, DollarSign, Users, TrendingUp,
  Clock, ChevronRight, Check, X, AlertCircle, Building2,
  ShoppingCart, Zap, Info, ArrowRight, RefreshCw, Eye,
  Wallet, Receipt, Timer, CheckCircle2, XCircle
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const formatCurrency = (amount: number) => `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type PlanType = "4-pay" | "6-pay" | "12-pay";
type PlanStatus = "on_track" | "overdue" | "completed" | "pending";
type ViewStep = "dashboard" | "plans" | "create" | "schedule" | "settlements" | "integration";

interface Installment {
  number: number;
  amount: number;
  dueDate: string;
  status: "pending" | "paid" | "overdue";
  paidDate?: string;
}

interface BNPLPlan {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  originalAmount: number;
  planType: PlanType;
  installmentsRemaining: number;
  totalInstallments: number;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  status: PlanStatus;
  createdAt: string;
  installmentAmount: number;
  interestRate: number;
  totalRepayable: number;
  installments: Installment[];
  paidAmount: number;
}

interface Settlement {
  id: string;
  date: string;
  amount: number;
  status: "pending" | "completed";
  reference: string;
  plans: string[];
}

// Payment plan configurations
const planConfigs = {
  "4-pay": { installments: 4, period: "6 weeks", interestRate: 0, intervalDays: 14, label: "4-Pay", description: "4 installments over 6 weeks" },
  "6-pay": { installments: 6, period: "3 months", interestRate: 0, intervalDays: 15, label: "6-Pay", description: "6 installments over 3 months" },
  "12-pay": { installments: 12, period: "6 months", interestRate: 5, intervalDays: 15, label: "12-Pay", description: "12 installments over 6 months (5% interest)" },
};

// Mock BNPL plans
const mockPlans: BNPLPlan[] = [
  {
    id: "bnpl_001",
    customerName: "Thabo Molefe",
    customerPhone: "+27 82 123 4567",
    customerEmail: "thabo@gmail.com",
    originalAmount: 4500.00,
    planType: "4-pay",
    installmentsRemaining: 2,
    totalInstallments: 4,
    nextPaymentDate: "2025-01-20",
    nextPaymentAmount: 1125.00,
    status: "on_track",
    createdAt: "2024-12-20",
    installmentAmount: 1125.00,
    interestRate: 0,
    totalRepayable: 4500.00,
    paidAmount: 2250.00,
    installments: [
      { number: 1, amount: 1125.00, dueDate: "2024-12-20", status: "paid", paidDate: "2024-12-20" },
      { number: 2, amount: 1125.00, dueDate: "2025-01-03", status: "paid", paidDate: "2025-01-03" },
      { number: 3, amount: 1125.00, dueDate: "2025-01-17", status: "pending" },
      { number: 4, amount: 1125.00, dueDate: "2025-01-31", status: "pending" },
    ],
  },
  {
    id: "bnpl_002",
    customerName: "Nomsa Dlamini",
    customerPhone: "+27 72 345 6789",
    customerEmail: "nomsa@gmail.com",
    originalAmount: 12000.00,
    planType: "6-pay",
    installmentsRemaining: 4,
    totalInstallments: 6,
    nextPaymentDate: "2025-01-18",
    nextPaymentAmount: 2000.00,
    status: "on_track",
    createdAt: "2024-12-18",
    installmentAmount: 2000.00,
    interestRate: 0,
    totalRepayable: 12000.00,
    paidAmount: 4000.00,
    installments: [
      { number: 1, amount: 2000.00, dueDate: "2024-12-18", status: "paid", paidDate: "2024-12-18" },
      { number: 2, amount: 2000.00, dueDate: "2025-01-02", status: "paid", paidDate: "2025-01-02" },
      { number: 3, amount: 2000.00, dueDate: "2025-01-17", status: "pending" },
      { number: 4, amount: 2000.00, dueDate: "2025-02-01", status: "pending" },
      { number: 5, amount: 2000.00, dueDate: "2025-02-16", status: "pending" },
      { number: 6, amount: 2000.00, dueDate: "2025-03-03", status: "pending" },
    ],
  },
  {
    id: "bnpl_003",
    customerName: "Sipho Zulu",
    customerPhone: "+27 84 890 1234",
    customerEmail: "sipho@gmail.com",
    originalAmount: 25000.00,
    planType: "12-pay",
    installmentsRemaining: 10,
    totalInstallments: 12,
    nextPaymentDate: "2025-01-15",
    nextPaymentAmount: 2187.50,
    status: "on_track",
    createdAt: "2024-12-15",
    installmentAmount: 2187.50,
    interestRate: 5,
    totalRepayable: 26250.00,
    paidAmount: 4375.00,
    installments: [
      { number: 1, amount: 2187.50, dueDate: "2024-12-15", status: "paid", paidDate: "2024-12-15" },
      { number: 2, amount: 2187.50, dueDate: "2024-12-30", status: "paid", paidDate: "2024-12-30" },
      { number: 3, amount: 2187.50, dueDate: "2025-01-14", status: "pending" },
      { number: 4, amount: 2187.50, dueDate: "2025-01-29", status: "pending" },
      { number: 5, amount: 2187.50, dueDate: "2025-02-13", status: "pending" },
      { number: 6, amount: 2187.50, dueDate: "2025-02-28", status: "pending" },
      { number: 7, amount: 2187.50, dueDate: "2025-03-15", status: "pending" },
      { number: 8, amount: 2187.50, dueDate: "2025-03-30", status: "pending" },
      { number: 9, amount: 2187.50, dueDate: "2025-04-14", status: "pending" },
      { number: 10, amount: 2187.50, dueDate: "2025-04-29", status: "pending" },
      { number: 11, amount: 2187.50, dueDate: "2025-05-14", status: "pending" },
      { number: 12, amount: 2187.50, dueDate: "2025-05-29", status: "pending" },
    ],
  },
  {
    id: "bnpl_004",
    customerName: "Lerato Mokoena",
    customerPhone: "+27 71 901 2345",
    customerEmail: "lerato@gmail.com",
    originalAmount: 3500.00,
    planType: "4-pay",
    installmentsRemaining: 3,
    totalInstallments: 4,
    nextPaymentDate: "2025-01-12",
    nextPaymentAmount: 875.00,
    status: "overdue",
    createdAt: "2024-12-28",
    installmentAmount: 875.00,
    interestRate: 0,
    totalRepayable: 3500.00,
    paidAmount: 875.00,
    installments: [
      { number: 1, amount: 875.00, dueDate: "2024-12-28", status: "paid", paidDate: "2024-12-28" },
      { number: 2, amount: 875.00, dueDate: "2025-01-11", status: "overdue" },
      { number: 3, amount: 875.00, dueDate: "2025-01-25", status: "pending" },
      { number: 4, amount: 875.00, dueDate: "2025-02-08", status: "pending" },
    ],
  },
  {
    id: "bnpl_005",
    customerName: "David Van Wyk",
    customerPhone: "+27 79 678 9012",
    customerEmail: "david@gmail.com",
    originalAmount: 8000.00,
    planType: "6-pay",
    installmentsRemaining: 0,
    totalInstallments: 6,
    nextPaymentDate: "",
    nextPaymentAmount: 0,
    status: "completed",
    createdAt: "2024-09-15",
    installmentAmount: 1333.33,
    interestRate: 0,
    totalRepayable: 8000.00,
    paidAmount: 8000.00,
    installments: [
      { number: 1, amount: 1333.33, dueDate: "2024-09-15", status: "paid", paidDate: "2024-09-15" },
      { number: 2, amount: 1333.33, dueDate: "2024-09-30", status: "paid", paidDate: "2024-09-30" },
      { number: 3, amount: 1333.33, dueDate: "2024-10-15", status: "paid", paidDate: "2024-10-15" },
      { number: 4, amount: 1333.33, dueDate: "2024-10-30", status: "paid", paidDate: "2024-10-30" },
      { number: 5, amount: 1333.33, dueDate: "2024-11-14", status: "paid", paidDate: "2024-11-14" },
      { number: 6, amount: 1333.35, dueDate: "2024-11-29", status: "paid", paidDate: "2024-11-29" },
    ],
  },
  {
    id: "bnpl_006",
    customerName: "Precious Mbeki",
    customerPhone: "+27 81 789 0123",
    customerEmail: "precious@gmail.com",
    originalAmount: 15000.00,
    planType: "12-pay",
    installmentsRemaining: 8,
    totalInstallments: 12,
    nextPaymentDate: "2025-01-19",
    nextPaymentAmount: 1312.50,
    status: "on_track",
    createdAt: "2024-10-19",
    installmentAmount: 1312.50,
    interestRate: 5,
    totalRepayable: 15750.00,
    paidAmount: 5250.00,
    installments: [
      { number: 1, amount: 1312.50, dueDate: "2024-10-19", status: "paid", paidDate: "2024-10-19" },
      { number: 2, amount: 1312.50, dueDate: "2024-11-03", status: "paid", paidDate: "2024-11-03" },
      { number: 3, amount: 1312.50, dueDate: "2024-11-18", status: "paid", paidDate: "2024-11-18" },
      { number: 4, amount: 1312.50, dueDate: "2024-12-03", status: "paid", paidDate: "2024-12-03" },
      { number: 5, amount: 1312.50, dueDate: "2024-12-18", status: "pending" },
      { number: 6, amount: 1312.50, dueDate: "2025-01-02", status: "pending" },
      { number: 7, amount: 1312.50, dueDate: "2025-01-17", status: "pending" },
      { number: 8, amount: 1312.50, dueDate: "2025-02-01", status: "pending" },
      { number: 9, amount: 1312.50, dueDate: "2025-02-16", status: "pending" },
      { number: 10, amount: 1312.50, dueDate: "2025-03-03", status: "pending" },
      { number: 11, amount: 1312.50, dueDate: "2025-03-18", status: "pending" },
      { number: 12, amount: 1312.50, dueDate: "2025-04-02", status: "pending" },
    ],
  },
  {
    id: "bnpl_007",
    customerName: "Michael Nkosi",
    customerPhone: "+27 76 456 7890",
    customerEmail: "michael@gmail.com",
    originalAmount: 6800.00,
    planType: "4-pay",
    installmentsRemaining: 1,
    totalInstallments: 4,
    nextPaymentDate: "2025-01-25",
    nextPaymentAmount: 1700.00,
    status: "on_track",
    createdAt: "2024-12-11",
    installmentAmount: 1700.00,
    interestRate: 0,
    totalRepayable: 6800.00,
    paidAmount: 5100.00,
    installments: [
      { number: 1, amount: 1700.00, dueDate: "2024-12-11", status: "paid", paidDate: "2024-12-11" },
      { number: 2, amount: 1700.00, dueDate: "2024-12-25", status: "paid", paidDate: "2024-12-25" },
      { number: 3, amount: 1700.00, dueDate: "2025-01-08", status: "paid", paidDate: "2025-01-08" },
      { number: 4, amount: 1700.00, dueDate: "2025-01-22", status: "pending" },
    ],
  },
  {
    id: "bnpl_008",
    customerName: "Sarah Johnson",
    customerPhone: "+27 72 345 6789",
    customerEmail: "sarah@gmail.com",
    originalAmount: 32000.00,
    planType: "12-pay",
    installmentsRemaining: 11,
    totalInstallments: 12,
    nextPaymentDate: "2025-01-10",
    nextPaymentAmount: 2800.00,
    status: "pending",
    createdAt: "2025-01-10",
    installmentAmount: 2800.00,
    interestRate: 5,
    totalRepayable: 33600.00,
    paidAmount: 2800.00,
    installments: [
      { number: 1, amount: 2800.00, dueDate: "2025-01-10", status: "pending" },
      { number: 2, amount: 2800.00, dueDate: "2025-01-25", status: "pending" },
      { number: 3, amount: 2800.00, dueDate: "2025-02-09", status: "pending" },
      { number: 4, amount: 2800.00, dueDate: "2025-02-24", status: "pending" },
      { number: 5, amount: 2800.00, dueDate: "2025-03-11", status: "pending" },
      { number: 6, amount: 2800.00, dueDate: "2025-03-26", status: "pending" },
      { number: 7, amount: 2800.00, dueDate: "2025-04-10", status: "pending" },
      { number: 8, amount: 2800.00, dueDate: "2025-04-25", status: "pending" },
      { number: 9, amount: 2800.00, dueDate: "2025-05-10", status: "pending" },
      { number: 10, amount: 2800.00, dueDate: "2025-05-25", status: "pending" },
      { number: 11, amount: 2800.00, dueDate: "2025-06-09", status: "pending" },
      { number: 12, amount: 2800.00, dueDate: "2025-06-24", status: "pending" },
    ],
  },
];

// Mock settlements
const mockSettlements: Settlement[] = [
  { id: "set_001", date: "2025-01-15", amount: 4523.50, status: "pending", reference: "SET-2025-0115", plans: ["bnpl_001", "bnpl_002"] },
  { id: "set_002", date: "2025-01-14", amount: 6587.00, status: "completed", reference: "SET-2025-0114", plans: ["bnpl_003", "bnpl_006"] },
  { id: "set_003", date: "2025-01-13", amount: 2575.00, status: "completed", reference: "SET-2025-0113", plans: ["bnpl_004", "bnpl_007"] },
  { id: "set_004", date: "2025-01-12", amount: 4125.00, status: "completed", reference: "SET-2025-0112", plans: ["bnpl_005"] },
  { id: "set_005", date: "2025-01-11", amount: 3890.00, status: "completed", reference: "SET-2025-0111", plans: ["bnpl_001", "bnpl_002"] },
  { id: "set_006", date: "2025-01-10", amount: 5620.00, status: "completed", reference: "SET-2025-0110", plans: ["bnpl_003", "bnpl_006"] },
];

// Calculate installment dates
function calculateInstallmentDates(planType: PlanType, firstAmount: number): { date: string; amount: number }[] {
  const config = planConfigs[planType];
  const installments: { date: string; amount: number }[] = [];
  const today = new Date();
  
  let totalAmount = firstAmount;
  if (config.interestRate > 0) {
    totalAmount = firstAmount * (1 + config.interestRate / 100);
  }
  
  const installmentAmount = totalAmount / config.installments;
  
  for (let i = 0; i < config.installments; i++) {
    const dueDate = new Date(today);
    dueDate.setDate(dueDate.getDate() + (i * config.intervalDays));
    installments.push({
      date: dueDate.toISOString().split('T')[0],
      amount: installmentAmount,
    });
  }
  
  return installments;
}

export default function BNPLPage() {
  const { toast } = useToast();
  const [step, setStep] = useState<ViewStep>("dashboard");
  const [plans, setPlans] = useState<BNPLPlan[]>(mockPlans);
  const [selectedPlan, setSelectedPlan] = useState<BNPLPlan | null>(null);
  const [filterStatus, setFilterStatus] = useState<PlanStatus | "all">("all");
  
  // Create form state
  const [createForm, setCreateForm] = useState({
    customerPhone: "",
    customerEmail: "",
    amount: "",
    planType: "4-pay" as PlanType,
  });
  
  // Dialog state
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [createdPlan, setCreatedPlan] = useState<BNPLPlan | null>(null);

  // Calculate dashboard stats
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const activePlans = plans.filter(p => p.status !== "completed");
    const overduePlans = plans.filter(p => p.status === "overdue");
    const completedPlans = plans.filter(p => p.status === "completed");
    
    const totalBnplSales = plans.reduce((sum, p) => sum + p.originalAmount, 0);
    const outstandingBalance = activePlans.reduce((sum, p) => sum + (p.totalRepayable - p.paidAmount), 0);
    const settlementsReceived = completedPlans.reduce((sum, p) => sum + p.paidAmount, 0);
    
    // Calculate today's BNPL sales
    const todayPlans = plans.filter(p => p.createdAt === today);
    const todaySales = todayPlans.reduce((sum, p) => sum + p.originalAmount, 0);
    
    // Calculate this month's sales
    const thisMonth = new Date().toISOString().slice(0, 7);
    const monthPlans = plans.filter(p => p.createdAt.startsWith(thisMonth));
    const monthSales = monthPlans.reduce((sum, p) => sum + p.originalAmount, 0);
    
    return {
      activePlansCount: activePlans.length,
      overdueCount: overduePlans.length,
      outstandingBalance,
      settlementsReceived,
      todaySales,
      monthSales,
      totalBnplSales,
    };
  }, [plans]);

  // Filtered plans
  const filteredPlans = useMemo(() => {
    if (filterStatus === "all") return plans.filter(p => p.status !== "completed");
    return plans.filter(p => p.status === filterStatus);
  }, [plans, filterStatus]);

  // Create plan
  const handleCreatePlan = () => {
    if (!createForm.customerPhone || !createForm.amount) {
      toast({ title: "Missing Information", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    
    const amount = parseFloat(createForm.amount);
    if (amount < 100 || amount > 50000) {
      toast({ title: "Invalid Amount", description: "Amount must be between R100 and R50,000", variant: "destructive" });
      return;
    }
    
    const config = planConfigs[createForm.planType];
    const totalRepayable = amount * (1 + config.interestRate / 100);
    const installmentAmount = totalRepayable / config.installments;
    const installments = calculateInstallmentDates(createForm.planType, amount);
    
    const newPlan: BNPLPlan = {
      id: `bnpl_${Date.now()}`,
      customerName: "New Customer",
      customerPhone: createForm.customerPhone,
      customerEmail: createForm.customerEmail,
      originalAmount: amount,
      planType: createForm.planType,
      installmentsRemaining: config.installments,
      totalInstallments: config.installments,
      nextPaymentDate: installments[0].date,
      nextPaymentAmount: installmentAmount,
      status: "pending",
      createdAt: new Date().toISOString().split('T')[0],
      installmentAmount,
      interestRate: config.interestRate,
      totalRepayable,
      paidAmount: 0,
      installments: installments.map((inst, idx) => ({
        number: idx + 1,
        amount: inst.amount,
        dueDate: inst.date,
        status: idx === 0 ? "pending" : "pending" as const,
      })),
    };
    
    setCreatedPlan(newPlan);
    setConfirmDialogOpen(true);
  };

  const confirmCreatePlan = () => {
    if (!createdPlan) return;
    
    setPlans([createdPlan, ...plans]);
    setConfirmDialogOpen(false);
    setSuccessDialogOpen(true);
    setCreateForm({ customerPhone: "", customerEmail: "", amount: "", planType: "4-pay" });
  };

  // Calendar events for payment schedule
  const calendarEvents = useMemo(() => {
    const events: { date: string; amount: number; customer: string; planType: PlanType }[] = [];
    plans.forEach(plan => {
      plan.installments.forEach(inst => {
        if (inst.status === "pending") {
          events.push({
            date: inst.dueDate,
            amount: inst.amount,
            customer: plan.customerName,
            planType: plan.planType,
          });
        }
      });
    });
    return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [plans]);

  // Dashboard View
  if (step === "dashboard") {
    return (
      <PageLayout mode="merchant">
        <Header title="BNPL" />
        <div className="py-4 px-4 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Buy Now, Pay Later</h2>
              <p className="text-sm text-muted-foreground">Manage payment plans & settlements</p>
            </div>
            <Button onClick={() => setStep("create")} className="gradient-card h-12">
              <Plus className="w-5 h-5 mr-1" /> New Plan
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs opacity-80">Today's BNPL Sales</span>
              </div>
              <p className="text-2xl font-bold">{formatCurrency(stats.todaySales)}</p>
              <p className="text-xs opacity-80 mt-1">This month: {formatCurrency(stats.monthSales)}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Active Plans</span>
              </div>
              <p className="text-2xl font-bold">{stats.activePlansCount}</p>
              {stats.overdueCount > 0 && (
                <p className="text-xs text-destructive mt-1">{stats.overdueCount} overdue</p>
              )}
            </div>
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Outstanding</span>
              </div>
              <p className="text-xl font-bold">{formatCurrency(stats.outstandingBalance)}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-success" />
                <span className="text-xs text-muted-foreground">Settled</span>
              </div>
              <p className="text-xl font-bold text-success">{formatCurrency(stats.settlementsReceived)}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setStep("plans")}
              className="flex items-center gap-3 p-4 bg-secondary rounded-xl hover:bg-tertiary transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Active Plans</p>
                <p className="text-xs text-muted-foreground">{stats.activePlansCount} plans</p>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
            </button>
            <button
              onClick={() => setStep("schedule")}
              className="flex items-center gap-3 p-4 bg-secondary rounded-xl hover:bg-tertiary transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Schedule</p>
                <p className="text-xs text-muted-foreground">Payment calendar</p>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
            </button>
            <button
              onClick={() => setStep("settlements")}
              className="flex items-center gap-3 p-4 bg-secondary rounded-xl hover:bg-tertiary transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
                <Receipt className="w-5 h-5 text-success" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">Settlements</p>
                <p className="text-xs text-muted-foreground">T+1 payouts</p>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
            </button>
            <button
              onClick={() => setStep("integration")}
              className="flex items-center gap-3 p-4 bg-secondary rounded-xl hover:bg-tertiary transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm">POS Integration</p>
                <p className="text-xs text-muted-foreground">Checkout flow</p>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
            </button>
          </div>

          {/* Recent Plans */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Recent Plans</h3>
              <button onClick={() => setStep("plans")} className="text-xs text-primary">View all</button>
            </div>
            {plans.slice(0, 3).map((plan) => (
              <button
                key={plan.id}
                onClick={() => { setSelectedPlan(plan); setStep("plans"); }}
                className="w-full p-4 rounded-xl bg-secondary flex items-center gap-4 transition-all hover:bg-tertiary"
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  plan.status === "on_track" ? "bg-success/20" :
                  plan.status === "overdue" ? "bg-destructive/20" :
                  plan.status === "completed" ? "bg-muted/20" : "bg-primary/20"
                )}>
                  <CreditCard className={cn(
                    "w-5 h-5",
                    plan.status === "on_track" ? "text-success" :
                    plan.status === "overdue" ? "text-destructive" :
                    plan.status === "completed" ? "text-muted-foreground" : "text-primary"
                  )} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{plan.customerName}</p>
                    <span className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      plan.status === "on_track" ? "bg-success/20 text-success" :
                      plan.status === "overdue" ? "bg-destructive/20 text-destructive" :
                      plan.status === "completed" ? "bg-muted/20 text-muted-foreground" : "bg-primary/20 text-primary"
                    )}>
                      {plan.status === "on_track" ? "On Track" :
                       plan.status === "overdue" ? "Overdue" :
                       plan.status === "completed" ? "Completed" : "Pending"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {planConfigs[plan.planType].label} • {formatCurrency(plan.originalAmount)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{plan.installmentsRemaining}/{plan.totalInstallments}</p>
                  <p className="text-xs text-muted-foreground">remaining</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
          </div>

          {/* Plan Types Info */}
          <div className="bg-tertiary rounded-xl p-4">
            <h3 className="font-semibold mb-3">Available Plans</h3>
            <div className="space-y-2">
              {Object.entries(planConfigs).map(([key, config]) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-sm">{config.label}</p>
                    <p className="text-xs text-muted-foreground">{config.description}</p>
                  </div>
                  {config.interestRate === 0 ? (
                    <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full">Interest-free</span>
                  ) : (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">{config.interestRate}% interest</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Credit limits: R100 - R50,000
            </p>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Active Plans View
  if (step === "plans") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setSelectedPlan ? (setSelectedPlan(null)) : setStep("dashboard")} title={selectedPlan ? "Plan Details" : "Active Plans"} />
        <div className="py-4 px-4 space-y-4">
          {!selectedPlan ? (
            <>
              {/* Filter Tabs */}
              <div className="flex gap-1 p-1 bg-secondary rounded-xl">
                {["all", "on_track", "overdue", "pending"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status as PlanStatus | "all")}
                    className={cn(
                      "flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all",
                      filterStatus === status ? "bg-background shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    {status === "all" ? "All" : status === "on_track" ? "On Track" : status === "overdue" ? "Overdue" : "Pending"}
                  </button>
                ))}
              </div>

              {/* Plans List */}
              <div className="space-y-3">
                {filteredPlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className="w-full p-4 rounded-xl bg-secondary text-left transition-all hover:bg-tertiary"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        plan.status === "on_track" ? "bg-success/20" :
                        plan.status === "overdue" ? "bg-destructive/20" : "bg-primary/20"
                      )}>
                        <CreditCard className={cn(
                          "w-5 h-5",
                          plan.status === "on_track" ? "text-success" :
                          plan.status === "overdue" ? "text-destructive" : "text-primary"
                        )} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{plan.customerName}</p>
                        <p className="text-xs text-muted-foreground">{plan.customerPhone}</p>
                      </div>
                      <span className={cn(
                        "text-xs px-2 py-0.5 rounded-full",
                        plan.status === "on_track" ? "bg-success/20 text-success" :
                        plan.status === "overdue" ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"
                      )}>
                        {plan.status === "on_track" ? "On Track" : plan.status === "overdue" ? "Overdue" : "Pending"}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="bg-tertiary rounded-lg p-2 text-center">
                        <p className="text-xs text-muted-foreground">Amount</p>
                        <p className="font-bold">{formatCurrency(plan.originalAmount)}</p>
                      </div>
                      <div className="bg-tertiary rounded-lg p-2 text-center">
                        <p className="text-xs text-muted-foreground">Plan</p>
                        <p className="font-bold">{planConfigs[plan.planType].label}</p>
                      </div>
                      <div className="bg-tertiary rounded-lg p-2 text-center">
                        <p className="text-xs text-muted-foreground">Remaining</p>
                        <p className="font-bold">{plan.installmentsRemaining}/{plan.totalInstallments}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>Next: {plan.nextPaymentDate || "N/A"}</span>
                      </div>
                      <p className="text-xs font-semibold text-primary">{formatCurrency(plan.nextPaymentAmount)}</p>
                    </div>
                  </button>
                ))}

                {filteredPlans.length === 0 && (
                  <div className="text-center py-12">
                    <CreditCard className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No plans found</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Plan Details */}
              <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
                <div className="flex items-center justify-between mb-3">
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    selectedPlan.status === "on_track" ? "bg-success/30 text-white" :
                    selectedPlan.status === "overdue" ? "bg-destructive/30 text-white" : "bg-white/20 text-white"
                  )}>
                    {selectedPlan.status === "on_track" ? "On Track" :
                     selectedPlan.status === "overdue" ? "Overdue" : "Pending"}
                  </span>
                  <span className="text-xs opacity-80">{planConfigs[selectedPlan.planType].label}</span>
                </div>
                <p className="text-3xl font-bold">{formatCurrency(selectedPlan.originalAmount)}</p>
                <p className="text-sm opacity-80">{selectedPlan.customerName}</p>
              </div>

              {/* Customer Info */}
              <div className="bg-secondary rounded-xl p-4 space-y-3">
                <h3 className="font-semibold">Customer Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Name</span>
                    <span>{selectedPlan.customerName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Phone</span>
                    <span>{selectedPlan.customerPhone}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Email</span>
                    <span>{selectedPlan.customerEmail || "Not provided"}</span>
                  </div>
                </div>
              </div>

              {/* Payment Progress */}
              <div className="bg-secondary rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Payment Progress</h3>
                  <span className="text-sm text-muted-foreground">
                    {selectedPlan.installmentsRemaining} remaining
                  </span>
                </div>
                <div className="w-full bg-tertiary rounded-full h-3 mb-3">
                  <div
                    className="bg-primary rounded-full h-3 transition-all"
                    style={{ width: `${((selectedPlan.totalInstallments - selectedPlan.installmentsRemaining) / selectedPlan.totalInstallments) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Paid</span>
                  <span className="font-semibold">{formatCurrency(selectedPlan.paidAmount)}</span>
                </div>
              </div>

              {/* Installments */}
              <div className="bg-secondary rounded-xl p-4">
                <h3 className="font-semibold mb-3">Installments</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedPlan.installments.map((inst) => (
                    <div
                      key={inst.number}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg",
                        inst.status === "paid" ? "bg-success/10" :
                        inst.status === "overdue" ? "bg-destructive/10" : "bg-tertiary"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center",
                          inst.status === "paid" ? "bg-success/20" :
                          inst.status === "overdue" ? "bg-destructive/20" : "bg-primary/20"
                        )}>
                          {inst.status === "paid" ? (
                            <Check className="w-4 h-4 text-success" />
                          ) : inst.status === "overdue" ? (
                            <AlertCircle className="w-4 h-4 text-destructive" />
                          ) : (
                            <Clock className="w-4 h-4 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-sm">Installment #{inst.number}</p>
                          <p className="text-xs text-muted-foreground">{inst.dueDate}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(inst.amount)}</p>
                        <p className={cn(
                          "text-xs",
                          inst.status === "paid" ? "text-success" :
                          inst.status === "overdue" ? "text-destructive" : "text-muted-foreground"
                        )}>
                          {inst.status === "paid" ? "Paid" : inst.status === "overdue" ? "Overdue" : "Pending"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Original Amount</span>
                  <span>{formatCurrency(selectedPlan.originalAmount)}</span>
                </div>
                {selectedPlan.interestRate > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Interest ({selectedPlan.interestRate}%)</span>
                    <span>{formatCurrency(selectedPlan.totalRepayable - selectedPlan.originalAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold border-t border-border pt-2">
                  <span>Total Repayable</span>
                  <span>{formatCurrency(selectedPlan.totalRepayable)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </PageLayout>
    );
  }

  // Create Plan View
  if (step === "create") {
    const previewInstallments = createForm.amount ? calculateInstallmentDates(createForm.planType, parseFloat(createForm.amount)) : [];
    const previewAmount = createForm.amount ? parseFloat(createForm.amount) : 0;
    const config = planConfigs[createForm.planType];
    const totalRepayable = previewAmount * (1 + config.interestRate / 100);

    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="Create BNPL Plan" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-tertiary rounded-xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">Create a BNPL Payment Plan</p>
              <p className="text-muted-foreground mt-1">
                Customer will pay in {config.installments} installments over {config.period}
                {config.interestRate > 0 && ` with ${config.interestRate}% interest`}.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Customer Info */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">Customer Phone *</label>
              <Input
                value={createForm.customerPhone}
                onChange={(e) => setCreateForm(prev => ({ ...prev, customerPhone: e.target.value }))}
                placeholder="+27 XX XXX XXXX"
                className="h-12 bg-secondary border-0"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Customer Email (Optional)</label>
              <Input
                type="email"
                value={createForm.customerEmail}
                onChange={(e) => setCreateForm(prev => ({ ...prev, customerEmail: e.target.value }))}
                placeholder="customer@email.com"
                className="h-12 bg-secondary border-0"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">Purchase Amount *</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R</span>
                <Input
                  type="number"
                  value={createForm.amount}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, amount: e.target.value }))}
                  placeholder="0.00"
                  min="100"
                  max="50000"
                  className="h-12 bg-secondary border-0 pl-8"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Min: R100 • Max: R50,000</p>
            </div>

            {/* Plan Selection */}
            <div>
              <label className="text-sm font-medium mb-2 block">Payment Plan</label>
              <div className="space-y-2">
                {(Object.keys(planConfigs) as PlanType[]).map((planType) => {
                  const cfg = planConfigs[planType];
                  return (
                    <button
                      key={planType}
                      onClick={() => setCreateForm(prev => ({ ...prev, planType }))}
                      className={cn(
                        "w-full p-4 rounded-xl border-2 transition-all text-left",
                        createForm.planType === planType ? "border-primary bg-primary/10" : "border-border bg-secondary"
                      )}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold">{cfg.label}</p>
                        {cfg.interestRate === 0 ? (
                          <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full">Interest-free</span>
                        ) : (
                          <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">{cfg.interestRate}% interest</span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{cfg.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Preview */}
          {createForm.amount && previewInstallments.length > 0 && (
            <div className="bg-secondary rounded-xl p-4">
              <h3 className="font-semibold mb-3">Installment Preview</h3>
              <div className="space-y-2 mb-4">
                {previewInstallments.slice(0, 4).map((inst, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs",
                        idx === 0 ? "bg-primary text-white" : "bg-tertiary"
                      )}>
                        {idx + 1}
                      </div>
                      <span className="text-sm">{inst.date}</span>
                      {idx === 0 && <span className="text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded">Due Today</span>}
                    </div>
                    <span className="font-semibold text-sm">{formatCurrency(inst.amount)}</span>
                  </div>
                ))}
                {previewInstallments.length > 4 && (
                  <p className="text-xs text-muted-foreground text-center py-2">
                    +{previewInstallments.length - 4} more installments
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-3 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Original Amount</span>
                  <span>{formatCurrency(previewAmount)}</span>
                </div>
                {config.interestRate > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Interest ({config.interestRate}%)</span>
                    <span>{formatCurrency(totalRepayable - previewAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold pt-2 border-t border-border">
                  <span>Total Repayable</span>
                  <span className="text-primary">{formatCurrency(totalRepayable)}</span>
                </div>
              </div>
            </div>
          )}

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            disabled={!createForm.customerPhone || !createForm.amount}
            onClick={handleCreatePlan}
          >
            <CreditCard className="w-5 h-5 mr-2" />
            Create Payment Plan
          </Button>
        </div>

        {/* Confirmation Dialog */}
        <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Confirm BNPL Plan</DialogTitle>
              <DialogDescription>
                Review the payment plan details before creating
              </DialogDescription>
            </DialogHeader>
            {createdPlan && (
              <div className="space-y-4 py-4">
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                  <p className="text-3xl font-bold">{formatCurrency(createdPlan.totalRepayable)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    in {createdPlan.totalInstallments} installments
                  </p>
                </div>

                <div className="bg-secondary rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Customer</span>
                    <span>{createdPlan.customerPhone}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Plan Type</span>
                    <span>{planConfigs[createdPlan.planType].label}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Installment Amount</span>
                    <span>{formatCurrency(createdPlan.installmentAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">First Payment</span>
                    <span>{createdPlan.installments[0].date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-success/10 rounded-lg">
                  <Zap className="w-4 h-4 text-success" />
                  <span className="text-sm text-success">Instant approval (&lt;2 seconds)</span>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setConfirmDialogOpen(false)} className="flex-1 h-12">
                    Cancel
                  </Button>
                  <Button onClick={confirmCreatePlan} className="flex-1 h-12 gradient-card">
                    <Check className="w-4 h-4 mr-1" /> Create Plan
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Success Dialog */}
        <Dialog open={successDialogOpen} onOpenChange={setSuccessDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center text-success">Plan Created!</DialogTitle>
            </DialogHeader>
            <div className="py-4 text-center">
              <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <p className="text-lg font-semibold">BNPL Plan Active</p>
              <p className="text-muted-foreground mt-1">
                The payment plan has been created and the customer has been notified.
              </p>
            </div>
            <Button onClick={() => { setSuccessDialogOpen(false); setStep("dashboard"); }} className="w-full h-12 gradient-card">
              Done
            </Button>
          </DialogContent>
        </Dialog>
      </PageLayout>
    );
  }

  // Payment Schedule View
  if (step === "schedule") {
    // Group events by date
    const groupedEvents = calendarEvents.reduce((acc, event) => {
      if (!acc[event.date]) acc[event.date] = [];
      acc[event.date].push(event);
      return acc;
    }, {} as Record<string, typeof calendarEvents>);

    const sortedDates = Object.keys(groupedEvents).sort();

    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="Payment Schedule" />
        <div className="py-4 px-4 space-y-4">
          {/* Summary */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Upcoming Payments</span>
            </div>
            <p className="text-2xl font-bold">
              {formatCurrency(calendarEvents.reduce((sum, e) => sum + e.amount, 0))}
            </p>
            <p className="text-sm opacity-80">{calendarEvents.length} scheduled deductions</p>
          </div>

          {/* Mini Calendar Preview */}
          <div className="bg-secondary rounded-xl p-4">
            <h3 className="font-semibold mb-3">This Week</h3>
            <div className="grid grid-cols-7 gap-1 text-center">
              {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                <div key={i} className="text-xs text-muted-foreground py-1">{day}</div>
              ))}
              {Array.from({ length: 7 }, (_, i) => {
                const date = new Date();
                date.setDate(date.getDate() + i);
                const dateStr = date.toISOString().split('T')[0];
                const hasPayments = groupedEvents[dateStr]?.length > 0;
                return (
                  <div
                    key={i}
                    className={cn(
                      "aspect-square flex items-center justify-center rounded-lg text-sm",
                      i === 0 ? "bg-primary text-white" : hasPayments ? "bg-primary/20 text-primary font-semibold" : "bg-tertiary"
                    )}
                  >
                    {date.getDate()}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scheduled Payments List */}
          <div className="space-y-3">
            <h3 className="font-semibold">Scheduled Deductions</h3>
            {sortedDates.slice(0, 10).map((date) => (
              <div key={date} className="bg-secondary rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold">{date}</p>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                    {groupedEvents[date].length} payments
                  </span>
                </div>
                <div className="space-y-2">
                  {groupedEvents[date].map((event, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center">
                          <Users className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{event.customer}</p>
                          <p className="text-xs text-muted-foreground">{planConfigs[event.planType].label}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-sm">{formatCurrency(event.amount)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {sortedDates.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No scheduled payments</p>
              </div>
            )}
          </div>
        </div>
      </PageLayout>
    );
  }

  // Settlements View
  if (step === "settlements") {
    const pendingSettlements = mockSettlements.filter(s => s.status === "pending");
    const completedSettlements = mockSettlements.filter(s => s.status === "completed");
    const nextSettlement = pendingSettlements[0];

    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="Settlements" />
        <div className="py-4 px-4 space-y-4">
          {/* T+1 Info */}
          <div className="bg-gradient-to-br from-success to-green-600 rounded-xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Timer className="w-5 h-5" />
              <span className="font-medium">T+1 Settlement</span>
            </div>
            <p className="text-sm opacity-90">
              BNPL payments are settled to your bank account on the next business day.
            </p>
          </div>

          {/* Next Settlement */}
          {nextSettlement && (
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Next Settlement</h3>
                <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full animate-pulse">
                  Processing
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{nextSettlement.date}</p>
                  <p className="text-2xl font-bold text-success">{formatCurrency(nextSettlement.amount)}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-success" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Reference: {nextSettlement.reference}
              </p>
            </div>
          )}

          {/* Settlement Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary rounded-xl p-4 text-center">
              <p className="text-xs text-muted-foreground">Pending</p>
              <p className="text-xl font-bold text-primary">
                {formatCurrency(pendingSettlements.reduce((sum, s) => sum + s.amount, 0))}
              </p>
              <p className="text-xs text-muted-foreground">{pendingSettlements.length} settlements</p>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center">
              <p className="text-xs text-muted-foreground">Completed</p>
              <p className="text-xl font-bold text-success">
                {formatCurrency(completedSettlements.reduce((sum, s) => sum + s.amount, 0))}
              </p>
              <p className="text-xs text-muted-foreground">{completedSettlements.length} settlements</p>
            </div>
          </div>

          {/* Settlement History */}
          <div className="space-y-3">
            <h3 className="font-semibold">Settlement History</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {mockSettlements.map((settlement) => (
                <div
                  key={settlement.id}
                  className="bg-secondary rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        settlement.status === "completed" ? "bg-success/20" : "bg-primary/20"
                      )}>
                        {settlement.status === "completed" ? (
                          <CheckCircle2 className="w-5 h-5 text-success" />
                        ) : (
                          <RefreshCw className="w-5 h-5 text-primary animate-spin" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">{formatCurrency(settlement.amount)}</p>
                        <p className="text-xs text-muted-foreground">{settlement.date}</p>
                      </div>
                    </div>
                    <span className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      settlement.status === "completed" ? "bg-success/20 text-success" : "bg-primary/20 text-primary"
                    )}>
                      {settlement.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{settlement.reference}</span>
                    <span className="text-muted-foreground">{settlement.plans.length} plans</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  // POS Integration View
  if (step === "integration") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="POS Integration" />
        <div className="py-4 px-4 space-y-4">
          {/* Info */}
          <div className="bg-tertiary rounded-xl p-4 flex items-start gap-3">
            <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">Quick Approval Flow</p>
              <p className="text-muted-foreground mt-1">
                BNPL is integrated directly into your POS. Approval takes less than 2 seconds.
              </p>
            </div>
          </div>

          {/* Checkout Preview */}
          <div className="bg-secondary rounded-xl p-4">
            <h3 className="font-semibold mb-3">How BNPL Appears at Checkout</h3>
            
            {/* Mock POS Screen */}
            <div className="bg-background border border-border rounded-xl overflow-hidden">
              {/* Header */}
              <div className="bg-tertiary p-3 flex items-center justify-between">
                <span className="text-sm font-medium">Checkout</span>
                <span className="text-xs text-muted-foreground">Total: R2,500.00</span>
              </div>
              
              {/* Payment Options */}
              <div className="p-3 space-y-2">
                <p className="text-xs text-muted-foreground mb-2">Select Payment Method</p>
                
                <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
                  <Wallet className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">Pay Now</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg border-2 border-primary bg-primary/5">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <span className="text-sm font-medium">Pay in 4</span>
                    <p className="text-xs text-muted-foreground">R625.00 today, then R625.00 every 2 weeks</p>
                  </div>
                  <Check className="w-4 h-4 text-primary" />
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                  <div className="flex-1">
                    <span className="text-sm">Pay in 6</span>
                    <p className="text-xs text-muted-foreground">R416.67 today, then 5 more payments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Approval Flow */}
          <div className="bg-secondary rounded-xl p-4">
            <h3 className="font-semibold mb-3">Approval Flow</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="font-medium text-sm">Customer Selects BNPL</p>
                  <p className="text-xs text-muted-foreground">Customer chooses BNPL at checkout</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="font-medium text-sm">Phone Number Entry</p>
                  <p className="text-xs text-muted-foreground">Customer enters their phone number</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="font-medium text-sm">Instant Approval</p>
                  <p className="text-xs text-muted-foreground">Credit check & approval in &lt;2 seconds</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-success text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  4
                </div>
                <div>
                  <p className="font-medium text-sm">Payment Confirmed</p>
                  <p className="text-xs text-muted-foreground">First installment paid, plan activated</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
            <h3 className="font-semibold mb-3">BNPL Performance</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs opacity-80">Avg. Approval Time</p>
                <p className="text-xl font-bold">1.2s</p>
              </div>
              <div>
                <p className="text-xs opacity-80">Approval Rate</p>
                <p className="text-xl font-bold">87%</p>
              </div>
              <div>
                <p className="text-xs opacity-80">Avg. Order Value</p>
                <p className="text-xl font-bold">R3,450</p>
              </div>
              <div>
                <p className="text-xs opacity-80">Repeat Usage</p>
                <p className="text-xl font-bold">62%</p>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-secondary rounded-xl p-4 space-y-3">
            <h3 className="font-semibold">Settings</h3>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <div>
                <p className="text-sm font-medium">Enable BNPL</p>
                <p className="text-xs text-muted-foreground">Show BNPL option at checkout</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-success relative">
                <div className="w-5 h-5 rounded-full bg-white absolute right-0.5 top-0.5 shadow" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <div>
                <p className="text-sm font-medium">Auto-select 4-Pay</p>
                <p className="text-xs text-muted-foreground">Default to 4-pay plan</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-tertiary relative">
                <div className="w-5 h-5 rounded-full bg-white absolute left-0.5 top-0.5 shadow" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">Min Amount Threshold</p>
                <p className="text-xs text-muted-foreground">Only show for orders over R100</p>
              </div>
              <span className="text-sm font-semibold">R100</span>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  return null;
}
