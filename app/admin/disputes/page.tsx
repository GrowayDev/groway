"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  AlertTriangle, Search, Clock, CheckCircle, XCircle, 
  Eye, MessageSquare, ChevronLeft, Activity,
  Users, Ban, ArrowUpRight, Filter, Download, Wallet, Shield, Store
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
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

// Mock disputes data
const disputes = [
  { id: "DSP001", transactionId: "TXN123456", userId: "USR045", userName: "Samantha Lee", merchantId: "MER012", merchantName: "Tech Store SA", amount: 450000, date: "2024-02-14", status: "open", reason: "Unauthorized transaction", priority: "high", category: "fraud" },
  { id: "DSP002", transactionId: "TXN234567", userId: "USR089", userName: "Michael Brown", merchantId: "MER034", merchantName: "Food Express", amount: 25000, date: "2024-02-13", status: "open", reason: "Product not received", priority: "medium", category: "non_delivery" },
  { id: "DSP003", transactionId: "TXN345678", userId: "USR112", userName: "Nomzamo Mbatha", merchantId: "MER056", merchantName: "Fashion Hub", amount: 125000, date: "2024-02-13", status: "under_review", reason: "Item not as described", priority: "medium", category: "product_issue" },
  { id: "DSP004", transactionId: "TXN456789", userId: "USR067", userName: "James Wilson", merchantId: "MER078", merchantName: "Electronics World", amount: 89000, date: "2024-02-12", status: "under_review", reason: "Duplicate charge", priority: "high", category: "billing" },
  { id: "DSP005", transactionId: "TXN567890", userId: "USR134", userName: "Precious Khumalo", merchantId: "MER090", merchantName: "Beauty Store", amount: 45000, date: "2024-02-12", status: "resolved", reason: "Wrong amount charged", priority: "low", category: "billing", resolution: "Refund processed" },
  { id: "DSP006", transactionId: "TXN678901", userId: "USR156", userName: "Andre Van Wyk", merchantId: "MER012", merchantName: "Tech Store SA", amount: 250000, date: "2024-02-11", status: "resolved", reason: "Service not rendered", priority: "medium", category: "non_delivery", resolution: "Merchant provided service" },
];

