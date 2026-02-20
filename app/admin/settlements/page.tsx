"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Wallet, Search, Clock, CheckCircle, XCircle, 
  Eye, ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Filter, Download, Building2, CreditCard, TrendingUp,
  Shield, Store, AlertTriangle
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock settlements data
const pendingSettlements = [
  { id: "SET001", merchantId: "MER001", merchantName: "Tech Store SA", amount: 2345678, fee: 46913, netAmount: 2298765, period: "2024-02-13", status: "pending", bankAccount: "FNB ****1234", schedule: "daily" },
  { id: "SET002", merchantId: "MER002", merchantName: "Fashion Hub", amount: 1234567, fee: 24691, netAmount: 1209876, period: "2024-02-12 to 2024-02-13", status: "pending", bankAccount: "Standard Bank ****5678", schedule: "weekly" },
  { id: "SET003", merchantId: "MER004", merchantName: "Beauty Store", amount: 567890, fee: 11357, netAmount: 556533, period: "2024-02-13", status: "pending", bankAccount: "Capitec ****9012", schedule: "daily" },
  { id: "SET004", merchantId: "MER006", merchantName: "Home & Garden", amount: 1890123, fee: 37802, netAmount: 1852321, period: "2024-02-13", status: "pending", bankAccount: "Absa ****3456", schedule: "daily" },
];

const processingSettlements = [
  { id: "SET005", merchantId: "MER010", merchantName: "Cafe Deluxe", amount: 456789, fee: 9135, netAmount: 447654, period: "2024-02-12", status: "processing", bankAccount: "Nedbank ****7890", submittedAt: "2024-02-14 09:30" },
  { id: "SET006", merchantId: "MER012", merchantName: "Quick Mart", amount: 789012, fee: 15780, netAmount: 773232, period: "2024-02-12", status: "processing", bankAccount: "FNB ****2345", submittedAt: "2024-02-14 08:15" },
];

