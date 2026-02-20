"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Building2, Search, Clock, CheckCircle, XCircle, 
  AlertTriangle, Eye, FileText, ChevronLeft, Activity,
  Users, Ban, ArrowUpRight, Filter, Download, Wallet,
  Shield, Store
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent } from "@/components/ui/card";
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

// Mock KYB data
const kybPending = [
  { id: "KYB001", merchantId: "MER003", businessName: "Food Express", owner: "Ahmed Hassan", submittedDate: "2024-02-10", documents: ["CIPC Certificate", "Tax Clearance", "Bank Statement", "ID Copy"], status: "pending_review", riskScore: "low" },
  { id: "KYB002", merchantId: "MER008", businessName: "Digital Solutions", owner: "Mark Thompson", submittedDate: "2024-02-13", documents: ["CIPC Certificate", "Tax Clearance", "Bank Statement"], status: "pending_review", riskScore: "medium" },
  { id: "KYB003", merchantId: "MER009", businessName: "Global Imports SA", owner: "Wei Chen", submittedDate: "2024-02-12", documents: ["CIPC Certificate", "Tax Clearance", "Bank Statement", "ID Copy", "Work Permit"], status: "pending_review", riskScore: "high" },
  { id: "KYB004", merchantId: "MER010", businessName: "Local Bakery", owner: "Maria Santos", submittedDate: "2024-02-14", documents: ["CIPC Certificate", "Bank Statement", "ID Copy"], status: "pending_review", riskScore: "low" },
];

const kybInProgress = [
  { id: "KYB005", merchantId: "MER011", businessName: "Tech Innovations", owner: "Sipho Ndlovu", submittedDate: "2024-02-08", documents: ["CIPC Certificate", "Tax Clearance"], status: "additional_info", notes: "Bank statement required - account number mismatch" },
  { id: "KYB006", merchantId: "MER012", businessName: "Fashion Forward", owner: "Lindiwe Mokoena", submittedDate: "2024-02-07", documents: ["CIPC Certificate", "Tax Clearance", "Bank Statement"], status: "manual_review", notes: "Tax clearance certificate expired - awaiting renewal" },
];

const sidebarLinks = [
  { href: "/admin", icon: Activity, label: "Dashboard" },
  { section: "Consumer" },
  { href: "/admin/consumers", icon: Users, label: "User Management" },
  { href: "/admin/kyc", icon: Shield, label: "KYC Verification" },
  { href: "/admin/disputes", icon: AlertTriangle, label: "Disputes" },
  { section: "Merchant" },
  { href: "/admin/merchants", icon: Store, label: "Merchant Management" },
  { href: "/admin/kyb", icon: Building2, label: "KYB Verification", active: true },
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

export default function KYBVerification() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKyb, setSelectedKyb] = useState<typeof kybPending[0] | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'low':
        return <Badge className="bg-green-500 text-white">Low Risk</Badge>;
      case 'medium':
        return <Badge className="bg-amber-500 text-white">Medium Risk</Badge>;
      case 'high':
        return <Badge className="bg-red-500 text-white">High Risk</Badge>;
      default:
        return <Badge variant="secondary">{risk}</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">KYB Verification</h1>
              <p className="text-muted-foreground">Review and verify merchant business documents</p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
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
                    <div className="text-sm text-muted-foreground">Pending Review</div>
                    <div className="text-2xl font-bold">45</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Additional Info</div>
                    <div className="text-2xl font-bold">12</div>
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
                    <div className="text-sm text-muted-foreground">Verified This Week</div>
                    <div className="text-2xl font-bold">34</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">High Risk</div>
                    <div className="text-2xl font-bold">8</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by business name, merchant ID, or owner..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardContent>
          </Card>

          {/* KYB Tabs */}
          <Tabs defaultValue="pending" className="space-y-6">
            <TabsList>
              <TabsTrigger value="pending">Pending Review ({kybPending.length})</TabsTrigger>
              <TabsTrigger value="inprogress">In Progress ({kybInProgress.length})</TabsTrigger>
              <TabsTrigger value="highrisk">High Risk (1)</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              {kybPending.map((kyb) => (
                <Card key={kyb.id} className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{kyb.businessName}</h3>
                            {getRiskBadge(kyb.riskScore)}
                          </div>
                          <p className="text-sm text-muted-foreground">Owner: {kyb.owner}</p>
                          <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                            <span>ID: {kyb.merchantId}</span>
                            <span>•</span>
                            <span>Submitted: {kyb.submittedDate}</span>
                            <span>•</span>
                            <span>{kyb.documents.length} documents</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => { setSelectedKyb(kyb); setShowApprovalModal(true); }}>
                          <Eye className="w-4 h-4 mr-2" />
                          Review
                        </Button>
                        <Button size="sm" className="bg-green-500 hover:bg-green-600" onClick={() => { setSelectedKyb(kyb); setShowApprovalModal(true); }}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="inprogress" className="space-y-4">
              {kybInProgress.map((kyb) => (
                <Card key={kyb.id} className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{kyb.businessName}</h3>
                            <Badge className="bg-blue-500 text-white">Additional Info Needed</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">Owner: {kyb.owner}</p>
                          <p className="text-sm text-amber-600 mt-1">Note: {kyb.notes}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="highrisk" className="space-y-4">
              <Card className="border-red-200 bg-red-50/50 dark:bg-red-950/10">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">Global Imports SA</h3>
                          <Badge className="bg-red-500 text-white">High Risk</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Owner: Wei Chen</p>
                        <p className="text-sm text-red-600 mt-1">Foreign ownership with complex structure - Requires senior review and compliance approval</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Documents
                      </Button>
                      <Button size="sm" className="bg-amber-500 hover:bg-amber-600">
                        Escalate to Compliance
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Approval Modal */}
          <Dialog open={showApprovalModal} onOpenChange={setShowApprovalModal}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>KYB Review & Approval</DialogTitle>
                <DialogDescription>Review business documents and approve or reject verification</DialogDescription>
              </DialogHeader>
              {selectedKyb && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Business Name</p>
                      <p className="font-medium">{selectedKyb.businessName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Owner</p>
                      <p className="font-medium">{selectedKyb.owner}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Merchant ID</p>
                      <p className="font-mono">{selectedKyb.merchantId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Risk Score</p>
                      {getRiskBadge(selectedKyb.riskScore)}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Submitted Documents</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedKyb.documents.map((doc, index) => (
                        <div key={index} className="p-3 border rounded-lg flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-muted-foreground" />
                            <span className="text-sm">{doc}</span>
                          </div>
                          <Button variant="ghost" size="sm">View</Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Verification Notes (Optional)</label>
                    <Textarea placeholder="Add any notes about this verification..." />
                  </div>
                </div>
              )}
              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setShowApprovalModal(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={() => { setShowApprovalModal(false); setShowRejectionModal(true); }}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
                <Button className="bg-green-500 hover:bg-green-600" onClick={() => setShowApprovalModal(false)}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Rejection Modal */}
          <Dialog open={showRejectionModal} onOpenChange={setShowRejectionModal}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Reject KYB Verification</DialogTitle>
                <DialogDescription>Please provide a reason for rejection</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Textarea 
                  placeholder="Enter the reason for rejection..." 
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowRejectionModal(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={() => setShowRejectionModal(false)}>
                  Confirm Rejection
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
