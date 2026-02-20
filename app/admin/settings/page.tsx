"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Settings, ChevronLeft, Activity, Users, Ban, ArrowUpRight, 
  Wallet, Building2, CreditCard, TrendingUp, Shield, Store,
  AlertTriangle, Save, Globe, Bell, Lock, Database
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { Label } from "@/components/ui/label";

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
  { href: "/admin/services", icon: Settings, label: "Services & Fees" },
  { section: "System" },
  { href: "/admin/support", icon: Users, label: "Support Tickets" },
  { href: "/admin/audit", icon: Activity, label: "Audit Logs" },
  { href: "/admin/settings", icon: Settings, label: "Settings", active: true },
];

export default function AdminSettings() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [kycRequired, setKycRequired] = useState(true);
  const [twoFactorRequired, setTwoFactorRequired] = useState(false);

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
              <h1 className="text-3xl font-bold text-foreground">Platform Settings</h1>
              <p className="text-muted-foreground">Configure system-wide settings and preferences</p>
            </div>
          </div>

          {/* Settings Tabs */}
          <Tabs defaultValue="general" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="api">API & Keys</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Platform Configuration
                  </CardTitle>
                  <CardDescription>General platform settings and maintenance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-muted-foreground">Temporarily disable all user access</p>
                    </div>
                    <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>KYC Required for Transactions</Label>
                      <p className="text-sm text-muted-foreground">Require KYC verification before transactions</p>
                    </div>
                    <Switch checked={kycRequired} onCheckedChange={setKycRequired} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Platform Name</Label>
                      <Input defaultValue="Groway" className="mt-1" />
                    </div>
                    <div>
                      <Label>Support Email</Label>
                      <Input defaultValue="support@groway.co.za" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label>Maintenance Message</Label>
                    <Textarea 
                      defaultValue="We are currently performing scheduled maintenance. Please try again later." 
                      className="mt-1" 
                    />
                  </div>

                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    System Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Version</p>
                      <p className="text-xl font-bold">3.2.1</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Environment</p>
                      <p className="text-xl font-bold">Production</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Last Deploy</p>
                      <p className="text-xl font-bold">2h ago</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Uptime</p>
                      <p className="text-xl font-bold">99.98%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Security Settings
                  </CardTitle>
                  <CardDescription>Configure security and access controls</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Two-Factor Authentication Required</Label>
                      <p className="text-sm text-muted-foreground">Require 2FA for all admin accounts</p>
                    </div>
                    <Switch checked={twoFactorRequired} onCheckedChange={setTwoFactorRequired} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Session Timeout (minutes)</Label>
                      <Input type="number" defaultValue="30" className="mt-1" />
                    </div>
                    <div>
                      <Label>Max Login Attempts</Label>
                      <Input type="number" defaultValue="5" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label>IP Whitelist</Label>
                    <Textarea 
                      placeholder="Enter allowed IP addresses, one per line..." 
                      className="mt-1 font-mono" 
                    />
                    <p className="text-xs text-muted-foreground mt-1">Leave empty to allow all IPs</p>
                  </div>

                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save Security Settings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Password Policy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Minimum Password Length</Label>
                      <Input type="number" defaultValue="8" className="mt-1" />
                    </div>
                    <div>
                      <Label>Password Expiry (days)</Label>
                      <Input type="number" defaultValue="90" className="mt-1" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Switch defaultChecked />
                    <span className="text-sm">Require uppercase letters</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Switch defaultChecked />
                    <span className="text-sm">Require numbers</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Switch defaultChecked />
                    <span className="text-sm">Require special characters</span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notification Settings
                  </CardTitle>
                  <CardDescription>Configure system notifications and alerts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Large Transaction Alerts</p>
                        <p className="text-sm text-muted-foreground">Alert when transactions exceed threshold</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Input type="number" defaultValue="500000" className="w-32" />
                        <span className="text-sm text-muted-foreground">cents</span>
                        <Switch defaultChecked />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Failed Transaction Alerts</p>
                        <p className="text-sm text-muted-foreground">Alert on transaction failures</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">KYC Pending Alerts</p>
                        <p className="text-sm text-muted-foreground">Daily digest of pending KYC reviews</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">System Error Alerts</p>
                        <p className="text-sm text-muted-foreground">Immediate alerts for system errors</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Settlement Notifications</p>
                        <p className="text-sm text-muted-foreground">Alert when settlements are processed</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Label>Admin Notification Email</Label>
                    <Input defaultValue="admin@groway.co.za" className="mt-1" />
                  </div>

                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save Notification Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>API Configuration</CardTitle>
                  <CardDescription>Manage API keys and access</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>API Version</Label>
                      <Select defaultValue="v1">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="v1">v1 (Current)</SelectItem>
                          <SelectItem value="v2">v2 (Beta)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Rate Limit (requests/min)</Label>
                      <Input type="number" defaultValue="1000" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label>Webhook URL</Label>
                    <Input placeholder="https://your-webhook-url.com" className="mt-1" />
                  </div>

                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save API Settings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>Manage platform API keys</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Production Key", key: "gr_live_**********************", created: "2023-01-15", status: "active" },
                      { name: "Test Key", key: "gr_test_**********************", created: "2023-01-15", status: "active" },
                    ].map((apiKey, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{apiKey.name}</p>
                          <p className="text-sm font-mono text-muted-foreground">{apiKey.key}</p>
                          <p className="text-xs text-muted-foreground">Created: {apiKey.created}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">Regenerate</Button>
                          <Button variant="outline" size="sm">Revoke</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
