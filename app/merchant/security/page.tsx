"use client";

import { useState } from "react";
import {
  Shield, Lock, Smartphone, Key, Eye, EyeOff, 
  Check
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const securitySettings = [
  { id: "2fa", label: "Two-Factor Authentication", description: "Add extra security to your account", enabled: true },
  { id: "biometric", label: "Biometric Login", description: "Use fingerprint or face ID", enabled: true },
  { id: "login_alerts", label: "Login Alerts", description: "Get notified of new logins", enabled: true },
  { id: "session_timeout", label: "Auto Logout", description: "15 minutes of inactivity", enabled: true },
];

export default function SecurityPage() {
  const [settings, setSettings] = useState(securitySettings);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ));
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Security Settings" />

      <div className="py-4 px-4 space-y-4">
        {/* Security Status */}
        <div className="bg-success/10 border border-success/30 rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
            <Shield className="w-6 h-6 text-success" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-success">Account Secured</p>
            <p className="text-sm text-muted-foreground">All security features are active</p>
          </div>
          <Check className="w-5 h-5 text-success" />
        </div>

        {/* Security Score */}
        <div className="bg-secondary rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Security Score</h3>
            <span className="text-2xl font-bold text-success">95%</span>
          </div>
          <div className="h-2 bg-tertiary rounded-full overflow-hidden">
            <div className="h-full bg-success rounded-full" style={{ width: "95%" }} />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Excellent! Your account is well protected</p>
        </div>

        {/* Security Settings */}
        <div className="space-y-2">
          <h3 className="font-semibold">Security Features</h3>
          <div className="bg-secondary rounded-xl divide-y divide-border">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{setting.label}</p>
                  <p className="text-xs text-muted-foreground">{setting.description}</p>
                </div>
                <button
                  onClick={() => toggleSetting(setting.id)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    setting.enabled ? "bg-primary" : "bg-tertiary"
                  )}
                >
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform",
                      setting.enabled ? "translate-x-6" : "translate-x-0.5"
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Change Password */}
        <div className="space-y-2">
          <h3 className="font-semibold">Change Password</h3>
          <div className="bg-secondary rounded-xl p-4 space-y-3">
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">Current Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="h-10 pr-10"
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">New Password</label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="h-10"
              />
            </div>
            <Button className="w-full gradient-card h-10">
              Update Password
            </Button>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="space-y-2">
          <h3 className="font-semibold">Active Sessions</h3>
          <div className="bg-secondary rounded-xl divide-y divide-border">
            <div className="flex items-center gap-3 p-4">
              <Smartphone className="w-5 h-5 text-primary" />
              <div className="flex-1">
                <p className="font-medium text-sm">iPhone 14 Pro</p>
                <p className="text-xs text-muted-foreground">Johannesburg • Active now</p>
              </div>
              <span className="px-2 py-1 rounded-full bg-success/20 text-success text-xs">Current</span>
            </div>
            <div className="flex items-center gap-3 p-4">
              <Smartphone className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="font-medium text-sm">Samsung Galaxy S23</p>
                <p className="text-xs text-muted-foreground">Cape Town • 2 hours ago</p>
              </div>
              <Button variant="ghost" size="sm" className="text-error text-xs">Revoke</Button>
            </div>
          </div>
        </div>

        {/* Compliance Badges */}
        <div className="bg-tertiary rounded-xl p-3 text-xs text-muted-foreground text-center">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>PCI DSS Level 1</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>256-bit SSL</span>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
