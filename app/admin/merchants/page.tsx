"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Store, Search, Filter, Download, MoreHorizontal, 
  Eye, Shield, Ban, CheckCircle, AlertTriangle,
  ChevronLeft, Activity, Users, ArrowUpRight, Wallet,
  Building2, CreditCard, TrendingUp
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

// Mock merchant data
const merchants = [
  { id: "MER001", businessName: "Tech Store SA", owner: "John Mokoena", email: "john@techstore.co.za", phone: "+27 11 123 4567", category: "Electronics", kybStatus: "verified", status: "active", monthlyVolume: 45678900, joinDate: "2023-06-15", settlementSchedule: "daily" },
  { id: "MER002", businessName: "Fashion Hub", owner: "Sarah Naidoo", email: "sarah@fashionhub.co.za", phone: "+27 21 234 5678", category: "Fashion", kybStatus: "verified", status: "active", monthlyVolume: 23456700, joinDate: "2023-08-20", settlementSchedule: "weekly" },
  { id: "MER003", businessName: "Food Express", owner: "Ahmed Hassan", email: "ahmed@foodexpress.co.za", phone: "+27 12 345 6789", category: "Restaurant", kybStatus: "pending", status: "pending", monthlyVolume: 0, joinDate: "2024-02-10", settlementSchedule: "daily" },
  { id: "MER004", businessName: "Beauty Store", owner: "Precious Khumalo", email: "precious@beautystore.co.za", phone: "+27 31 456 7890", category: "Beauty", kybStatus: "verified", status: "active", monthlyVolume: 12345600, joinDate: "2023-09-05", settlementSchedule: "weekly" },
  { id: "MER005", businessName: "Auto Parts SA", owner: "Pieter van der Merwe", email: "pieter@autoparts.co.za", phone: "+27 41 567 8901", category: "Automotive", kybStatus: "verified", status: "suspended", monthlyVolume: 8901200, joinDate: "2023-04-12", settlementSchedule: "daily" },
  { id: "MER006", businessName: "Home & Garden", owner: "Nomzamo Mbatha", email: "nomzamo@homegarden.co.za", phone: "+27 51 678 9012", category: "Home", kybStatus: "verified", status: "active", monthlyVolume: 34567800, joinDate: "2023-07-28", settlementSchedule: "daily" },
  { id: "MER007", businessName: "Sports World", owner: "Lukas Meyer", email: "lukas@sportsworld.co.za", phone: "+27 13 789 0123", category: "Sports", kybStatus: "rejected", status: "rejected", monthlyVolume: 0, joinDate: "2024-01-15", settlementSchedule: "daily" },
];