const completedSettlements = [
  { id: "SET007", merchantId: "MER001", merchantName: "Tech Store SA", amount: 3456789, fee: 69135, netAmount: 3387654, period: "2024-02-12", status: "completed", bankAccount: "FNB ****1234", completedAt: "2024-02-13 16:45", reference: "BANK-REF-123456" },
  { id: "SET008", merchantId: "MER002", merchantName: "Fashion Hub", amount: 2109876, fee: 42197, netAmount: 2067679, period: "2024-02-05 to 2024-02-11", status: "completed", bankAccount: "Standard Bank ****5678", completedAt: "2024-02-12 14:30", reference: "BANK-REF-123457" },
  { id: "SET009", merchantId: "MER004", merchantName: "Beauty Store", amount: 678901, fee: 13578, netAmount: 665323, period: "2024-02-12", status: "completed", bankAccount: "Capitec ****9012", completedAt: "2024-02-13 11:20", reference: "BANK-REF-123458" },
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
  { href: "/admin/settlements", icon: Wallet, label: "Settlements", active: true },
  { section: "Operations" },
  { href: "/admin/transactions", icon: CreditCard, label: "Transactions" },
  { href: "/admin/revenue", icon: TrendingUp, label: "Revenue" },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function SettlementsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSettlement, setSelectedSettlement] = useState<typeof pendingSettlements[0] | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-amber-500 text-white">Pending</Badge>;
      case 'processing':
        return <Badge className="bg-blue-500 text-white">Processing</Badge>;
      case 'completed':
        return <Badge className="bg-green-500 text-white">Completed</Badge>;
      case 'failed':
        return <Badge className="bg-red-500 text-white">Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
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
              <h1 className="text-3xl font-bold text-foreground">Settlements</h1>
              <p className="text-muted-foreground">Manage merchant payouts and settlements</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <CheckCircle className="w-4 h-4 mr-2" />
                Process All Pending
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                    <div className="text-2xl font-bold">{formatCurrency(6038258)}</div>
                    <div className="text-xs text-muted-foreground">123 settlements</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Processing</div>
                    <div className="text-2xl font-bold">{formatCurrency(1245801)}</div>
                    <div className="text-xs text-muted-foreground">2 settlements</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Completed Today</div>
                    <div className="text-2xl font-bold">{formatCurrency(6120656)}</div>
                    <div className="text-xs text-muted-foreground">45 settlements</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Fees (Today)</div>
                    <div className="text-2xl font-bold">{formatCurrency(124910)}</div>
                    <div className="text-xs text-muted-foreground">2% average fee</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by settlement ID, merchant..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Settlements Tabs */}
          <Tabs defaultValue="pending" className="space-y-6">
            <TabsList>
              <TabsTrigger value="pending">Pending ({pendingSettlements.length})</TabsTrigger>
              <TabsTrigger value="processing">Processing ({processingSettlements.length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({completedSettlements.length})</TabsTrigger>
              <TabsTrigger value="failed">Failed (0)</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              {pendingSettlements.map((settlement) => (
                <Card key={settlement.id} className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => { setSelectedSettlement(settlement); setShowDetailModal(true); }}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center">
                          <Wallet className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{settlement.merchantName}</h3>
                            {getStatusBadge(settlement.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">Period: {settlement.period}</p>
                          <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                            <span>ID: {settlement.id}</span>
                            <span>•</span>
                            <span>{settlement.bankAccount}</span>
                            <span>•</span>
                            <span className="capitalize">{settlement.schedule}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{formatCurrency(settlement.netAmount)}</p>
                        <p className="text-sm text-muted-foreground">Fee: {formatCurrency(settlement.fee)}</p>
                        <Button size="sm" className="mt-2 bg-green-500 hover:bg-green-600">
                          Process Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="processing" className="space-y-4">
              {processingSettlements.map((settlement) => (
                <Card key={settlement.id} className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center">
                          <Clock className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{settlement.merchantName}</h3>
                            {getStatusBadge(settlement.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">Submitted: {settlement.submittedAt}</p>
                          <p className="text-xs text-blue-600">Bank transfer in progress</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{formatCurrency(settlement.netAmount)}</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          Track Status
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedSettlements.map((settlement) => (
                <Card key={settlement.id} className="border-green-200 bg-green-50/50 dark:bg-green-950/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{settlement.merchantName}</h3>
                            {getStatusBadge(settlement.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">Completed: {settlement.completedAt}</p>
                          <p className="text-xs text-green-600">Reference: {settlement.reference}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{formatCurrency(settlement.netAmount)}</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          View Receipt
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="failed" className="space-y-4">
              <Card className="border-dashed">
                <CardContent className="p-8 text-center text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
                  <p>No failed settlements</p>
                  <p className="text-sm">All settlements have been processed successfully</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Detail Modal */}
          <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Settlement Details - {selectedSettlement?.id}</DialogTitle>
                <DialogDescription>View and process this settlement</DialogDescription>
              </DialogHeader>
              {selectedSettlement && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Merchant</p>
                      <p className="font-medium">{selectedSettlement.merchantName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Merchant ID</p>
                      <p className="font-mono">{selectedSettlement.merchantId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Period</p>
                      <p>{selectedSettlement.period}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Schedule</p>
                      <p className="capitalize">{selectedSettlement.schedule}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Bank Account</p>
                      <p>{selectedSettlement.bankAccount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      {getStatusBadge(selectedSettlement.status)}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-muted-foreground">Gross Amount</p>
                        <p className="text-xl font-bold">{formatCurrency(selectedSettlement.amount)}</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-muted-foreground">Fee (2%)</p>
                        <p className="text-xl font-bold text-red-600">-{formatCurrency(selectedSettlement.fee)}</p>
                      </CardContent>
                    </Card>
                    <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-muted-foreground">Net Amount</p>
                        <p className="text-xl font-bold text-green-600">{formatCurrency(selectedSettlement.netAmount)}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                  Cancel
                </Button>
                <Button className="bg-green-500 hover:bg-green-600">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Process Settlement
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
