"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  MessageSquare, Search, Filter, Download, 
  ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Wallet, Building2, CreditCard, TrendingUp, Clock,
  CheckCircle, AlertTriangle, User, Send,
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Mock support tickets
const tickets = [
  { id: "TKT001", subject: "Cannot withdraw funds", user: "Thabo Molefe", userType: "consumer", priority: "high", status: "open", category: "Wallet", created: "2024-02-14 14:30", assignedTo: null, messages: 3 },
  { id: "TKT002", subject: "Settlement delayed", user: "Tech Store SA", userType: "merchant", priority: "high", status: "in_progress", category: "Settlements", created: "2024-02-14 12:15", assignedTo: "John Agent", messages: 5 },
  { id: "TKT003", subject: "KYB documents not uploading", user: "Food Express", userType: "merchant", priority: "medium", status: "open", category: "Verification", created: "2024-02-14 11:45", assignedTo: null, messages: 2 },
  { id: "TKT004", subject: "Transaction not reflecting", user: "Nomsa Dlamini", userType: "consumer", priority: "medium", status: "resolved", category: "Transactions", created: "2024-02-13 16:20", assignedTo: "Sarah Agent", messages: 8 },
  { id: "TKT005", subject: "App crashes on login", user: "Johan van der Berg", userType: "consumer", priority: "high", status: "in_progress", category: "Technical", created: "2024-02-13 15:00", assignedTo: "Mike Tech", messages: 4 },
  { id: "TKT006", subject: "Need to update business details", user: "Fashion Hub", userType: "merchant", priority: "low", status: "open", category: "Account", created: "2024-02-13 14:30", assignedTo: null, messages: 1 },
  { id: "TKT007", subject: "Refund not processed", user: "Priya Naidoo", userType: "consumer", priority: "high", status: "resolved", category: "Refunds", created: "2024-02-12 10:15", assignedTo: "John Agent", messages: 6 },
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
  { href: "/admin/support", icon: MessageSquare, label: "Support Tickets", active: true },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Filter, label: "Settings" },
];

export default function SupportTickets() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTicket, setSelectedTicket] = useState<typeof tickets[0] | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [response, setResponse] = useState("");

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge className="bg-red-500 text-white">Open</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-500 text-white">In Progress</Badge>;
      case 'resolved':
        return <Badge className="bg-green-500 text-white">Resolved</Badge>;
      case 'closed':
        return <Badge variant="secondary">Closed</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Support Tickets</h1>
              <p className="text-muted-foreground">Manage customer support requests</p>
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
                    <div className="text-sm text-muted-foreground">Open Tickets</div>
                    <div className="text-2xl font-bold">23</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">In Progress</div>
                    <div className="text-2xl font-bold">15</div>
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
                    <div className="text-sm text-muted-foreground">Resolved Today</div>
                    <div className="text-2xl font-bold">34</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Avg Response</div>
                    <div className="text-2xl font-bold">2.5h</div>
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
                      placeholder="Search tickets..."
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
                    <SelectItem value="in_progress">In Progress</SelectItem>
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
              </div>
            </CardContent>
          </Card>

          {/* Tickets Tabs */}
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList>
              <TabsTrigger value="all">All Tickets</TabsTrigger>
              <TabsTrigger value="consumer">Consumer</TabsTrigger>
              <TabsTrigger value="merchant">Merchant</TabsTrigger>
              <TabsTrigger value="unassigned">Unassigned</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {tickets.map((ticket) => (
                <Card key={ticket.id} className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => { setSelectedTicket(ticket); setShowDetailModal(true); }}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${ticket.priority === 'high' ? 'bg-red-500' : ticket.priority === 'medium' ? 'bg-amber-500' : 'bg-gray-400'} text-white`}>
                          <MessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{ticket.subject}</h3>
                            {getPriorityBadge(ticket.priority)}
                            {getStatusBadge(ticket.status)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {ticket.user}
                            </span>
                            <span>•</span>
                            <span>{ticket.category}</span>
                            <span>•</span>
                            <span>{ticket.messages} messages</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{ticket.created}</p>
                        {ticket.assignedTo ? (
                          <p className="text-sm">Assigned: {ticket.assignedTo}</p>
                        ) : (
                          <Badge variant="outline" className="text-amber-600 border-amber-600">Unassigned</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="consumer" className="space-y-4">
              {tickets.filter(t => t.userType === 'consumer').map((ticket) => (
                <Card key={ticket.id} className="hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center">
                          <User className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{ticket.subject}</h3>
                          <p className="text-sm text-muted-foreground">{ticket.user}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getPriorityBadge(ticket.priority)}
                        {getStatusBadge(ticket.status)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="merchant" className="space-y-4">
              {tickets.filter(t => t.userType === 'merchant').map((ticket) => (
                <Card key={ticket.id} className="hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center">
                          <Building2 className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{ticket.subject}</h3>
                          <p className="text-sm text-muted-foreground">{ticket.user}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getPriorityBadge(ticket.priority)}
                        {getStatusBadge(ticket.status)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="unassigned" className="space-y-4">
              {tickets.filter(t => !t.assignedTo).map((ticket) => (
                <Card key={ticket.id} className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center">
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{ticket.subject}</h3>
                          <p className="text-sm text-muted-foreground">{ticket.user}</p>
                        </div>
                      </div>
                      <Button size="sm">
                        Assign to Me
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>

          {/* Detail Modal */}
          <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Ticket {selectedTicket?.id}</DialogTitle>
                <DialogDescription>{selectedTicket?.subject}</DialogDescription>
              </DialogHeader>
              {selectedTicket && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">User</p>
                      <p className="font-medium">{selectedTicket.user}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{selectedTicket.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Created</p>
                      <p>{selectedTicket.created}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Assigned To</p>
                      <p>{selectedTicket.assignedTo || 'Unassigned'}</p>
                    </div>
                  </div>

                  {/* Message Thread */}
                  <div className="space-y-3 max-h-[200px] overflow-y-auto">
                    <div className="p-3 bg-secondary rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">System • {selectedTicket.created}</p>
                      <p className="text-sm">Ticket created: {selectedTicket.subject}</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">{selectedTicket.user} • {selectedTicket.created}</p>
                      <p className="text-sm">I'm experiencing an issue and need assistance.</p>
                    </div>
                  </div>

                  {/* Response */}
                  <div className="space-y-2">
                    <Textarea 
                      placeholder="Type your response..." 
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              )}
              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                  Close
                </Button>
                <Button>
                  <Send className="w-4 h-4 mr-2" />
                  Send Response
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
