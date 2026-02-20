"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  CreditCard, Search, Filter, Download, MoreHorizontal, 
  Eye, ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Wallet, Building2, TrendingUp, AlertTriangle, ArrowDownRight,
  Shield, Store
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Table, TableBody, TableCell, TableHead, 
  TableHeader, TableRow 
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Mock transactions data
const transactions = [
  { id: "TXN001", type: "p2p", fromUser: "Thabo Molefe", toUser: "Nomsa Dlamini", amount: 50000, fee: 500, status: "completed", timestamp: "2024-02-14 14:32:15", reference: "P2P-123456" },
  { id: "TXN002", type: "qr_payment", fromUser: "Johan van der Berg", toMerchant: "Tech Store SA", amount: 250000, fee: 2500, status: "completed", timestamp: "2024-02-14 14:30:22", reference: "QR-789012" },
  { id: "TXN003", type: "bill_payment", fromUser: "Priya Naidoo", toBiller: "City Power", amount: 125000, fee: 200, status: "completed", timestamp: "2024-02-14 14:28:45", reference: "BILL-345678" },
  { id: "TXN004", type: "airtime", fromUser: "Sipho Zulu", toNetwork: "Vodacom", amount: 5000, fee: 0, status: "completed", timestamp: "2024-02-14 14:25:33", reference: "AIR-901234" },
  { id: "TXN005", type: "credit_disbursement", fromSystem: "Groway Credit", toUser: "Maria Santos", amount: 5000000, fee: 0, status: "completed", timestamp: "2024-02-14 14:20:18", reference: "CRE-567890" },
  { id: "TXN006", type: "p2p", fromUser: "Fatima Hassan", toUser: "David Smith", amount: 75000, fee: 750, status: "pending", timestamp: "2024-02-14 14:15:42", reference: "P2P-234567" },
  { id: "TXN007", type: "qr_payment", fromUser: "Grace Ndlovu", toMerchant: "Fashion Hub", amount: 450000, fee: 4500, status: "failed", timestamp: "2024-02-14 14:10:55", reference: "QR-890123", failureReason: "Insufficient funds" },
  { id: "TXN008", type: "remittance", fromUser: "Ahmed Mohammed", toCountry: "Zimbabwe", amount: 1000000, fee: 35000, status: "completed", timestamp: "2024-02-14 14:05:30", reference: "REM-456789" },
  { id: "TXN009", type: "bnpl", fromUser: "Lindiwe Mokoena", toMerchant: "Electronics World", amount: 1500000, fee: 0, status: "completed", timestamp: "2024-02-14 14:00:12", reference: "BNPL-012345" },
  { id: "TXN010", type: "settlement", fromSystem: "Settlement", toMerchant: "Food Express", amount: 890000, fee: 17800, status: "completed", timestamp: "2024-02-14 13:55:00", reference: "SET-678901" },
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
  { href: "/admin/transactions", icon: CreditCard, label: "Transactions", active: true },
  { href: "/admin/revenue", icon: TrendingUp, label: "Revenue" },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function TransactionsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTxn, setSelectedTxn] = useState<typeof transactions[0] | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || txn.type === typeFilter;
    const matchesStatus = statusFilter === "all" || txn.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTypeBadge = (type: string) => {
    const types: Record<string, { label: string; className: string }> = {
      p2p: { label: "P2P Transfer", className: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
      qr_payment: { label: "QR Payment", className: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300" },
      bill_payment: { label: "Bill Payment", className: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300" },
      airtime: { label: "Airtime", className: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" },
      credit_disbursement: { label: "Credit", className: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300" },
      remittance: { label: "Remittance", className: "bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300" },
      bnpl: { label: "BNPL", className: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300" },
      settlement: { label: "Settlement", className: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" },
    };
    const t = types[type] || { label: type, className: "" };
    return <Badge className={t.className}>{t.label}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500 text-white">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-amber-500 text-white">Pending</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
              <p className="text-muted-foreground">Monitor and manage all platform transactions</p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Today's Transactions</div>
                <div className="text-2xl font-bold">45,678</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Total Volume</div>
                <div className="text-2xl font-bold text-green-600">{formatCurrency(1234567890)}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Avg Transaction</div>
                <div className="text-2xl font-bold">{formatCurrency(27034)}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Fees Collected</div>
                <div className="text-2xl font-bold text-blue-600">{formatCurrency(2467890)}</div>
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
                      placeholder="Search by ID or reference..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="p2p">P2P Transfer</SelectItem>
                    <SelectItem value="qr_payment">QR Payment</SelectItem>
                    <SelectItem value="bill_payment">Bill Payment</SelectItem>
                    <SelectItem value="airtime">Airtime</SelectItem>
                    <SelectItem value="credit_disbursement">Credit</SelectItem>
                    <SelectItem value="remittance">Remittance</SelectItem>
                    <SelectItem value="bnpl">BNPL</SelectItem>
                    <SelectItem value="settlement">Settlement</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Transactions Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Fee</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((txn) => (
                    <TableRow key={txn.id} className="cursor-pointer hover:bg-muted/50" onClick={() => { setSelectedTxn(txn); setShowDetail(true); }}>
                      <TableCell>
                        <div>
                          <p className="font-mono text-sm">{txn.id}</p>
                          <p className="text-xs text-muted-foreground">{txn.reference}</p>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(txn.type)}</TableCell>
                      <TableCell>
                        <p className="font-medium">{txn.fromUser || txn.fromSystem}</p>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{txn.toUser || txn.toMerchant || txn.toBiller || txn.toNetwork || txn.toCountry}</p>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(txn.amount)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatCurrency(txn.fee)}</TableCell>
                      <TableCell>{getStatusBadge(txn.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{txn.timestamp.split(' ')[1]}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedTxn(txn); setShowDetail(true); }}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Detail Modal */}
          <Dialog open={showDetail} onOpenChange={setShowDetail}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Transaction Details - {selectedTxn?.id}</DialogTitle>
                <DialogDescription>Complete transaction information</DialogDescription>
              </DialogHeader>
              {selectedTxn && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Reference</p>
                      <p className="font-mono font-medium">{selectedTxn.reference}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      {getTypeBadge(selectedTxn.type)}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">From</p>
                      <p className="font-medium">{selectedTxn.fromUser || selectedTxn.fromSystem}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">To</p>
                      <p className="font-medium">{selectedTxn.toUser || selectedTxn.toMerchant || selectedTxn.toBiller || selectedTxn.toNetwork || selectedTxn.toCountry}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Timestamp</p>
                      <p>{selectedTxn.timestamp}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      {getStatusBadge(selectedTxn.status)}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-muted-foreground">Amount</p>
                        <p className="text-xl font-bold">{formatCurrency(selectedTxn.amount)}</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-muted-foreground">Fee</p>
                        <p className="text-xl font-bold text-red-600">{formatCurrency(selectedTxn.fee)}</p>
                      </CardContent>
                    </Card>
                    <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
                      <CardContent className="p-4 text-center">
                        <p className="text-sm text-muted-foreground">Net</p>
                        <p className="text-xl font-bold text-green-600">{formatCurrency(selectedTxn.amount - selectedTxn.fee)}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {selectedTxn.failureReason && (
                    <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg">
                      <p className="text-sm font-medium text-red-700">Failure Reason</p>
                      <p className="text-sm text-red-600">{selectedTxn.failureReason}</p>
                    </div>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