const sidebarLinks = [
  { href: "/admin", icon: Activity, label: "Dashboard" },
  { section: "Consumer" },
  { href: "/admin/consumers", icon: Users, label: "User Management" },
  { href: "/admin/kyc", icon: Shield, label: "KYC Verification" },
  { href: "/admin/disputes", icon: AlertTriangle, label: "Disputes", active: true },
  { section: "Merchant" },
  { href: "/admin/merchants", icon: Users, label: "Merchant Management" },
  { href: "/admin/kyb", icon: Shield, label: "KYB Verification" },
  { href: "/admin/settlements", icon: Wallet, label: "Settlements" },
  { section: "Operations" },
  { href: "/admin/transactions", icon: Eye, label: "Transactions" },
  { href: "/admin/revenue", icon: ArrowUpRight, label: "Revenue" },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function DisputesManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDispute, setSelectedDispute] = useState<typeof disputes[0] | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [response, setResponse] = useState("");

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge className="bg-red-500 text-white">Open</Badge>;
      case 'under_review':
        return <Badge className="bg-amber-500 text-white">Under Review</Badge>;
      case 'resolved':
        return <Badge className="bg-green-500 text-white">Resolved</Badge>;
      case 'escalated':
        return <Badge className="bg-purple-500 text-white">Escalated</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="destructive">High</Badge>;
      case 'medium':
        return <Badge className="bg-amber-500 text-white">Medium</Badge>;
      case 'low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      fraud: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
      non_delivery: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
      product_issue: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
      billing: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    };
    const labels: Record<string, string> = {
      fraud: "Fraud",
      non_delivery: "Non-Delivery",
      product_issue: "Product Issue",
      billing: "Billing Error",
    };
    return <Badge className={colors[category] || ""}>{labels[category] || category}</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Dispute Management</h1>
              <p className="text-muted-foreground">Review and resolve transaction disputes</p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Open Disputes</div>
                    <div className="text-2xl font-bold">67</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Under Review</div>
                    <div className="text-2xl font-bold">23</div>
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
                    <div className="text-sm text-muted-foreground">Resolved This Week</div>
                    <div className="text-2xl font-bold">45</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-purple-200 bg-purple-50 dark:bg-purple-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Disputed Amount</div>
                    <div className="text-2xl font-bold">R1.2M</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by ID, user, or merchant..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="under_review">Under Review</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="fraud">Fraud</SelectItem>
                    <SelectItem value="non_delivery">Non-Delivery</SelectItem>
                    <SelectItem value="product_issue">Product Issue</SelectItem>
                    <SelectItem value="billing">Billing Error</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Disputes Tabs */}
          <Tabs defaultValue="open" className="space-y-6">
            <TabsList>
              <TabsTrigger value="open">Open (45)</TabsTrigger>
              <TabsTrigger value="review">Under Review (23)</TabsTrigger>
              <TabsTrigger value="resolved">Resolved (156)</TabsTrigger>
              <TabsTrigger value="escalated">Escalated (5)</TabsTrigger>
            </TabsList>

            <TabsContent value="open" className="space-y-4">
              {disputes.filter(d => d.status === 'open').map((dispute) => (
                <Card key={dispute.id} className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => { setSelectedDispute(dispute); setShowDetailModal(true); }}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${dispute.priority === 'high' ? 'bg-red-500' : dispute.priority === 'medium' ? 'bg-amber-500' : 'bg-gray-400'} text-white`}>
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{dispute.id}</h3>
                            {getPriorityBadge(dispute.priority)}
                            {getCategoryBadge(dispute.category)}
                          </div>
                          <p className="text-sm text-muted-foreground">{dispute.reason}</p>
                          <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                            <span>User: {dispute.userName} ({dispute.userId})</span>
                            <span>•</span>
                            <span>Merchant: {dispute.merchantName}</span>
                            <span>•</span>
                            <span>{dispute.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{formatCurrency(dispute.amount)}</p>
                        <div className="mt-2">{getStatusBadge(dispute.status)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="review" className="space-y-4">
              {disputes.filter(d => d.status === 'under_review').map((dispute) => (
                <Card key={dispute.id} className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center">
                          <Clock className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{dispute.id}</h3>
                            {getStatusBadge(dispute.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">{dispute.reason}</p>
                          <p className="text-xs text-muted-foreground mt-1">User: {dispute.userName} • Merchant: {dispute.merchantName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{formatCurrency(dispute.amount)}</p>
                        <Button size="sm" className="mt-2" onClick={() => { setSelectedDispute(dispute); setShowDetailModal(true); }}>
                          Continue Review
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="resolved" className="space-y-4">
              {disputes.filter(d => d.status === 'resolved').map((dispute) => (
                <Card key={dispute.id} className="border-green-200 bg-green-50/50 dark:bg-green-950/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{dispute.id}</h3>
                            {getStatusBadge(dispute.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">{dispute.reason}</p>
                          <p className="text-xs text-green-600 mt-1">Resolution: {dispute.resolution}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{formatCurrency(dispute.amount)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="escalated" className="space-y-4">
              <Card className="border-purple-200 bg-purple-50/50 dark:bg-purple-950/10">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-purple-500 text-white flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">DSP007</h3>
                          <Badge className="bg-purple-500 text-white">Escalated to Compliance</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Potential fraud pattern detected</p>
                        <p className="text-xs text-purple-600 mt-1">Escalated on: 2024-02-13 • Assigned to: Compliance Team</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Detail Modal */}
          <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Dispute Details - {selectedDispute?.id}</DialogTitle>
                <DialogDescription>Review and resolve this dispute</DialogDescription>
              </DialogHeader>
              {selectedDispute && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Transaction ID</p>
                      <p className="font-mono font-medium">{selectedDispute.transactionId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Amount</p>
                      <p className="text-xl font-bold">{formatCurrency(selectedDispute.amount)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Consumer</p>
                      <p className="font-medium">{selectedDispute.userName}</p>
                      <p className="text-xs text-muted-foreground">{selectedDispute.userId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Merchant</p>
                      <p className="font-medium">{selectedDispute.merchantName}</p>
                      <p className="text-xs text-muted-foreground">{selectedDispute.merchantId}</p>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <p className="text-sm font-medium mb-2">Reason for Dispute</p>
                    <p className="text-sm">{selectedDispute.reason}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Resolution Response</p>
                    <Textarea 
                      placeholder="Enter your response or resolution details..." 
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
              )}
              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                  Cancel
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-600">
                  Escalate
                </Button>
                <Button variant="destructive">
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject Claim
                </Button>
                <Button className="bg-green-500 hover:bg-green-600">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Resolve & Refund
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
