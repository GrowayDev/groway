"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Settings, Search, Filter, Download, 
  ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Wallet, Building2, CreditCard, TrendingUp, CheckCircle,
  XCircle, Edit, Save,
  Shield, Store, AlertTriangle
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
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

// Mock services data
const services = [
  { id: "SVC001", name: "P2P Transfers", status: "active", feeType: "percentage", feeValue: 1, minFee: 0, maxFee: 5000, dailyVolume: 45000, enabled: true },
  { id: "SVC002", name: "QR Payments", status: "active", feeType: "percentage", feeValue: 2, minFee: 0, maxFee: 10000, dailyVolume: 32000, enabled: true },
  { id: "SVC003", name: "Bill Payments", status: "active", feeType: "fixed", feeValue: 200, minFee: 200, maxFee: 200, dailyVolume: 15000, enabled: true },
  { id: "SVC004", name: "Airtime & Data", status: "active", feeType: "percentage", feeValue: 0, minFee: 0, maxFee: 0, dailyVolume: 28000, enabled: true },
  { id: "SVC005", name: "Credit Marketplace", status: "active", feeType: "referral", feeValue: 15000, minFee: 0, maxFee: 50000, dailyVolume: 500, enabled: true },
  { id: "SVC006", name: "BNPL", status: "active", feeType: "percentage", feeValue: 4, minFee: 0, maxFee: 50000, dailyVolume: 1200, enabled: true },
  { id: "SVC007", name: "Remittance", status: "active", feeType: "tiered", feeValue: 3, minFee: 2000, maxFee: 50000, dailyVolume: 800, enabled: true },
  { id: "SVC008", name: "Pay+ EWA", status: "active", feeType: "percentage", feeValue: 3, minFee: 0, maxFee: 0, dailyVolume: 3500, enabled: true },
  { id: "SVC009", name: "Travel & Tickets", status: "beta", feeType: "percentage", feeValue: 2.5, minFee: 300, maxFee: 15000, dailyVolume: 450, enabled: true },
  { id: "SVC010", name: "Vouchers", status: "active", feeType: "percentage", feeValue: 1.5, minFee: 0, maxFee: 5000, dailyVolume: 5200, enabled: true },
];

