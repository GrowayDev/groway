"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  PiggyBank,
  Building2,
  Car,
  Percent,
  ChevronRight,
  Calendar,
  Target,
  AlertCircle
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const assets = [
  { name: "Groway Wallet", type: "cash", icon: Wallet, balance: 3427.50, change: 2.5 },
  { name: "FNB Cheque Account", type: "bank", icon: Building2, balance: 15820.00, change: -1.2 },
  { name: "Capitec Savings", type: "savings", icon: PiggyBank, balance: 45000.00, change: 5.0 },
  { name: "Satrix ETF Portfolio", type: "investment", icon: TrendingUp, balance: 125000.00, change: 8.5 },
  { name: "TFSA (Tax-Free)", type: "investment", icon: Target, balance: 36000.00, change: 12.0 },
];

const liabilities = [
  { name: "Home Loan (FNB)", type: "mortgage", icon: Building2, balance: -850000.00, monthlyPayment: 8500, interestRate: 11.5 },
  { name: "Vehicle Finance (Wesbank)", type: "loan", icon: Car, balance: -125000.00, monthlyPayment: 3200, interestRate: 14.5 },
  { name: "Discovery Personal Loan", type: "loan", icon: CreditCard, balance: -42000.00, monthlyPayment: 2450, interestRate: 15.0 },
  { name: "Credit Card (FNB)", type: "credit", icon: CreditCard, balance: -8500.00, monthlyPayment: 425, interestRate: 22.0 },
];

const monthlyBudget = {
  income: 35000,
  expenses: [
    { category: "Housing", budgeted: 12000, spent: 12000 },
    { category: "Transport", budgeted: 4500, spent: 5200 },
    { category: "Groceries", budgeted: 4000, spent: 3800 },
    { category: "Utilities", budgeted: 2000, spent: 1850 },
    { category: "Insurance", budgeted: 2500, spent: 2500 },
    { category: "Entertainment", budgeted: 2000, spent: 2400 },
    { category: "Savings", budgeted: 5000, spent: 4500 },
  ]
};

export default function NetWorthPage() {
  const [period, setPeriod] = useState("month");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(Math.abs(amount));
  };

  const totalAssets = assets.reduce((sum, a) => sum + a.balance, 0);
  const totalLiabilities = Math.abs(liabilities.reduce((sum, l) => sum + l.balance, 0));
  const netWorth = totalAssets - totalLiabilities;

  const totalBudgeted = monthlyBudget.expenses.reduce((sum, e) => sum + e.budgeted, 0);
  const totalSpent = monthlyBudget.expenses.reduce((sum, e) => sum + e.spent, 0);
  const budgetRemaining = monthlyBudget.income - totalSpent;

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Net Worth & Financial Health" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Net Worth Card */}
        <Card className="mb-6 bg-gradient-to-br from-[#34ae7c] to-[#3db571] text-white overflow-hidden">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <p className="text-sm text-white/80 mb-1">Your Net Worth</p>
              <p className="text-4xl font-bold mb-2">{formatCurrency(netWorth)}</p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+R12,450 (2.1%)</span>
                </div>
                <span className="text-xs text-white/60">this month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assets vs Liabilities */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-800">Assets</span>
              </div>
              <p className="text-xl font-bold text-green-700">{formatCurrency(totalAssets)}</p>
              <p className="text-xs text-green-600 mt-1">{assets.length} accounts</p>
            </CardContent>
          </Card>
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-red-800">Liabilities</span>
              </div>
              <p className="text-xl font-bold text-red-700">{formatCurrency(totalLiabilities)}</p>
              <p className="text-xs text-red-600 mt-1">{liabilities.length} debts</p>
            </CardContent>
          </Card>
        </div>

        {/* Financial Health Score */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Financial Health Score</CardTitle>
              <span className="text-2xl font-bold text-[#34ae7c]">72</span>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={72} className="h-3 mb-4" />
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2 rounded-lg bg-secondary">
                <p className="text-xs text-muted-foreground">Savings Rate</p>
                <p className="font-bold text-green-600">18%</p>
              </div>
              <div className="p-2 rounded-lg bg-secondary">
                <p className="text-xs text-muted-foreground">Debt Ratio</p>
                <p className="font-bold text-yellow-600">45%</p>
              </div>
              <div className="p-2 rounded-lg bg-secondary">
                <p className="text-xs text-muted-foreground">Emergency</p>
                <p className="font-bold text-green-600">2.1 mo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assets Breakdown */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Assets</CardTitle>
              <Link href="/consumer/assets" className="text-xs text-[#34ae7c]">View all</Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {assets.map((asset, i) => {
              const Icon = asset.icon;
              return (
                <div key={i} className="flex items-center gap-3 p-4 border-b last:border-0">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{asset.name}</p>
                    <p className="text-xs text-muted-foreground">{asset.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(asset.balance)}</p>
                    <p className={`text-xs ${asset.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {asset.change >= 0 ? "+" : ""}{asset.change}%
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Liabilities Breakdown */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Liabilities</CardTitle>
              <Link href="/consumer/debts" className="text-xs text-[#34ae7c]">Manage</Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {liabilities.map((liability, i) => {
              const Icon = liability.icon;
              return (
                <div key={i} className="flex items-center gap-3 p-4 border-b last:border-0">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{liability.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {liability.interestRate}% APR • {formatCurrency(liability.monthlyPayment)}/mo
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-600">{formatCurrency(liability.balance)}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Monthly Budget */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Monthly Budget</CardTitle>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="w-24 h-7 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Income</p>
                <p className="text-xl font-bold">{formatCurrency(monthlyBudget.income)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Remaining</p>
                <p className={`text-xl font-bold ${budgetRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(budgetRemaining)}
                </p>
              </div>
            </div>
            <Progress value={(totalSpent / monthlyBudget.income) * 100} className="h-2 mb-4" />
            <div className="space-y-3">
              {monthlyBudget.expenses.map((expense, i) => {
                const percentage = (expense.spent / expense.budgeted) * 100;
                const isOverBudget = percentage > 100;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{expense.category}</span>
                      <span className={isOverBudget ? "text-red-600 font-medium" : ""}>
                        {formatCurrency(expense.spent)} / {formatCurrency(expense.budgeted)}
                      </span>
                    </div>
                    <Progress 
                      value={Math.min(percentage, 100)} 
                      className={`h-2 ${isOverBudget ? "[&>div]:bg-red-500" : ""}`}
                    />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardContent className="p-0">
            <Link href="/consumer/savings" className="flex items-center gap-3 p-4 hover:bg-secondary/50 border-b">
              <PiggyBank className="w-5 h-5 text-[#34ae7c]" />
              <span className="flex-1 font-medium text-sm">Set Savings Goals</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link href="/consumer/credit" className="flex items-center gap-3 p-4 hover:bg-secondary/50 border-b">
              <Percent className="w-5 h-5 text-[#34ae7c]" />
              <span className="flex-1 font-medium text-sm">Debt Consolidation</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link href="/consumer/bills" className="flex items-center gap-3 p-4 hover:bg-secondary/50">
              <Calendar className="w-5 h-5 text-[#34ae7c]" />
              <span className="flex-1 font-medium text-sm">Schedule Payments</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>
      </main>
    </PageLayout>
  );
}
