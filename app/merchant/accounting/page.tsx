"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search, Plus, ArrowUpRight, ArrowDownLeft, Filter, Download,
  Calendar, DollarSign, TrendingUp, TrendingDown, Building, CreditCard,
  FileText, Receipt, PieChart, BarChart3, ChevronRight, Check, X,
  Eye, EyeOff, RefreshCw, MoreHorizontal, Send, Printer, Clock,
  User, Banknote, Wallet, Briefcase, Package, Users, AlertTriangle
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const formatCurrency = (amount: number) => 
  `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Chart of Accounts
type AccountType = "asset" | "liability" | "equity" | "revenue" | "expense";

interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  balance: number;
  parent?: string;
}

const defaultAccounts: Account[] = [
  // Assets
  { id: "1", code: "1000", name: "Bank Accounts", type: "asset", balance: 125000 },
  { id: "2", code: "1001", name: "Business Bank Account", type: "asset", balance: 85000, parent: "1" },
  { id: "3", code: "1002", name: "Savings Account", type: "asset", balance: 40000, parent: "1" },
  { id: "4", code: "1100", name: "Accounts Receivable", type: "asset", balance: 45000 },
  { id: "5", code: "1200", name: "Inventory", type: "asset", balance: 32000 },
  { id: "6", code: "1300", name: "Cash on Hand", type: "asset", balance: 5000 },
  
  // Liabilities
  { id: "7", code: "2000", name: "Accounts Payable", type: "liability", balance: -28500 },
  { id: "8", code: "2100", name: "VAT Payable", type: "liability", balance: -8500 },
  { id: "9", code: "2200", name: "PAYE Payable", type: "liability", balance: -12000 },
  { id: "10", code: "2300", name: "UIF Payable", type: "liability", balance: -2000 },
  
  // Equity
  { id: "11", code: "3000", name: "Owner's Equity", type: "equity", balance: -100000 },
  { id: "12", code: "3100", name: "Retained Earnings", type: "equity", balance: -45000 },
  
  // Revenue
  { id: "13", code: "4000", name: "Sales Revenue", type: "revenue", balance: -285000 },
  { id: "14", code: "4100", name: "Service Revenue", type: "revenue", balance: -45000 },
  { id: "15", code: "4200", name: "Other Income", type: "revenue", balance: -5000 },
  
  // Expenses
  { id: "16", code: "5000", name: "Cost of Goods Sold", type: "expense", balance: 125000 },
  { id: "17", code: "5100", name: "Rent Expense", type: "expense", balance: 18000 },
  { id: "18", code: "5200", name: "Utilities", type: "expense", balance: 8500 },
  { id: "19", code: "5300", name: "Salaries & Wages", type: "expense", balance: 95000 },
  { id: "20", code: "5400", name: "Marketing", type: "expense", balance: 12000 },
  { id: "21", code: "5500", name: "Bank Charges", type: "expense", balance: 2500 },
];

// Transactions
interface Transaction {
  id: string;
  date: string;
  type: "invoice" | "bill" | "payment" | "receipt" | "journal";
  reference: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  status: "draft" | "pending" | "approved" | "paid";
  contact?: string;
  dueDate?: string;
  paidAt?: string;
}

const mockTransactions: Transaction[] = [
  { id: "1", date: "2024-02-16", type: "receipt", reference: "REC-001", description: "Daily Sales - POS", debitAccount: "1001", creditAccount: "4000", amount: 15420, status: "approved" },
  { id: "2", date: "2024-02-16", type: "payment", reference: "PAY-001", description: "Stock Purchase", debitAccount: "1200", creditAccount: "1001", amount: 5200, status: "approved" },
  { id: "3", date: "2024-02-15", type: "invoice", reference: "INV-001", description: "Consulting Services", debitAccount: "1100", creditAccount: "4100", amount: 25000, status: "pending", contact: "ABC Corp", dueDate: "2024-03-01" },
  { id: "4", date: "2024-02-15", type: "bill", reference: "BILL-001", description: "Rent - February", debitAccount: "5100", creditAccount: "2000", amount: 15000, status: "pending", contact: "Property Owner", dueDate: "2024-02-28" },
  { id: "5", date: "2024-02-10", type: "payment", reference: "PAY-002", description: "Salaries - Feb Week 2", debitAccount: "5300", creditAccount: "1001", amount: 45000, status: "approved" },
  { id: "6", date: "2024-02-08", type: "receipt", reference: "REC-002", description: "Payment from ABC Corp", debitAccount: "1001", creditAccount: "1100", amount: 18500, status: "approved" },
  { id: "7", date: "2024-02-05", type: "bill", reference: "BILL-002", description: "Electricity Bill", debitAccount: "5200", creditAccount: "2000", amount: 1250, status: "paid", contact: "City Power", paidAt: "2024-02-10" },
  { id: "8", date: "2024-02-01", type: "payment", reference: "PAY-003", description: "VAT Payment", debitAccount: "2100", creditAccount: "1001", amount: 8500, status: "approved" },
];

type Step = "dashboard" | "transactions" | "invoices" | "bills" | "reports" | "accounts";
type FilterType = "all" | "invoice" | "bill" | "payment" | "receipt";
type ReportType = "profit_loss" | "balance_sheet" | "cash_flow" | "aged_receivables" | "aged_payables" | "vat_report" | null;

export default function AccountingPage() {
  const [step, setStep] = useState<Step>("dashboard");
  const [accounts, setAccounts] = useState<Account[]>(defaultAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  
  // Dialogs
  const [showInvoiceDialog, setShowInvoiceDialog] = useState(false);
  const [showBillDialog, setShowBillDialog] = useState(false);
  
  // Report state
  const [reportType, setReportType] = useState<ReportType>(null);
  
  // New invoice/bill forms
  const [newInvoice, setNewInvoice] = useState({
    contact: "",
    description: "",
    amount: "",
    dueDays: "30",
  });
  const [newBill, setNewBill] = useState({
    contact: "",
    description: "",
    amount: "",
    dueDays: "30",
    expenseAccount: "5100",
  });

  // Calculate summary
  const summary = useMemo(() => {
    const revenue = accounts
      .filter(a => a.type === "revenue")
      .reduce((sum, a) => sum + Math.abs(a.balance), 0);
    const expenses = accounts
      .filter(a => a.type === "expense")
      .reduce((sum, a) => sum + a.balance, 0);
    const profit = revenue - expenses;
    
    const receivables = accounts.find(a => a.code === "1100")?.balance || 0;
    const payables = Math.abs(accounts.find(a => a.code === "2000")?.balance || 0);
    const bankBalance = accounts.find(a => a.code === "1001")?.balance || 0;
    
    return { revenue, expenses, profit, receivables, payables, bankBalance };
  }, [accounts]);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      if (filterType !== "all" && t.type !== filterType) return false;
      if (searchQuery) {
        return t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
               t.reference.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [transactions, filterType, searchQuery]);

  // Grouped accounts for chart of accounts view
  const groupedAccounts = useMemo(() => {
    return {
      asset: accounts.filter(a => a.type === "asset" && !a.parent),
      liability: accounts.filter(a => a.type === "liability"),
      equity: accounts.filter(a => a.type === "equity"),
      revenue: accounts.filter(a => a.type === "revenue"),
      expense: accounts.filter(a => a.type === "expense"),
    };
  }, [accounts]);

  // Calculate report data - MUST be before any conditional returns
  const reportData = useMemo(() => {
    // Revenue accounts
    const revenueAccounts = accounts.filter(a => a.type === "revenue");
    const totalRevenue = revenueAccounts.reduce((sum, a) => sum + Math.abs(a.balance), 0);
    
    // Expense accounts
    const expenseAccounts = accounts.filter(a => a.type === "expense");
    const cogs = accounts.find(a => a.code === "5000")?.balance || 0;
    const operatingExpenses = expenseAccounts
      .filter(a => a.code !== "5000")
      .reduce((sum, a) => sum + a.balance, 0);
    const totalExpenses = expenseAccounts.reduce((sum, a) => sum + a.balance, 0);
    
    // Profit calculations
    const grossProfit = totalRevenue - cogs;
    const netProfit = grossProfit - operatingExpenses;
    
    // Asset accounts
    const assetAccounts = accounts.filter(a => a.type === "asset" && !a.parent);
    const totalAssets = assetAccounts.reduce((sum, a) => sum + a.balance, 0);
    
    // Liability accounts
    const liabilityAccounts = accounts.filter(a => a.type === "liability");
    const totalLiabilities = Math.abs(liabilityAccounts.reduce((sum, a) => sum + a.balance, 0));
    
    // Equity accounts
    const equityAccounts = accounts.filter(a => a.type === "equity");
    const totalEquity = Math.abs(equityAccounts.reduce((sum, a) => sum + a.balance, 0));
    
    // Cash flow data
    const receipts = transactions
      .filter(t => t.type === "receipt")
      .reduce((sum, t) => sum + t.amount, 0);
    const payments = transactions
      .filter(t => t.type === "payment")
      .reduce((sum, t) => sum + t.amount, 0);
    const netOperating = receipts - payments;
    
    // Aged receivables - mock data based on transactions
    const outstandingInvoices = transactions.filter(t => t.type === "invoice" && t.status === "pending");
    const agedReceivables = {
      current: outstandingInvoices.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysUntilDue = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        return daysUntilDue > 0;
      }).reduce((sum, t) => sum + t.amount, 0),
      days30: outstandingInvoices.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast >= 1 && daysPast <= 30;
      }).reduce((sum, t) => sum + t.amount, 0),
      days60: outstandingInvoices.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast > 30 && daysPast <= 60;
      }).reduce((sum, t) => sum + t.amount, 0),
      days90: outstandingInvoices.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast > 60 && daysPast <= 90;
      }).reduce((sum, t) => sum + t.amount, 0),
      days120Plus: outstandingInvoices.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast > 90;
      }).reduce((sum, t) => sum + t.amount, 0),
    };
    
    // Aged payables - mock data based on transactions
    const outstandingBills = transactions.filter(t => t.type === "bill" && t.status === "pending");
    const agedPayables = {
      current: outstandingBills.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysUntilDue = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        return daysUntilDue > 0;
      }).reduce((sum, t) => sum + t.amount, 0),
      days30: outstandingBills.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast >= 1 && daysPast <= 30;
      }).reduce((sum, t) => sum + t.amount, 0),
      days60: outstandingBills.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast > 30 && daysPast <= 60;
      }).reduce((sum, t) => sum + t.amount, 0),
      days90: outstandingBills.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast > 60 && daysPast <= 90;
      }).reduce((sum, t) => sum + t.amount, 0),
      days120Plus: outstandingBills.filter(t => {
        const dueDate = new Date(t.dueDate || "");
        const daysPast = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysPast > 90;
      }).reduce((sum, t) => sum + t.amount, 0),
    };
    
    // VAT calculations (15% South African VAT)
    const vatRate = 0.15;
    const outputVAT = totalRevenue * vatRate;
    const inputVAT = totalExpenses * vatRate;
    const netVAT = outputVAT - inputVAT;
    
    return {
      revenueAccounts,
      totalRevenue,
      expenseAccounts,
      cogs,
      operatingExpenses,
      totalExpenses,
      grossProfit,
      netProfit,
      assetAccounts,
      totalAssets,
      liabilityAccounts,
      totalLiabilities,
      equityAccounts,
      totalEquity,
      receipts,
      payments,
      netOperating,
      agedReceivables,
      agedPayables,
      outstandingInvoices,
      outstandingBills,
      outputVAT,
      inputVAT,
      netVAT,
    };
  }, [accounts, transactions]);

  // Create invoice
  const createInvoice = () => {
    const invoice: Transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      type: "invoice",
      reference: `INV-${String(transactions.filter(t => t.type === "invoice").length + 1).padStart(3, "0")}`,
      description: newInvoice.description,
      debitAccount: "1100",
      creditAccount: "4000",
      amount: parseFloat(newInvoice.amount),
      status: "pending",
      contact: newInvoice.contact,
      dueDate: new Date(Date.now() + parseInt(newInvoice.dueDays) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    };
    setTransactions([invoice, ...transactions]);
    setShowInvoiceDialog(false);
    setNewInvoice({ contact: "", description: "", amount: "", dueDays: "30" });
  };

  // Create bill
  const createBill = () => {
    const bill: Transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      type: "bill",
      reference: `BILL-${String(transactions.filter(t => t.type === "bill").length + 1).padStart(3, "0")}`,
      description: newBill.description,
      debitAccount: newBill.expenseAccount,
      creditAccount: "2000",
      amount: parseFloat(newBill.amount),
      status: "pending",
      contact: newBill.contact,
      dueDate: new Date(Date.now() + parseInt(newBill.dueDays) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    };
    setTransactions([bill, ...transactions]);
    setShowBillDialog(false);
    setNewBill({ contact: "", description: "", amount: "", dueDays: "30", expenseAccount: "5100" });
  };

  // Dashboard
  if (step === "dashboard") {
    return (
      <PageLayout mode="merchant">
        <Header title="Accounting" />
        <div className="py-4 px-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Financial Overview</h2>
            <Button onClick={() => setStep("transactions")} variant="outline" className="h-10">
              <Eye className="w-4 h-4 mr-1" /> View All
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">Revenue</span>
              </div>
              <p className="text-2xl font-bold text-green-500">{formatCurrency(summary.revenue)}</p>
            </div>
            <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-red-500" />
                <span className="text-sm text-muted-foreground">Expenses</span>
              </div>
              <p className="text-2xl font-bold text-red-500">{formatCurrency(summary.expenses)}</p>
            </div>
          </div>

          {/* Profit */}
          <div className={cn(
            "rounded-2xl p-4",
            summary.profit >= 0 ? "bg-gradient-to-br from-primary/20 to-primary/10" : "bg-gradient-to-br from-orange-500/20 to-orange-600/10"
          )}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Net Profit</p>
                <p className={cn("text-3xl font-bold", summary.profit >= 0 ? "text-primary" : "text-orange-500")}>
                  {formatCurrency(summary.profit)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Margin</p>
                <p className={cn("text-xl font-bold", summary.profit >= 0 ? "text-primary" : "text-orange-500")}>
                  {((summary.profit / summary.revenue) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowInvoiceDialog(true)}
              className="bg-secondary rounded-xl p-4 flex items-center gap-3 hover:bg-tertiary transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-left">
                <p className="font-medium">New Invoice</p>
                <p className="text-xs text-muted-foreground">Create & send</p>
              </div>
            </button>
            <button
              onClick={() => setShowBillDialog(true)}
              className="bg-secondary rounded-xl p-4 flex items-center gap-3 hover:bg-tertiary transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                <Receipt className="w-6 h-6 text-red-500" />
              </div>
              <div className="text-left">
                <p className="font-medium">New Bill</p>
                <p className="text-xs text-muted-foreground">Record expense</p>
              </div>
            </button>
          </div>

          {/* Bank & Cash */}
          <div className="bg-secondary rounded-2xl p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Building className="w-5 h-5 text-primary" />
              Bank & Cash
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Business Account</span>
                <span className="font-bold text-primary">{formatCurrency(summary.bankBalance)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Accounts Receivable</span>
                <span className="font-semibold">{formatCurrency(summary.receivables)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Accounts Payable</span>
                <span className="font-semibold text-red-500">{formatCurrency(summary.payables)}</span>
              </div>
            </div>
          </div>

          {/* Outstanding Items */}
          <div className="bg-secondary rounded-2xl p-4">
            <h3 className="font-semibold mb-3">Outstanding Items</h3>
            <div className="space-y-2">
              {transactions.filter(t => t.status === "pending").slice(0, 4).map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-2 rounded-lg bg-tertiary">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    t.type === "invoice" ? "bg-green-500/20" : "bg-red-500/20"
                  )}>
                    {t.type === "invoice" ? (
                      <FileText className="w-5 h-5 text-green-500" />
                    ) : (
                      <Receipt className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t.description}</p>
                    <p className="text-xs text-muted-foreground">{t.reference}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn("font-semibold", t.type === "invoice" ? "text-green-500" : "text-red-500")}>
                      {t.type === "invoice" ? "+" : "-"}{formatCurrency(t.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">Due: {t.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Reports */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setStep("reports")}
              className="bg-secondary rounded-xl p-4 flex items-center gap-3 hover:bg-tertiary transition-colors"
            >
              <BarChart3 className="w-6 h-6 text-primary" />
              <span className="font-medium">Reports</span>
            </button>
            <button
              onClick={() => setStep("accounts")}
              className="bg-secondary rounded-xl p-4 flex items-center gap-3 hover:bg-tertiary transition-colors"
            >
              <PieChart className="w-6 h-6 text-primary" />
              <span className="font-medium">Chart of Accounts</span>
            </button>
          </div>
        </div>

        {/* Invoice Dialog */}
        <Dialog open={showInvoiceDialog} onOpenChange={setShowInvoiceDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Invoice</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Customer Name</label>
                <Input
                  value={newInvoice.contact}
                  onChange={(e) => setNewInvoice(prev => ({ ...prev, contact: e.target.value }))}
                  placeholder="Customer name"
                  className="h-12 bg-secondary border-0"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <Input
                  value={newInvoice.description}
                  onChange={(e) => setNewInvoice(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="What is this invoice for?"
                  className="h-12 bg-secondary border-0"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Amount (R)</label>
                  <Input
                    type="number"
                    value={newInvoice.amount}
                    onChange={(e) => setNewInvoice(prev => ({ ...prev, amount: e.target.value }))}
                    placeholder="0.00"
                    className="h-12 bg-secondary border-0"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Due In (Days)</label>
                  <Input
                    type="number"
                    value={newInvoice.dueDays}
                    onChange={(e) => setNewInvoice(prev => ({ ...prev, dueDays: e.target.value }))}
                    className="h-12 bg-secondary border-0"
                  />
                </div>
              </div>
              <Button 
                className="w-full h-12 gradient-card" 
                disabled={!newInvoice.contact || !newInvoice.amount}
                onClick={createInvoice}
              >
                <Send className="w-4 h-4 mr-2" /> Create Invoice
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bill Dialog */}
        <Dialog open={showBillDialog} onOpenChange={setShowBillDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Record Bill</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Supplier Name</label>
                <Input
                  value={newBill.contact}
                  onChange={(e) => setNewBill(prev => ({ ...prev, contact: e.target.value }))}
                  placeholder="Supplier name"
                  className="h-12 bg-secondary border-0"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <Input
                  value={newBill.description}
                  onChange={(e) => setNewBill(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="What is this bill for?"
                  className="h-12 bg-secondary border-0"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Expense Account</label>
                <select
                  value={newBill.expenseAccount}
                  onChange={(e) => setNewBill(prev => ({ ...prev, expenseAccount: e.target.value }))}
                  className="w-full h-12 bg-secondary rounded-xl px-4 border-0 text-sm"
                >
                  {accounts.filter(a => a.type === "expense").map(a => (
                    <option key={a.id} value={a.code}>{a.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Amount (R)</label>
                  <Input
                    type="number"
                    value={newBill.amount}
                    onChange={(e) => setNewBill(prev => ({ ...prev, amount: e.target.value }))}
                    placeholder="0.00"
                    className="h-12 bg-secondary border-0"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Due In (Days)</label>
                  <Input
                    type="number"
                    value={newBill.dueDays}
                    onChange={(e) => setNewBill(prev => ({ ...prev, dueDays: e.target.value }))}
                    className="h-12 bg-secondary border-0"
                  />
                </div>
              </div>
              <Button 
                className="w-full h-12 gradient-card" 
                disabled={!newBill.contact || !newBill.amount}
                onClick={createBill}
              >
                <Receipt className="w-4 h-4 mr-2" /> Record Bill
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </PageLayout>
    );
  }

  // Transactions List
  if (step === "transactions") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="Transactions" />
        <div className="py-4 px-4 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions..."
                className="pl-9 h-10 bg-secondary border-0"
              />
            </div>
            <Button onClick={() => setShowInvoiceDialog(true)} className="gradient-card h-10">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {(["all", "invoice", "bill", "payment", "receipt"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  filterType === type ? "gradient-card text-white" : "bg-secondary text-muted-foreground"
                )}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filteredTransactions.map((txn) => (
              <div key={txn.id} className="bg-secondary rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    txn.type === "invoice" || txn.type === "receipt" ? "bg-green-500/20" : "bg-red-500/20"
                  )}>
                    {txn.type === "invoice" && <FileText className="w-5 h-5 text-green-500" />}
                    {txn.type === "bill" && <Receipt className="w-5 h-5 text-red-500" />}
                    {txn.type === "payment" && <ArrowUpRight className="w-5 h-5 text-red-500" />}
                    {txn.type === "receipt" && <ArrowDownLeft className="w-5 h-5 text-green-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{txn.description}</p>
                    <p className="text-xs text-muted-foreground">{txn.reference}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "font-bold",
                      txn.type === "invoice" || txn.type === "receipt" ? "text-green-500" : "text-red-500"
                    )}>
                      {txn.type === "invoice" || txn.type === "receipt" ? "+" : "-"}{formatCurrency(txn.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">{txn.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    txn.status === "paid" || txn.status === "approved" ? "bg-green-500/20 text-green-500" :
                    txn.status === "pending" ? "bg-yellow-500/20 text-yellow-500" : "bg-gray-500/20 text-gray-500"
                  )}>
                    {txn.status}
                  </span>
                  {txn.contact && (
                    <span className="text-xs text-muted-foreground">{txn.contact}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageLayout>
    );
  }

  // Reports
  if (step === "reports") {
    // Profit & Loss Report
    if (reportType === "profit_loss") {
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setReportType(null)} title="Profit & Loss Report" />
          <div className="py-4 px-4 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              For the period ended {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            
            {/* Revenue Section */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-green-500 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> Revenue
              </h3>
              <div className="space-y-2">
                {reportData.revenueAccounts.map((account) => (
                  <div key={account.id} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-12">{account.code}</span>
                      <span>{account.name}</span>
                    </div>
                    <span className="font-medium text-green-500">{formatCurrency(Math.abs(account.balance))}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Revenue</span>
                <span className="font-bold text-green-500">{formatCurrency(reportData.totalRevenue)}</span>
              </div>
            </div>
            
            {/* Cost of Goods Sold */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-red-500 flex items-center gap-2">
                <Package className="w-5 h-5" /> Cost of Goods Sold
              </h3>
              <div className="flex justify-between items-center py-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-12">5000</span>
                  <span>Cost of Goods Sold</span>
                </div>
                <span className="font-medium text-red-500">{formatCurrency(reportData.cogs)}</span>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total COGS</span>
                <span className="font-bold text-red-500">{formatCurrency(reportData.cogs)}</span>
              </div>
            </div>
            
            {/* Gross Profit */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Gross Profit</p>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(reportData.grossProfit)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Gross Margin</p>
                  <p className="text-xl font-bold text-primary">
                    {reportData.totalRevenue > 0 ? ((reportData.grossProfit / reportData.totalRevenue) * 100).toFixed(1) : 0}%
                  </p>
                </div>
              </div>
            </div>
            
            {/* Operating Expenses */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-orange-500 flex items-center gap-2">
                <TrendingDown className="w-5 h-5" /> Operating Expenses
              </h3>
              <div className="space-y-2">
                {reportData.expenseAccounts.filter(a => a.code !== "5000").map((account) => (
                  <div key={account.id} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-12">{account.code}</span>
                      <span>{account.name}</span>
                    </div>
                    <span className="font-medium text-red-500">{formatCurrency(account.balance)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Operating Expenses</span>
                <span className="font-bold text-red-500">{formatCurrency(reportData.operatingExpenses)}</span>
              </div>
            </div>
            
            {/* Net Profit */}
            <div className={cn(
              "rounded-2xl p-4",
              reportData.netProfit >= 0 ? "bg-gradient-to-r from-green-500/20 to-green-600/10" : "bg-gradient-to-r from-red-500/20 to-red-600/10"
            )}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Net Profit</p>
                  <p className={cn("text-2xl font-bold", reportData.netProfit >= 0 ? "text-green-500" : "text-red-500")}>
                    {formatCurrency(reportData.netProfit)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Net Margin</p>
                  <p className={cn("text-xl font-bold", reportData.netProfit >= 0 ? "text-green-500" : "text-red-500")}>
                    {reportData.totalRevenue > 0 ? ((reportData.netProfit / reportData.totalRevenue) * 100).toFixed(1) : 0}%
                  </p>
                </div>
              </div>
            </div>
            
            {/* Export */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Printer className="w-4 h-4 mr-1" /> Print
              </Button>
            </div>
          </div>
        </PageLayout>
      );
    }
    
    // Balance Sheet Report
    if (reportType === "balance_sheet") {
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setReportType(null)} title="Balance Sheet" />
          <div className="py-4 px-4 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              As at {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            
            {/* Assets */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-primary flex items-center gap-2">
                <Banknote className="w-5 h-5" /> Assets
              </h3>
              <div className="space-y-2">
                {/* Current Assets */}
                <div className="text-sm font-medium text-muted-foreground pt-1">Current Assets</div>
                {accounts.filter(a => a.type === "asset").map((account) => (
                  <div key={account.id} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-12">{account.code}</span>
                      <span className={cn(account.parent ? "pl-4 text-sm" : "")}>{account.name}</span>
                    </div>
                    <span className="font-medium">{formatCurrency(account.balance)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Assets</span>
                <span className="font-bold text-primary">{formatCurrency(reportData.totalAssets)}</span>
              </div>
            </div>
            
            {/* Liabilities */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-red-500 flex items-center gap-2">
                <CreditCard className="w-5 h-5" /> Liabilities
              </h3>
              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground pt-1">Current Liabilities</div>
                {reportData.liabilityAccounts.map((account) => (
                  <div key={account.id} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-12">{account.code}</span>
                      <span>{account.name}</span>
                    </div>
                    <span className="font-medium text-red-500">{formatCurrency(Math.abs(account.balance))}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Liabilities</span>
                <span className="font-bold text-red-500">{formatCurrency(reportData.totalLiabilities)}</span>
              </div>
            </div>
            
            {/* Equity */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-green-500 flex items-center gap-2">
                <Briefcase className="w-5 h-5" /> Equity
              </h3>
              <div className="space-y-2">
                {reportData.equityAccounts.map((account) => (
                  <div key={account.id} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-12">{account.code}</span>
                      <span>{account.name}</span>
                    </div>
                    <span className="font-medium text-green-500">{formatCurrency(Math.abs(account.balance))}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Equity</span>
                <span className="font-bold text-green-500">{formatCurrency(reportData.totalEquity)}</span>
              </div>
            </div>
            
            {/* Accounting Equation Verification */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-center">Accounting Equation</h3>
              <div className="space-y-2 text-center">
                <p className="text-sm">Assets = Liabilities + Equity</p>
                <p className="font-mono font-bold">
                  {formatCurrency(reportData.totalAssets)} = {formatCurrency(reportData.totalLiabilities)} + {formatCurrency(reportData.totalEquity)}
                </p>
                <div className={cn(
                  "text-sm font-medium pt-2",
                  Math.abs(reportData.totalAssets - (reportData.totalLiabilities + reportData.totalEquity)) < 0.01 
                    ? "text-green-500" 
                    : "text-red-500"
                )}>
                  {Math.abs(reportData.totalAssets - (reportData.totalLiabilities + reportData.totalEquity)) < 0.01 
                    ? "✓ Balanced" 
                    : "⚠ Imbalanced"}
                </div>
              </div>
            </div>
            
            {/* Export */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Printer className="w-4 h-4 mr-1" /> Print
              </Button>
            </div>
          </div>
        </PageLayout>
      );
    }
    
    // Cash Flow Report
    if (reportType === "cash_flow") {
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setReportType(null)} title="Cash Flow Statement" />
          <div className="py-4 px-4 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              For the period ended {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            
            {/* Operating Activities */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-primary flex items-center gap-2">
                <RefreshCw className="w-5 h-5" /> Operating Activities
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <ArrowDownLeft className="w-4 h-4 text-green-500" />
                    <span>Receipts from Customers</span>
                  </div>
                  <span className="font-medium text-green-500">+{formatCurrency(reportData.receipts)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                    <span>Payments to Suppliers</span>
                  </div>
                  <span className="font-medium text-red-500">-{formatCurrency(reportData.payments)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Net Cash from Operating</span>
                <span className={cn("font-bold", reportData.netOperating >= 0 ? "text-green-500" : "text-red-500")}>
                  {formatCurrency(reportData.netOperating)}
                </span>
              </div>
            </div>
            
            {/* Investing Activities */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-orange-500 flex items-center gap-2">
                <Package className="w-5 h-5" /> Investing Activities
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                    <span>Asset Purchases</span>
                  </div>
                  <span className="font-medium text-red-500">-{formatCurrency(0)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Net Cash from Investing</span>
                <span className="font-bold text-red-500">-{formatCurrency(0)}</span>
              </div>
            </div>
            
            {/* Financing Activities */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-purple-500 flex items-center gap-2">
                <Wallet className="w-5 h-5" /> Financing Activities
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <ArrowDownLeft className="w-4 h-4 text-green-500" />
                    <span>Owner Contributions</span>
                  </div>
                  <span className="font-medium text-green-500">+{formatCurrency(0)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                    <span>Owner Drawings</span>
                  </div>
                  <span className="font-medium text-red-500">-{formatCurrency(0)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Net Cash from Financing</span>
                <span className="font-bold">{formatCurrency(0)}</span>
              </div>
            </div>
            
            {/* Net Cash Flow */}
            <div className={cn(
              "rounded-2xl p-4",
              reportData.netOperating >= 0 ? "bg-gradient-to-r from-green-500/20 to-green-600/10" : "bg-gradient-to-r from-red-500/20 to-red-600/10"
            )}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Net Cash Flow</p>
                  <p className={cn("text-2xl font-bold", reportData.netOperating >= 0 ? "text-green-500" : "text-red-500")}>
                    {formatCurrency(reportData.netOperating)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Opening Balance</p>
                  <p className="text-xl font-bold">{formatCurrency(summary.bankBalance - reportData.netOperating)}</p>
                </div>
              </div>
            </div>
            
            {/* Closing Balance */}
            <div className="bg-secondary rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Closing Bank Balance</span>
                <span className="font-bold text-primary">{formatCurrency(summary.bankBalance)}</span>
              </div>
            </div>
            
            {/* Export */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Printer className="w-4 h-4 mr-1" /> Print
              </Button>
            </div>
          </div>
        </PageLayout>
      );
    }
    
    // Aged Receivables Report
    if (reportType === "aged_receivables") {
      const totalReceivables = reportData.agedReceivables.current + reportData.agedReceivables.days30 + 
        reportData.agedReceivables.days60 + reportData.agedReceivables.days90 + reportData.agedReceivables.days120Plus;
      
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setReportType(null)} title="Aged Receivables" />
          <div className="py-4 px-4 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              As at {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            
            {/* Summary */}
            <div className="bg-gradient-to-r from-green-500/20 to-green-600/10 rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Total Outstanding</p>
                  <p className="text-2xl font-bold text-green-500">{formatCurrency(totalReceivables)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Invoices</p>
                  <p className="text-xl font-bold">{reportData.outstandingInvoices.length}</p>
                </div>
              </div>
            </div>
            
            {/* Aging Buckets */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Aging Summary
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Current</span>
                  <span className="font-medium text-green-500">{formatCurrency(reportData.agedReceivables.current)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">1-30 days</span>
                  <span className="font-medium">{formatCurrency(reportData.agedReceivables.days30)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">31-60 days</span>
                  <span className="font-medium text-yellow-500">{formatCurrency(reportData.agedReceivables.days60)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">61-90 days</span>
                  <span className="font-medium text-orange-500">{formatCurrency(reportData.agedReceivables.days90)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">120+ days</span>
                  <span className="font-medium text-red-500">{formatCurrency(reportData.agedReceivables.days120Plus)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total</span>
                <span className="font-bold">{formatCurrency(totalReceivables)}</span>
              </div>
            </div>
            
            {/* Outstanding Invoices List */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" /> Outstanding Invoices
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {reportData.outstandingInvoices.length === 0 ? (
                  <div className="text-center text-muted-foreground py-4">No outstanding invoices</div>
                ) : (
                  reportData.outstandingInvoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center gap-3 p-2 rounded-lg bg-tertiary">
                      <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-green-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{invoice.contact}</p>
                        <p className="text-xs text-muted-foreground">{invoice.reference} • Due: {invoice.dueDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-500">{formatCurrency(invoice.amount)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Export */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Send className="w-4 h-4 mr-1" /> Send Reminders
              </Button>
            </div>
          </div>
        </PageLayout>
      );
    }
    
    // Aged Payables Report
    if (reportType === "aged_payables") {
      const totalPayables = reportData.agedPayables.current + reportData.agedPayables.days30 + 
        reportData.agedPayables.days60 + reportData.agedPayables.days90 + reportData.agedPayables.days120Plus;
      
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setReportType(null)} title="Aged Payables" />
          <div className="py-4 px-4 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              As at {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            
            {/* Summary */}
            <div className="bg-gradient-to-r from-red-500/20 to-red-600/10 rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Total Outstanding</p>
                  <p className="text-2xl font-bold text-red-500">{formatCurrency(totalPayables)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Bills</p>
                  <p className="text-xl font-bold">{reportData.outstandingBills.length}</p>
                </div>
              </div>
            </div>
            
            {/* Aging Buckets */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Aging Summary
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Current</span>
                  <span className="font-medium text-green-500">{formatCurrency(reportData.agedPayables.current)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">1-30 days</span>
                  <span className="font-medium">{formatCurrency(reportData.agedPayables.days30)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">31-60 days</span>
                  <span className="font-medium text-yellow-500">{formatCurrency(reportData.agedPayables.days60)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">61-90 days</span>
                  <span className="font-medium text-orange-500">{formatCurrency(reportData.agedPayables.days90)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">120+ days</span>
                  <span className="font-medium text-red-500">{formatCurrency(reportData.agedPayables.days120Plus)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total</span>
                <span className="font-bold">{formatCurrency(totalPayables)}</span>
              </div>
            </div>
            
            {/* Outstanding Bills List */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Building className="w-5 h-5 text-primary" /> Outstanding Bills
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {reportData.outstandingBills.length === 0 ? (
                  <div className="text-center text-muted-foreground py-4">No outstanding bills</div>
                ) : (
                  reportData.outstandingBills.map((bill) => (
                    <div key={bill.id} className="flex items-center gap-3 p-2 rounded-lg bg-tertiary">
                      <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                        <Receipt className="w-5 h-5 text-red-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{bill.contact}</p>
                        <p className="text-xs text-muted-foreground">{bill.reference} • Due: {bill.dueDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-red-500">{formatCurrency(bill.amount)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Export */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Banknote className="w-4 h-4 mr-1" /> Schedule Payment
              </Button>
            </div>
          </div>
        </PageLayout>
      );
    }
    
    // VAT Report
    if (reportType === "vat_report") {
      return (
        <PageLayout mode="merchant">
          <Header showBack onBack={() => setReportType(null)} title="VAT Report" />
          <div className="py-4 px-4 space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              VAT201 Return - For the period ended {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            
            {/* VAT Summary */}
            <div className={cn(
              "rounded-2xl p-4",
              reportData.netVAT >= 0 ? "bg-gradient-to-r from-red-500/20 to-red-600/10" : "bg-gradient-to-r from-green-500/20 to-green-600/10"
            )}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Net VAT {reportData.netVAT >= 0 ? "Payable" : "Refundable"}</p>
                  <p className={cn("text-2xl font-bold", reportData.netVAT >= 0 ? "text-red-500" : "text-green-500")}>
                    {formatCurrency(Math.abs(reportData.netVAT))}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">VAT Rate</p>
                  <p className="text-xl font-bold">15%</p>
                </div>
              </div>
            </div>
            
            {/* Output VAT (Sales) */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-red-500 flex items-center gap-2">
                <ArrowUpRight className="w-5 h-5" /> Output VAT (on Sales)
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Total Sales (excl. VAT)</span>
                  <span className="font-medium">{formatCurrency(reportData.totalRevenue)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">VAT on Sales (15%)</span>
                  <span className="font-medium text-red-500">{formatCurrency(reportData.outputVAT)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Output VAT</span>
                <span className="font-bold text-red-500">{formatCurrency(reportData.outputVAT)}</span>
              </div>
            </div>
            
            {/* Input VAT (Purchases) */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-green-500 flex items-center gap-2">
                <ArrowDownLeft className="w-5 h-5" /> Input VAT (on Purchases)
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Total Purchases (excl. VAT)</span>
                  <span className="font-medium">{formatCurrency(reportData.totalExpenses)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">VAT on Purchases (15%)</span>
                  <span className="font-medium text-green-500">{formatCurrency(reportData.inputVAT)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Total Input VAT</span>
                <span className="font-bold text-green-500">{formatCurrency(reportData.inputVAT)}</span>
              </div>
            </div>
            
            {/* SARS Submission Format */}
            <div className="bg-secondary rounded-2xl p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" /> SARS VAT201 Summary
              </h3>
              <div className="space-y-2 font-mono text-sm">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span>Box 1 - Output VAT</span>
                  <span className="text-red-500">{formatCurrency(reportData.outputVAT)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span>Box 4 - Input VAT</span>
                  <span className="text-green-500">{formatCurrency(reportData.inputVAT)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span>Box 10 - Total Sales</span>
                  <span>{formatCurrency(reportData.totalRevenue)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span>Box 12 - Total Purchases</span>
                  <span>{formatCurrency(reportData.totalExpenses)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-border">
                <span className="font-semibold">Box 5 - VAT Payable/Refundable</span>
                <span className={cn("font-bold", reportData.netVAT >= 0 ? "text-red-500" : "text-green-500")}>
                  {formatCurrency(Math.abs(reportData.netVAT))}
                </span>
              </div>
            </div>
            
            {/* VAT Status Indicator */}
            <div className="bg-tertiary rounded-xl p-4 flex items-center gap-3">
              <AlertTriangle className={cn("w-6 h-6", reportData.netVAT >= 0 ? "text-yellow-500" : "text-green-500")} />
              <div className="flex-1">
                <p className="font-medium">{reportData.netVAT >= 0 ? "VAT Payment Due" : "VAT Refund Expected"}</p>
                <p className="text-xs text-muted-foreground">
                  {reportData.netVAT >= 0 
                    ? "Submit payment to SARS by the 25th of the following month" 
                    : "Refund will be processed by SARS within 21 business days"}
                </p>
              </div>
            </div>
            
            {/* Export */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button className="flex-1 h-10 gradient-card">
                <Send className="w-4 h-4 mr-1" /> Submit to SARS
              </Button>
            </div>
          </div>
        </PageLayout>
      );
    }
    
    // Default reports menu
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="Reports" />
        <div className="py-4 px-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              className="bg-secondary rounded-xl p-4 text-left hover:bg-tertiary transition-colors"
              onClick={() => setReportType("profit_loss")}
            >
              <BarChart3 className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">Profit & Loss</p>
              <p className="text-xs text-muted-foreground">Income vs Expenses</p>
            </button>
            <button
              className="bg-secondary rounded-xl p-4 text-left hover:bg-tertiary transition-colors"
              onClick={() => setReportType("balance_sheet")}
            >
              <PieChart className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">Balance Sheet</p>
              <p className="text-xs text-muted-foreground">Assets & Liabilities</p>
            </button>
            <button
              className="bg-secondary rounded-xl p-4 text-left hover:bg-tertiary transition-colors"
              onClick={() => setReportType("cash_flow")}
            >
              <Wallet className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">Cash Flow</p>
              <p className="text-xs text-muted-foreground">Money in & out</p>
            </button>
            <button
              className="bg-secondary rounded-xl p-4 text-left hover:bg-tertiary transition-colors"
              onClick={() => setReportType("aged_receivables")}
            >
              <Users className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">Aged Receivables</p>
              <p className="text-xs text-muted-foreground">Outstanding invoices</p>
            </button>
            <button
              className="bg-secondary rounded-xl p-4 text-left hover:bg-tertiary transition-colors"
              onClick={() => setReportType("aged_payables")}
            >
              <Building className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">Aged Payables</p>
              <p className="text-xs text-muted-foreground">Outstanding bills</p>
            </button>
            <button
              className="bg-secondary rounded-xl p-4 text-left hover:bg-tertiary transition-colors"
              onClick={() => setReportType("vat_report")}
            >
              <Receipt className="w-8 h-8 text-primary mb-2" />
              <p className="font-semibold">VAT Report</p>
              <p className="text-xs text-muted-foreground">SARS submission</p>
            </button>
          </div>

          {/* P&L Summary */}
          <div className="bg-secondary rounded-2xl p-4">
            <h3 className="font-semibold mb-4">Profit & Loss Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Revenue</span>
                <span className="font-semibold text-green-500">{formatCurrency(summary.revenue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Expenses</span>
                <span className="font-semibold text-red-500">{formatCurrency(summary.expenses)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-semibold">
                  <span>Net Profit</span>
                  <span className={cn(summary.profit >= 0 ? "text-primary" : "text-red-500")}>
                    {formatCurrency(summary.profit)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="bg-tertiary rounded-xl p-4">
            <h3 className="font-semibold mb-3">Export Reports</h3>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> Excel
              </Button>
              <Button variant="outline" className="flex-1 h-10">
                <Download className="w-4 h-4 mr-1" /> CSV
              </Button>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Chart of Accounts
  if (step === "accounts") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("dashboard")} title="Chart of Accounts" />
        <div className="py-4 px-4 space-y-4">
          {Object.entries(groupedAccounts).map(([type, typeAccounts]) => (
            <div key={type} className="space-y-2">
              <h3 className="font-semibold capitalize text-muted-foreground">{type}s</h3>
              <div className="bg-secondary rounded-xl overflow-hidden divide-y divide-border">
                {typeAccounts.map((account) => (
                  <div key={account.id} className="p-3 flex justify-between items-center">
                    <div>
                      <p className="font-medium">{account.name}</p>
                      <p className="text-xs text-muted-foreground">{account.code}</p>
                    </div>
                    <p className={cn(
                      "font-semibold",
                      account.type === "revenue" ? "text-green-500" :
                      account.type === "expense" ? "text-red-500" : "text-foreground"
                    )}>
                      {formatCurrency(Math.abs(account.balance))}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PageLayout>
    );
  }

  return null;
}
