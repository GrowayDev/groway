"use client";

import { 
  Users, Store, Wallet, TrendingUp, AlertTriangle, 
  CheckCircle, ArrowUpRight, ArrowDownRight,
  CreditCard, Shield, Activity, Building2
} from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Mock data for dashboard
const platformMetrics = {
  totalUsers: 245678,
  activeUsers: 189432,
  totalMerchants: 3456,
  activeMerchants: 2891,
  todayTransactions: 45678,
  todayVolume: 1234567890, // in cents
  monthlyRevenue: 45678900, // in cents
  pendingKyc: 234,
  pendingKyb: 45,
  openDisputes: 67,
  pendingSettlements: 123,
};

const recentActivity = [
  { id: 1, type: "user", action: "New user registration", name: "John Doe", time: "2 min ago" },
  { id: 2, type: "merchant", action: "Merchant approved", name: "ABC Store", time: "5 min ago" },
  { id: 3, type: "transaction", action: "Large transaction flagged", name: "R125,000", time: "12 min ago" },
  { id: 4, type: "kyc", action: "KYC verification completed", name: "Jane Smith", time: "15 min ago" },
  { id: 5, type: "dispute", action: "Dispute resolved", name: "TXN-45678", time: "20 min ago" },
  { id: 6, type: "merchant", action: "Settlement processed", name: "XYZ Restaurant", time: "25 min ago" },
];

const topServices = [
  { name: "P2P Transfers", volume: 45678900, transactions: 23456, growth: 12.5 },
  { name: "QR Payments", volume: 34567800, transactions: 18934, growth: 8.3 },
  { name: "Bill Payments", volume: 23456700, transactions: 12345, growth: 5.2 },
  { name: "Airtime & Data", volume: 12345600, transactions: 34567, growth: 3.1 },
  { name: "Credit Products", volume: 56789000, transactions: 2345, growth: 15.8 },
];

const systemHealth = [
  { service: "Wallet Service", status: "operational", uptime: "99.99%" },
  { service: "Payment Gateway", status: "operational", uptime: "99.95%" },
  { service: "QR Service", status: "operational", uptime: "99.98%" },
  { service: "Notification Service", status: "degraded", uptime: "98.50%" },
  { service: "Credit Engine", status: "operational", uptime: "99.97%" },
];

