"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FileText, Search, Filter, Download, 
  ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Wallet, Building2, CreditCard, TrendingUp, Clock,
  Shield, Store, AlertTriangle, User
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

// Mock audit logs
const auditLogs = [
  { id: "AUD001", timestamp: "2024-02-14 14:35:22", action: "USER_LOGIN", user: "admin@groway.co.za", userType: "admin", resource: "Authentication", details: "Successful login from IP 41.123.45.67", severity: "info" },
  { id: "AUD002", timestamp: "2024-02-14 14:32:15", action: "KYC_APPROVED", user: "john.agent@groway.co.za", userType: "admin", resource: "KYC", details: "KYC approved for user USR002 - Nomsa Dlamini", severity: "success" },
  { id: "AUD003", timestamp: "2024-02-14 14:30:45", action: "MERCHANT_SUSPENDED", user: "sarah.agent@groway.co.za", userType: "admin", resource: "Merchant", details: "Merchant MER005 - Auto Parts SA suspended due to fraud suspicion", severity: "warning" },
  { id: "AUD004", timestamp: "2024-02-14 14:28:30", action: "SETTLEMENT_PROCESSED", user: "system", userType: "system", resource: "Settlements", details: "Settlement SET007 processed for R33,876.54 to Tech Store SA", severity: "info" },
  { id: "AUD005", timestamp: "2024-02-14 14:25:18", action: "REFUND_ISSUED", user: "admin@groway.co.za", userType: "admin", resource: "Transactions", details: "Refund of R1,250.00 issued for TXN123456", severity: "info" },
  { id: "AUD006", timestamp: "2024-02-14 14:20:55", action: "KYB_REJECTED", user: "mike.agent@groway.co.za", userType: "admin", resource: "KYB", details: "KYB rejected for MER007 - Sports World: Invalid tax clearance", severity: "error" },
  { id: "AUD007", timestamp: "2024-02-14 14:15:42", action: "USER_SUSPENDED", user: "admin@groway.co.za", userType: "admin", resource: "User", details: "User USR004 - Priya Naidoo suspended: Suspicious activity detected", severity: "warning" },
  { id: "AUD008", timestamp: "2024-02-14 14:10:30", action: "FEE_UPDATED", user: "admin@groway.co.za", userType: "admin", resource: "Services", details: "P2P Transfer fee updated from 0.5% to 1%", severity: "info" },
  { id: "AUD009", timestamp: "2024-02-14 14:05:22", action: "DISPUTE_RESOLVED", user: "sarah.agent@groway.co.za", userType: "admin", resource: "Disputes", details: "Dispute DSP005 resolved - Refund processed", severity: "success" },
  { id: "AUD010", timestamp: "2024-02-14 14:00:15", action: "LOGIN_FAILED", user: "unknown", userType: "unknown", resource: "Authentication", details: "Failed login attempt for admin@groway.co.za from IP 192.168.1.100", severity: "error" },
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
  { href: "/admin/revenue", icon: TrendingUp, label: "Revenue" },
  { href: "/admin/services", icon: Filter, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: FileText, label: "Audit Logs", active: true },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === "all" || log.action.includes(actionFilter.toUpperCase());
    const matchesSeverity = severityFilter === "all" || log.severity === severityFilter;
    return matchesSearch && matchesAction && matchesSeverity;
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'info':
        return <Badge variant="secondary">Info</Badge>;
      case 'success':
        return <Badge className="bg-green-500 text-white">Success</Badge>;
      case 'warning':
        return <Badge className="bg-amber-500 text-white">Warning</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">{severity}</Badge>;
    }
  };

  const getUserTypeBadge = (userType: string) => {
    switch (userType) {
      case 'admin':
        return <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">Admin</Badge>;
      case 'system':
        return <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">System</Badge>;
      default:
        return <Badge variant="outline">{userType}</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Audit Logs</h1>
              <p className="text-muted-foreground">Track all platform activities and changes</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Logs
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Today's Events</div>
                <div className="text-2xl font-bold">1,234</div>
              </CardContent>
            </Card>
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Warnings</div>
                <div className="text-2xl font-bold text-amber-600">23</div>
              </CardContent>
            </Card>
            <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Errors</div>
                <div className="text-2xl font-bold text-red-600">5</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Admin Actions</div>
                <div className="text-2xl font-bold">156</div>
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
                      placeholder="Search logs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Action Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="user">User Actions</SelectItem>
                    <SelectItem value="kyc">KYC/KYB</SelectItem>
                    <SelectItem value="settlement">Settlements</SelectItem>
                    <SelectItem value="transaction">Transactions</SelectItem>
                    <SelectItem value="login">Authentication</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Logs Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Resource</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Severity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm whitespace-nowrap">
                        {log.timestamp}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-mono">{log.action}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{log.user}</span>
                          {getUserTypeBadge(log.userType)}
                        </div>
                      </TableCell>
                      <TableCell>{log.resource}</TableCell>
                      <TableCell className="max-w-[300px] truncate text-sm text-muted-foreground">
                        {log.details}
                      </TableCell>
                      <TableCell>{getSeverityBadge(log.severity)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