const integrations = [
  { id: "INT001", name: "Standard Bank", type: "Acquiring", status: "connected", lastSync: "2024-02-14 14:30", health: "healthy" },
  { id: "INT002", name: "BankServ / PayShap", type: "Payments", status: "connected", lastSync: "2024-02-14 14:32", health: "healthy" },
  { id: "INT003", name: "Twilio", type: "SMS", status: "connected", lastSync: "2024-02-14 14:28", health: "healthy" },
  { id: "INT004", name: "Firebase", type: "Push Notifications", status: "connected", lastSync: "2024-02-14 14:30", health: "degraded" },
  { id: "INT005", name: "Vodacom", type: "Airtime", status: "connected", lastSync: "2024-02-14 14:25", health: "healthy" },
  { id: "INT006", name: "MTN", type: "Airtime", status: "connected", lastSync: "2024-02-14 14:26", health: "healthy" },
  { id: "INT007", name: "Cell C", type: "Airtime", status: "disconnected", lastSync: "2024-02-13 08:00", health: "error" },
  { id: "INT008", name: "FlySafair", type: "Travel", status: "connected", lastSync: "2024-02-14 14:20", health: "healthy" },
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
  { href: "/admin/services", icon: Settings, label: "Services & Fees", active: true },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

export default function ServicesManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 0,
    }).format(cents / 100);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 text-white">Active</Badge>;
      case 'beta':
        return <Badge className="bg-amber-500 text-white">Beta</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'healthy':
        return <Badge className="bg-green-500 text-white">Healthy</Badge>;
      case 'degraded':
        return <Badge className="bg-amber-500 text-white">Degraded</Badge>;
      case 'error':
        return <Badge className="bg-red-500 text-white">Error</Badge>;
      default:
        return <Badge variant="secondary">{health}</Badge>;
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
              <h1 className="text-3xl font-bold text-foreground">Services & Fees</h1>
              <p className="text-muted-foreground">Configure platform services and pricing</p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Configuration
            </Button>
          </div>

          {/* Services Tabs */}
          <Tabs defaultValue="services" className="space-y-6">
            <TabsList>
              <TabsTrigger value="services">Platform Services</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
              <TabsTrigger value="limits">Transaction Limits</TabsTrigger>
            </TabsList>

            <TabsContent value="services">
              {/* Search */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search services..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((service) => (
                  <Card key={service.id} className="hover:border-primary/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{service.name}</h3>
                          {getStatusBadge(service.status)}
                        </div>
                        <Switch checked={service.enabled} />
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Fee Type</span>
                          <span className="capitalize">{service.feeType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Fee Value</span>
                          <span>
                            {service.feeType === 'fixed' || service.feeType === 'referral' 
                              ? formatCurrency(service.feeValue) 
                              : `${service.feeValue}%`}
                          </span>
                        </div>
                        {service.feeType === 'percentage' && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Fee Range</span>
                            <span>{formatCurrency(service.minFee)} - {formatCurrency(service.maxFee)}</span>
                          </div>
                        )}
                        <div className="flex justify-between pt-2 border-t">
                          <span className="text-muted-foreground">Daily Volume</span>
                          <span className="font-medium">{service.dailyVolume.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full mt-4"
                        onClick={() => { setSelectedService(service); setShowEditModal(true); }}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="integrations">
              <div className="space-y-4">
                {integrations.map((integration) => (
                  <Card key={integration.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            integration.status === 'connected' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
                          }`}>
                            {integration.status === 'connected' ? (
                              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-300" />
                            ) : (
                              <XCircle className="w-6 h-6 text-red-600 dark:text-red-300" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{integration.name}</h3>
                              {getHealthBadge(integration.health)}
                            </div>
                            <p className="text-sm text-muted-foreground">{integration.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Last Sync</p>
                          <p className="text-sm font-medium">{integration.lastSync}</p>
                          <Button variant="outline" size="sm" className="mt-2">
                            {integration.status === 'connected' ? 'Test Connection' : 'Reconnect'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="limits">
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Limits by KYC Tier</CardTitle>
                  <CardDescription>Configure daily, weekly, and monthly limits for users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      { tier: "Bronze (No KYC)", daily: 500000, weekly: 2000000, monthly: 10000000 },
                      { tier: "Silver (Basic KYC)", daily: 2000000, weekly: 7000000, monthly: 30000000 },
                      { tier: "Gold (Full KYC)", daily: 5000000, weekly: 20000000, monthly: 100000000 },
                      { tier: "Platinum (Premium)", daily: 10000000, weekly: 50000000, monthly: 250000000 },
                    ].map((tier, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <h4 className="font-semibold mb-3">{tier.tier}</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="text-sm text-muted-foreground">Daily Limit</label>
                            <Input defaultValue={formatCurrency(tier.daily)} className="mt-1" />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground">Weekly Limit</label>
                            <Input defaultValue={formatCurrency(tier.weekly)} className="mt-1" />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground">Monthly Limit</label>
                            <Input defaultValue={formatCurrency(tier.monthly)} className="mt-1" />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button className="w-full">
                      <Save className="w-4 h-4 mr-2" />
                      Save Limit Configuration
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Edit Service Modal */}
          <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <DialogTitle>Configure Service - {selectedService?.name}</DialogTitle>
                <DialogDescription>Update service settings and fee structure</DialogDescription>
              </DialogHeader>
              {selectedService && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Service Name</label>
                      <Input defaultValue={selectedService.name} className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Status</label>
                      <Select defaultValue={selectedService.status}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="beta">Beta</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Fee Type</label>
                      <Select defaultValue={selectedService.feeType}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">Percentage</SelectItem>
                          <SelectItem value="fixed">Fixed</SelectItem>
                          <SelectItem value="tiered">Tiered</SelectItem>
                          <SelectItem value="referral">Referral</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Fee Value</label>
                      <Input 
                        type="number" 
                        defaultValue={selectedService.feeValue} 
                        className="mt-1" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Minimum Fee (cents)</label>
                      <Input type="number" defaultValue={selectedService.minFee} className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Maximum Fee (cents)</label>
                      <Input type="number" defaultValue={selectedService.maxFee} className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Service Description</label>
                    <Textarea 
                      placeholder="Enter service description..." 
                      className="mt-1" 
                    />
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowEditModal(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowEditModal(false)}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
