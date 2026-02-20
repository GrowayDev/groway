"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  TrendingUp, Search, Filter, Download, 
  ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Wallet, Building2, CreditCard, ArrowDownRight, Calendar,
  Shield, Store, AlertTriangle
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock revenue data
const revenueOverview = {
  mtd: 45678900,
  target: 50000000,
  lastMonth: 38900000,
  lastYear: 450000000,
  growth: 17.4,
};

const revenueByService = [
  { service: "P2P Transfers", revenue: 12345600, percentage: 27, growth: 15.2, icon: "💸" },
  { service: "QR Payments", revenue: 9876500, percentage: 21.6, growth: 12.8, icon: "📱" },
  { service: "Bill Payments", revenue: 7654300, percentage: 16.8, growth: 8.5, icon: "📄" },
  { service: "Credit Products", revenue: 6543200, percentage: 14.3, growth: 25.3, icon: "💳" },
  { service: "Airtime & Data", revenue: 4567800, percentage: 10, growth: 5.2, icon: "📶" },
  { service: "BNPL", revenue: 2345600, percentage: 5.1, growth: 45.2, icon: "🛒" },
  { service: "Remittance", revenue: 1456700, percentage: 3.2, growth: -2.5, icon: "🌍" },
  { service: "Other", revenue: 899200, percentage: 2, growth: 3.1, icon: "📊" },
];

const monthlyTrend = [
  { month: "Aug", revenue: 32000000 },
  { month: "Sep", revenue: 34500000 },
  { month: "Oct", revenue: 36500000 },
  { month: "Nov", revenue: 38900000 },
  { month: "Dec", revenue: 42500000 },
  { month: "Jan", revenue: 45678900 },
];

