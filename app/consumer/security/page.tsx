"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  Lock,
  Smartphone,
  Shield,
  Key,
  Fingerprint,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function SecurityPage() {
  const { toast } = useToast();
  const [biometric, setBiometric] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [showPinChange, setShowPinChange] = useState(false);
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const securityItems = [
    {
      icon: Smartphone,
      title: "Device Management",
      description: "Manage devices logged into your account",
      status: "3 devices",
      action: () => {}
    },
    {
      icon: Shield,
      title: "Login Alerts",
      description: "Get notified of new logins",
      status: "Enabled",
      action: () => {}
    },
    {
      icon: Key,
      title: "Transaction Limits",
      description: "View and adjust your limits",
      status: "R5,000/day",
      action: () => {}
    },
  ];

  const handlePinChange = () => {
    if (newPin !== confirmPin) {
      toast({ title: "PINs don't match", variant: "destructive" });
      return;
    }
    if (newPin.length !== 4) {
      toast({ title: "PIN must be 4 digits", variant: "destructive" });
      return;
    }
    toast({ title: "PIN changed successfully" });
    setShowPinChange(false);
    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Security" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Security Score */}
        <Card className="mb-6 bg-gradient-to-br from-[#34ae7c]/10 to-[#3db571]/10 border-[#34ae7c]/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#34ae7c] flex items-center justify-center">
                <span className="text-2xl font-bold text-white">85</span>
              </div>
              <div>
                <h2 className="font-semibold">Security Score</h2>
                <p className="text-sm text-muted-foreground">Your account is well protected</p>
                <p className="text-xs text-[#34ae7c] mt-1">Good - Add 2FA to improve</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Authentication */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Authentication</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Fingerprint className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Biometric Login</p>
                  <p className="text-xs text-muted-foreground">Face ID / Fingerprint</p>
                </div>
              </div>
              <Switch checked={biometric} onCheckedChange={setBiometric} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Two-Factor Auth</p>
                  <p className="text-xs text-muted-foreground">Extra security layer</p>
                </div>
              </div>
              <Switch checked={twoFA} onCheckedChange={setTwoFA} />
            </div>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => setShowPinChange(true)}
            >
              <Key className="w-4 h-4 mr-2" />
              Change PIN
            </Button>
          </CardContent>
        </Card>

        {/* Security Items */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Security Settings</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {securityItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    key={i}
                    onClick={item.action}
                    className="w-full flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1 text-left">
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.status}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Login from iPhone 15 Pro</p>
                  <p className="text-xs text-muted-foreground">Johannesburg • 2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <Lock className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">PIN changed</p>
                  <p className="text-xs text-muted-foreground">3 days ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Login from MacBook Pro</p>
                  <p className="text-xs text-muted-foreground">Johannesburg • 5 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Change PIN Dialog */}
      <Dialog open={showPinChange} onOpenChange={setShowPinChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change PIN</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Current PIN</label>
              <Input
                type="password"
                maxLength={4}
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="••••"
                className="text-center text-2xl tracking-widest"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">New PIN</label>
              <Input
                type="password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="••••"
                className="text-center text-2xl tracking-widest"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Confirm New PIN</label>
              <Input
                type="password"
                maxLength={4}
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="••••"
                className="text-center text-2xl tracking-widest"
              />
            </div>
            <Button onClick={handlePinChange} className="w-full bg-[#34ae7c]">
              Update PIN
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