const sidebarLinks = [
  { href: "/admin", icon: Activity, label: "Dashboard" },
  { section: "Consumer" },
  { href: "/admin/consumers", icon: Users, label: "User Management" },
  { href: "/admin/kyc", icon: Shield, label: "KYC Verification" },
  { href: "/admin/disputes", icon: AlertTriangle, label: "Disputes" },
  { section: "Merchant" },
  { href: "/admin/merchants", icon: Store, label: "Merchant Management", active: true },
  { href: "/admin/kyb", icon: Building2, label: "KYB Verification" },
  { href: "/admin/settlements", icon: Wallet, label: "Settlements" },
  { section: "Operations" },
  { href: "/admin/transactions", icon: CreditCard, label: "Transactions" },
  { href: "/admin/revenue", icon: TrendingUp, label: "Revenue" },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function MerchantManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedMerchant, setSelectedMerchant] = useState<typeof merchants[0] | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  const filteredMerchants = merchants.filter(merchant => {
    const matchesSearch = merchant.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      merchant.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      merchant.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || merchant.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || merchant.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getKybBadge = (status: string) => {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 text-white">Active</Badge>;
      case 'pending':
        return <Badge className="bg-amber-500 text-white">Pending</Badge>;
      case 'suspended':
        return <Badge className="bg-red-500 text-white">Suspended</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500 text-white">Rejected</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Merchant Management</h1>
              <p className="text-muted-foreground">Manage merchant accounts and business operations</p>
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
                <div className="text-sm text-muted-foreground">Total Merchants</div>
                <div className="text-2xl font-bold">3,456</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Active Merchants</div>
                <div className="text-2xl font-bold text-green-600">2,891</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Pending Approval</div>
                <div className="text-2xl font-bold text-amber-600">45</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Monthly GMV</div>
                <div className="text-2xl font-bold text-blue-600">R125.6M</div>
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
                      placeholder="Search by business name, owner, or email..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Fashion">Fashion</SelectItem>
                    <SelectItem value="Restaurant">Restaurant</SelectItem>
                    <SelectItem value="Beauty">Beauty</SelectItem>
                    <SelectItem value="Automotive">Automotive</SelectItem>
                    <SelectItem value="Home">Home</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Merchants Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Merchant ID</TableHead>
                    <TableHead>Business Name</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>KYB Status</TableHead>
                    <TableHead>Monthly Volume</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMerchants.map((merchant) => (
                    <TableRow key={merchant.id} className="cursor-pointer hover:bg-muted/50" onClick={() => { setSelectedMerchant(merchant); setShowDetail(true); }}>
                      <TableCell className="font-mono text-sm">{merchant.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{merchant.businessName}</p>
                          <p className="text-xs text-muted-foreground">{merchant.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{merchant.owner}</p>
                          <p className="text-xs text-muted-foreground">{merchant.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{merchant.category}</Badge>
                      </TableCell>
                      <TableCell>{getKybBadge(merchant.kybStatus)}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(merchant.monthlyVolume)}</TableCell>
                      <TableCell>{getStatusBadge(merchant.status)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedMerchant(merchant); setShowDetail(true); }}>
                              <Eye className="w-4 h-4 mr-2" /> View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <CreditCard className="w-4 h-4 mr-2" /> View Transactions
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Wallet className="w-4 h-4 mr-2" /> View Settlements
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {merchant.status === 'active' ? (
                              <DropdownMenuItem className="text-red-600">
                                <Ban className="w-4 h-4 mr-2" /> Suspend Merchant
                              </DropdownMenuItem>
                            ) : merchant.status === 'suspended' ? (
                              <DropdownMenuItem className="text-green-600">
                                <CheckCircle className="w-4 h-4 mr-2" /> Reactivate Merchant
                              </DropdownMenuItem>
                            ) : null}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Merchant Detail Modal */}
          <Dialog open={showDetail} onOpenChange={setShowDetail}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Merchant Details</DialogTitle>
                <DialogDescription>Complete business information</DialogDescription>
              </DialogHeader>
              {selectedMerchant && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Merchant ID</label>
                      <p className="font-mono">{selectedMerchant.id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Business Name</label>
                      <p className="font-medium">{selectedMerchant.businessName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Owner</label>
                      <p>{selectedMerchant.owner}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Category</label>
                      <p>{selectedMerchant.category}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <p>{selectedMerchant.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Phone</label>
                      <p>{selectedMerchant.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Join Date</label>
                      <p>{new Date(selectedMerchant.joinDate).toLocaleDateString('en-ZA')}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Settlement Schedule</label>
                      <p className="capitalize">{selectedMerchant.settlementSchedule}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Monthly Volume</label>
                      <p className="text-xl font-bold">{formatCurrency(selectedMerchant.monthlyVolume)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">KYB Status</label>
                      <div className="mt-1">{getKybBadge(selectedMerchant.kybStatus)}</div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">
                      <Eye className="w-4 h-4 mr-2" /> View Transactions
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Wallet className="w-4 h-4 mr-2" /> View Settlements
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Building2 className="w-4 h-4 mr-2" /> View KYB Docs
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