export default function AdminDashboard() {
  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(cents / 100);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-ZA').format(num);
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
            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium">
              <Activity className="w-5 h-5" />
              Dashboard
            </Link>
            
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Consumer</p>
            </div>
            <Link href="/admin/consumers" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Users className="w-5 h-5" />
              User Management
            </Link>
            <Link href="/admin/kyc" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Shield className="w-5 h-5" />
              KYC Verification
            </Link>
            <Link href="/admin/disputes" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <AlertTriangle className="w-5 h-5" />
              Disputes
            </Link>
            
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Merchant</p>
            </div>
            <Link href="/admin/merchants" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Store className="w-5 h-5" />
              Merchant Management
            </Link>
            <Link href="/admin/kyb" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Building2 className="w-5 h-5" />
              KYB Verification
            </Link>
            <Link href="/admin/settlements" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Wallet className="w-5 h-5" />
              Settlements
            </Link>
            
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Operations</p>
            </div>
            <Link href="/admin/transactions" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <CreditCard className="w-5 h-5" />
              Transactions
            </Link>
            <Link href="/admin/revenue" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <TrendingUp className="w-5 h-5" />
              Revenue
            </Link>
            <Link href="/admin/services" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Activity className="w-5 h-5" />
              Services & Fees
            </Link>
            
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">System</p>
            </div>
            <Link href="/admin/support" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Users className="w-5 h-5" />
              Support Tickets
            </Link>
            <Link href="/admin/audit" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Activity className="w-5 h-5" />
              Audit Logs
            </Link>
            <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Activity className="w-5 h-5" />
              Settings
            </Link>
          </nav>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
            <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowUpRight className="w-4 h-4" />
              Back to Platform
            </Link>
          </div>
        </aside>
        
        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Platform overview and management</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="text-sm font-medium">{new Date().toLocaleString('en-ZA')}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                AD
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">Total Consumers</p>
                    <p className="text-3xl font-bold mt-1">{formatNumber(platformMetrics.totalUsers)}</p>
                    <p className="text-blue-100 text-sm mt-1">{formatNumber(platformMetrics.activeUsers)} active</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm">Total Merchants</p>
                    <p className="text-3xl font-bold mt-1">{formatNumber(platformMetrics.totalMerchants)}</p>
                    <p className="text-green-100 text-sm mt-1">{formatNumber(platformMetrics.activeMerchants)} active</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <Store className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Today's Volume</p>
                    <p className="text-3xl font-bold mt-1">{formatCurrency(platformMetrics.todayVolume)}</p>
                    <p className="text-purple-100 text-sm mt-1">{formatNumber(platformMetrics.todayTransactions)} transactions</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-amber-100 text-sm">Monthly Revenue</p>
                    <p className="text-3xl font-bold mt-1">{formatCurrency(platformMetrics.monthlyRevenue)}</p>
                    <p className="text-green-200 text-sm mt-1 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +12.5% vs last month
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Pending Actions & System Health */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Pending Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Pending Actions</CardTitle>
                <CardDescription>Items requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/admin/kyc" className="flex items-center justify-between p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">KYC Verifications</p>
                      <p className="text-sm text-muted-foreground">Consumer identity verification</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-orange-500 text-white">{platformMetrics.pendingKyc} pending</Badge>
                </Link>
                
                <Link href="/admin/kyb" className="flex items-center justify-between p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">KYB Verifications</p>
                      <p className="text-sm text-muted-foreground">Merchant business verification</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-blue-500 text-white">{platformMetrics.pendingKyb} pending</Badge>
                </Link>
                
                <Link href="/admin/disputes" className="flex items-center justify-between p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Open Disputes</p>
                      <p className="text-sm text-muted-foreground">Transaction disputes to resolve</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-red-500 text-white">{platformMetrics.openDisputes} open</Badge>
                </Link>
                
                <Link href="/admin/settlements" className="flex items-center justify-between p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Pending Settlements</p>
                      <p className="text-sm text-muted-foreground">Merchant payout requests</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-500 text-white">{platformMetrics.pendingSettlements} pending</Badge>
                </Link>
              </CardContent>
            </Card>
            
            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Real-time service status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {systemHealth.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-3">
                      {service.status === 'operational' ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                      )}
                      <span className="font-medium">{service.service}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={service.status === 'operational' ? 'default' : 'secondary'} 
                        className={service.status === 'operational' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'}>
                        {service.status === 'operational' ? 'Operational' : 'Degraded'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{service.uptime}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          
          {/* Top Services & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Services */}
            <Card>
              <CardHeader>
                <CardTitle>Top Services by Volume</CardTitle>
                <CardDescription>Service performance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topServices.map((service, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{service.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{formatNumber(service.transactions)} txns</span>
                          <span className={`text-sm flex items-center gap-1 ${service.growth > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {service.growth > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {service.growth}%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={(service.volume / topServices[0].volume) * 100} className="h-2" />
                        <span className="text-sm font-medium w-24 text-right">{formatCurrency(service.volume)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest platform events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === 'user' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' :
                        activity.type === 'merchant' ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300' :
                        activity.type === 'transaction' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300' :
                        activity.type === 'kyc' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300' :
                        'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300'
                      }`}>
                        {activity.type === 'user' && <Users className="w-4 h-4" />}
                        {activity.type === 'merchant' && <Store className="w-4 h-4" />}
                        {activity.type === 'transaction' && <CreditCard className="w-4 h-4" />}
                        {activity.type === 'kyc' && <Shield className="w-4 h-4" />}
                        {activity.type === 'dispute' && <AlertTriangle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.name}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