const sidebarLinks = [
  { href: "/admin", icon: Activity, label: "Dashboard" },
  { section: "Consumer" },
  { href: "/admin/consumers", icon: Users, label: "User Management" },
  { href: "/admin/kyc", icon: Shield, label: "KYC Verification" },
  { href: "/admin/disputes", icon: AlertTriangle, label: "Disputes" },
  { section: "Merchant" },
  { href: "/admin/merchants", icon: Store, label: "Merchant Management" },
  { href: "/admin/kyb", icon: Building2, label: "KYB Verification" },
  { href: "/admin/settlements", icon: Wallet, label: "Settlements" },
  { section: "Operations" },
  { href: "/admin/transactions", icon: CreditCard, label: "Transactions" },
  { href: "/admin/revenue", icon: TrendingUp, label: "Revenue", active: true },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function RevenueDashboard() {
  const [timeRange, setTimeRange] = useState("mtd");

  const formatCurrency = (cents: number) => {
    if (cents >= 100000000) {
      return `R${(cents / 100000000).toFixed(1)}B`;
    } else if (cents >= 1000000) {
      return `R${(cents / 1000000).toFixed(1)}M`;
    } else if (cents >= 100000) {
      return `R${(cents / 100000).toFixed(1)}K`;
    }
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-card border-r border-border min-h-screen sticky top-0">
          <div className="p-6">
            <Logo size="md" />
          </div>
          <nav className="px-4 space-y-1">
            {sidebarLinks.map((link, index) => {
              if ('section' in link) {
                return (
                  <div key={index} className="pt-4 pb-2">
                    <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{link.section}</p>
                  </div>
                );
              }
              const Icon = link.icon;
              return (
                <Link key={index} href={link.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${link.active ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}>
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
            <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ChevronLeft className="w-4 h-4" />
              Back to Platform
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Revenue Dashboard</h1>
              <p className="text-muted-foreground">Track and analyze platform revenue</p>
            </div>
            <div className="flex items-center gap-2">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[150px]">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="mtd">Month to Date</SelectItem>
                  <SelectItem value="quarter">Quarter</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm">MTD Revenue</p>
                    <p className="text-3xl font-bold mt-1">{formatCurrency(revenueOverview.mtd)}</p>
                    <p className="text-green-100 text-sm mt-1 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +{revenueOverview.growth}% vs last month
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Monthly Target</p>
                    <p className="text-2xl font-bold mt-1">{formatCurrency(revenueOverview.target)}</p>
                    <div className="mt-2">
                      <Progress value={(revenueOverview.mtd / revenueOverview.target) * 100} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">{((revenueOverview.mtd / revenueOverview.target) * 100).toFixed(1)}% achieved</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Last Month</p>
                    <p className="text-2xl font-bold mt-1">{formatCurrency(revenueOverview.lastMonth)}</p>
                    <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +{revenueOverview.growth}% growth
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">YTD Revenue</p>
                    <p className="text-2xl font-bold mt-1">{formatCurrency(revenueOverview.lastYear)}</p>
                    <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +18.2% vs last year
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Revenue Tabs */}
          <Tabs defaultValue="services" className="space-y-6">
            <TabsList>
              <TabsTrigger value="services">By Service</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
              <TabsTrigger value="commissions">Commissions</TabsTrigger>
            </TabsList>

            <TabsContent value="services">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue by Service</CardTitle>
                    <CardDescription>Breakdown of revenue by platform service</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {revenueByService.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{item.icon}</span>
                            <span className="font-medium">{item.service}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold">{formatCurrency(item.revenue)}</span>
                            <span className={`text-sm flex items-center gap-1 ${item.growth > 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {item.growth > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                              {Math.abs(item.growth)}%
                            </span>
                          </div>
                        </div>
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Distribution</CardTitle>
                    <CardDescription>Percentage share by service</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Simple visual representation */}
                      <div className="h-8 rounded-full overflow-hidden flex">
                        {revenueByService.slice(0, 5).map((item, index) => {
                          const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-amber-500', 'bg-pink-500'];
                          return (
                            <div 
                              key={index} 
                              className={`${colors[index]} h-full`} 
                              style={{ width: `${item.percentage}%` }}
                              title={`${item.service}: ${item.percentage}%`}
                            />
                          );
                        })}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {revenueByService.slice(0, 6).map((item, index) => {
                          const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-amber-500', 'bg-pink-500', 'bg-cyan-500'];
                          return (
                            <div key={index} className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded ${colors[index]}`} />
                              <span className="text-sm">{item.service}</span>
                              <span className="text-sm text-muted-foreground ml-auto">{item.percentage}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trends">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue Trend</CardTitle>
                  <CardDescription>Revenue performance over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyTrend.map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <span className="w-12 font-medium">{item.month}</span>
                        <div className="flex-1">
                          <Progress 
                            value={(item.revenue / monthlyTrend[monthlyTrend.length - 1].revenue) * 100} 
                            className="h-6"
                          />
                        </div>
                        <span className="w-20 text-right font-medium">{formatCurrency(item.revenue)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="commissions">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Transaction Fees</div>
                    <div className="text-2xl font-bold">{formatCurrency(12345600)}</div>
                    <p className="text-xs text-green-600 mt-1">+15% vs last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Merchant MDR</div>
                    <div className="text-2xl font-bold">{formatCurrency(8765400)}</div>
                    <p className="text-xs text-green-600 mt-1">+12% vs last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Credit Interest</div>
                    <div className="text-2xl font-bold">{formatCurrency(6543200)}</div>
                    <p className="text-xs text-green-600 mt-1">+25% vs last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">BNPL Fees</div>
                    <div className="text-2xl font-bold">{formatCurrency(2345600)}</div>
                    <p className="text-xs text-green-600 mt-1">+45% vs last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Remittance Spread</div>
                    <div className="text-2xl font-bold">{formatCurrency(1098700)}</div>
                    <p className="text-xs text-red-600 mt-1">-3% vs last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Subscription Revenue</div>
                    <div className="text-2xl font-bold">{formatCurrency(1876500)}</div>
                    <p className="text-xs text-green-600 mt-1">+8% vs last month</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
