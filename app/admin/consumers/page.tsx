"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Users, Search, Filter, Download, MoreHorizontal, 
  Eye, Shield, Ban, CheckCircle, AlertTriangle,
  ArrowUpRight, ChevronLeft, Activity
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Table, TableBody, TableCell, TableHead, 
  TableHeader, TableRow 
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

// Mock consumer data
const consumers = [
  { id: "USR001", name: "Thabo Molefe", email: "thabo@email.com", phone: "+27 82 123 4567", kycStatus: "verified", walletBalance: 4567800, tier: "gold", status: "active", joinDate: "2024-01-15", lastActive: "2024-02-14" },
  { id: "USR002", name: "Nomsa Dlamini", email: "nomsa@email.com", phone: "+27 83 234 5678", kycStatus: "pending", walletBalance: 234500, tier: "bronze", status: "active", joinDate: "2024-02-01", lastActive: "2024-02-14" },
  { id: "USR003", name: "Johan van der Berg", email: "johan@email.com", phone: "+27 84 345 6789", kycStatus: "verified", walletBalance: 8901200, tier: "platinum", status: "active", joinDate: "2023-06-20", lastActive: "2024-02-13" },
  { id: "USR004", name: "Priya Naidoo", email: "priya@email.com", phone: "+27 85 456 7890", kycStatus: "verified", walletBalance: 1234500, tier: "silver", status: "suspended", joinDate: "2023-11-10", lastActive: "2024-02-10" },
  { id: "USR005", name: "Sipho Zulu", email: "sipho@email.com", phone: "+27 86 567 8901", kycStatus: "rejected", walletBalance: 0, tier: "bronze", status: "active", joinDate: "2024-02-10", lastActive: "2024-02-12" },
  { id: "USR006", name: "Maria Santos", email: "maria@email.com", phone: "+27 87 678 9012", kycStatus: "verified", walletBalance: 5678900, tier: "gold", status: "active", joinDate: "2023-08-05", lastActive: "2024-02-14" },
  { id: "USR007", name: "David Smith", email: "david@email.com", phone: "+27 78 789 0123", kycStatus: "pending", walletBalance: 89000, tier: "bronze", status: "active", joinDate: "2024-02-12", lastActive: "2024-02-14" },
  { id: "USR008", name: "Fatima Hassan", email: "fatima@email.com", phone: "+27 79 890 1234", kycStatus: "verified", walletBalance: 3456700, tier: "silver", status: "active", joinDate: "2023-09-18", lastActive: "2024-02-14" },
];

const sidebarLinks = [
  { href: "/admin", icon: Activity, label: "Dashboard" },
  { section: "Consumer" },
  { href: "/admin/consumers", icon: Users, label: "User Management", active: true },
  { href: "/admin/kyc", icon: Shield, label: "KYC Verification" },
  { href: "/admin/disputes", icon: AlertTriangle, label: "Disputes" },
  { section: "Merchant" },
  { href: "/admin/merchants", icon: Users, label: "Merchant Management" },
  { href: "/admin/kyb", icon: Shield, label: "KYB Verification" },
  { href: "/admin/settlements", icon: Ban, label: "Settlements" },
  { section: "Operations" },
  { href: "/admin/transactions", icon: Eye, label: "Transactions" },
  { href: "/admin/revenue", icon: ArrowUpRight, label: "Revenue" },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function ConsumerManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [kycFilter, setKycFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<typeof consumers[0] | null>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  const filteredConsumers = consumers.filter(consumer => {
    const matchesSearch = consumer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consumer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consumer.phone.includes(searchQuery);
    const matchesStatus = statusFilter === "all" || consumer.status === statusFilter;
    const matchesKyc = kycFilter === "all" || consumer.kycStatus === kycFilter;
    return matchesSearch && matchesStatus && matchesKyc;
  });

  const getKycBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-500 text-white">Verified</Badge>;
      case 'pending':
        return <Badge className="bg-amber-500 text-white">Pending</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500 text-white">Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTierBadge = (tier: string) => {
    const colors: Record<string, string> = {
      bronze: "bg-amber-700 text-white",
      silver: "bg-gray-400 text-white",
      gold: "bg-yellow-500 text-white",
      platinum: "bg-gradient-to-r from-gray-300 to-gray-500 text-gray-800",
    };
    return <Badge className={colors[tier] || ""}>{tier.charAt(0).toUpperCase() + tier.slice(1)}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 text-white">Active</Badge>;
      case 'suspended':
        return <Badge className="bg-red-500 text-white">Suspended</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Consumer Management</h1>
              <p className="text-muted-foreground">Manage user accounts and permissions</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Total Users</div>
                <div className="text-2xl font-bold">245,678</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Active Users</div>
                <div className="text-2xl font-bold text-green-600">189,432</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">KYC Verified</div>
                <div className="text-2xl font-bold text-blue-600">156,789</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Suspended</div>
                <div className="text-2xl font-bold text-red-600">1,234</div>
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
                      placeholder="Search by name, email, or phone..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={kycFilter} onValueChange={setKycFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="KYC Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All KYC</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>KYC Status</TableHead>
                    <TableHead>Tier</TableHead>
                    <TableHead>Wallet Balance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredConsumers.map((consumer) => (
                    <TableRow key={consumer.id} className="cursor-pointer hover:bg-muted/50" onClick={() => { setSelectedUser(consumer); setShowUserDetail(true); }}>
                      <TableCell className="font-mono text-sm">{consumer.id}</TableCell>
                      <TableCell className="font-medium">{consumer.name}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{consumer.email}</div>
                          <div className="text-muted-foreground">{consumer.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getKycBadge(consumer.kycStatus)}</TableCell>
                      <TableCell>{getTierBadge(consumer.tier)}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(consumer.walletBalance)}</TableCell>
                      <TableCell>{getStatusBadge(consumer.status)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedUser(consumer); setShowUserDetail(true); }}>
                              <Eye className="w-4 h-4 mr-2" /> View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Shield className="w-4 h-4 mr-2" /> Review KYC
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {consumer.status === 'active' ? (
                              <DropdownMenuItem className="text-red-600">
                                <Ban className="w-4 h-4 mr-2" /> Suspend Account
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem className="text-green-600">
                                <CheckCircle className="w-4 h-4 mr-2" /> Reactivate Account
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* User Detail Modal */}
          <Dialog open={showUserDetail} onOpenChange={setShowUserDetail}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>User Details</DialogTitle>
                <DialogDescription>Complete profile information</DialogDescription>
              </DialogHeader>
              {selectedUser && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">User ID</label>
                      <p className="font-mono">{selectedUser.id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                      <p className="font-medium">{selectedUser.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <p>{selectedUser.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Phone</label>
                      <p>{selectedUser.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Join Date</label>
                      <p>{new Date(selectedUser.joinDate).toLocaleDateString('en-ZA')}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Last Active</label>
                      <p>{new Date(selectedUser.lastActive).toLocaleDateString('en-ZA')}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Wallet Balance</label>
                      <p className="text-xl font-bold">{formatCurrency(selectedUser.walletBalance)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Loyalty Tier</label>
                      <div className="mt-1">{getTierBadge(selectedUser.tier)}</div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">
                      <Eye className="w-4 h-4 mr-2" /> View Transactions
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Shield className="w-4 h-4 mr-2" /> View KYC Docs
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
