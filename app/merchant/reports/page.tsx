"use client";

import { useState } from "react";
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, 
  Download, Calendar, BarChart3, PieChart, ArrowUpRight, ArrowDownLeft
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { merchantDashboard, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const reportTypes = [
  { id: "sales", label: "Sales Report", icon: DollarSign },
  { id: "inventory", label: "Inventory Report", icon: BarChart3 },
  { id: "customers", label: "Customer Report", icon: Users },
  { id: "financial", label: "Financial Report", icon: PieChart },
];

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedReport, setSelectedReport] = useState("sales");

  const periods = ["today", "week", "month", "year"];

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Reports" />

      <div className="py-4 px-4 space-y-4">
        {/* Period Selector */}
        <div className="flex gap-2 p-1 bg-secondary rounded-xl">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={cn(
                "flex-1 py-2 rounded-lg text-xs font-medium transition-all capitalize",
                selectedPeriod === period
                  ? "gradient-card text-white"
                  : "text-muted-foreground"
              )}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-secondary rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <ArrowUpRight className="w-4 h-4 text-success" />
              <span className="text-xs text-muted-foreground">Revenue</span>
            </div>
            <p className="text-xl font-bold text-success">{formatCurrency(merchantDashboard.month.revenue)}</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-success" />
              <span className="text-xs text-success">+{merchantDashboard.month.growth}%</span>
            </div>
          </div>
          <div className="bg-secondary rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingCart className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Transactions</span>
            </div>
            <p className="text-xl font-bold">{merchantDashboard.month.transactions.toLocaleString()}</p>
          </div>
          <div className="bg-secondary rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Avg. Ticket</span>
            </div>
            <p className="text-xl font-bold">{formatCurrency(merchantDashboard.today.averageTicket)}</p>
          </div>
          <div className="bg-secondary rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Customers</span>
            </div>
            <p className="text-xl font-bold">847</p>
          </div>
        </div>

        {/* Report Types */}
        <div className="space-y-2">
          <h3 className="font-semibold">Report Types</h3>
          <div className="grid grid-cols-2 gap-3">
            {reportTypes.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl border-2 transition-all active:scale-95",
                    selectedReport === report.id
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary"
                  )}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{report.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="bg-secondary rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Weekly Revenue</h3>
            <Button variant="ghost" size="sm" className="text-xs">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
          </div>
          <div className="flex items-end justify-between h-32 gap-2">
            {merchantDashboard.chartData.map((day, index) => {
              const maxValue = Math.max(...merchantDashboard.chartData.map((d) => d.revenue));
              const height = (day.revenue / maxValue) * 100;
              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className="w-full rounded-t-lg gradient-card"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-muted-foreground mt-2">{day.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-secondary rounded-xl p-4">
          <h3 className="font-semibold mb-3">Export Reports</h3>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Download className="w-4 h-4 mr-3" />
              Download PDF Report
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="w-4 h-4 mr-3" />
              Export to Excel
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="w-4 h-4 mr-3" />
              Schedule Report
            </Button>
          </div>
        </div>

        {/* SARS Compliance */}
        <div className="bg-tertiary rounded-xl p-4">
          <h3 className="font-semibold mb-2">Tax Compliance</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">VAT Collected</span>
              <span className="font-medium">{formatCurrency(merchantDashboard.month.revenue * 0.15)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Next VAT Filing</span>
              <span className="text-warning">25 Jan 2024</span>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
