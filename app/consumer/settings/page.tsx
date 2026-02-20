"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  User,
  Bell,
  Lock,
  Globe,
  Palette,
  Smartphone,
  CreditCard,
  FileText,
  HelpCircle,
  LogOut,
  ChevronRight,
  Moon,
  Sun,
  Monitor
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState(true);
  const [biometric, setBiometric] = useState(true);
  const [darkMode, setDarkMode] = useState<"light" | "dark" | "system">("system");
  const [language, setLanguage] = useState("en");

  // Apply theme on mount and when changed
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    
    if (darkMode === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.add(systemTheme);
    } else {
      root.classList.add(darkMode);
    }
  }, [darkMode]);

  const settingsSections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Profile Information", href: "/consumer/profile" },
        { icon: CreditCard, label: "Payment Methods", href: "/consumer/cards" },
        { icon: Smartphone, label: "Linked Devices", href: "/consumer/devices" },
      ]
    },
    {
      title: "Security",
      items: [
        { icon: Lock, label: "Change PIN", href: "/consumer/security/pin" },
        { icon: Lock, label: "Two-Factor Auth", href: "/consumer/security/2fa" },
      ]
    },
    {
      title: "Legal",
      items: [
        { icon: FileText, label: "Terms of Service", href: "/consumer/terms" },
        { icon: FileText, label: "Privacy Policy", href: "/consumer/privacy" },
        { icon: FileText, label: "POPIA Consent", href: "/consumer/popia" },
      ]
    },
    {
      title: "Support",
      items: [
        { icon: HelpCircle, label: "Help Centre", href: "/consumer/help" },
        { icon: HelpCircle, label: "Contact Us", href: "/consumer/contact" },
      ]
    },
  ];

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Settings" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Theme Selection */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Appearance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Theme</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setDarkMode("light")}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                    darkMode === "light" ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
                  }`}
                >
                  <Sun className={`w-6 h-6 ${darkMode === "light" ? "text-[#34ae7c]" : "text-muted-foreground"}`} />
                  <span className="text-xs font-medium">Light</span>
                </button>
                <button
                  onClick={() => setDarkMode("dark")}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                    darkMode === "dark" ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
                  }`}
                >
                  <Moon className={`w-6 h-6 ${darkMode === "dark" ? "text-[#34ae7c]" : "text-muted-foreground"}`} />
                  <span className="text-xs font-medium">Dark</span>
                </button>
                <button
                  onClick={() => setDarkMode("system")}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                    darkMode === "system" ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
                  }`}
                >
                  <Monitor className={`w-6 h-6 ${darkMode === "system" ? "text-[#34ae7c]" : "text-muted-foreground"}`} />
                  <span className="text-xs font-medium">System</span>
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Push Notifications</p>
                  <p className="text-xs text-muted-foreground">Receive alerts and updates</p>
                </div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Biometric Login</p>
                  <p className="text-xs text-muted-foreground">Use Face ID or fingerprint</p>
                </div>
              </div>
              <Switch checked={biometric} onCheckedChange={setBiometric} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Language</p>
                  <p className="text-xs text-muted-foreground">App display language</p>
                </div>
              </div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="zu">isiZulu</SelectItem>
                  <SelectItem value="af">Afrikaans</SelectItem>
                  <SelectItem value="xh">isiXhosa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Settings Sections */}
        {settingsSections.map((section, idx) => (
          <Card key={idx} className="mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-muted-foreground">
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {section.items.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={i}
                      href={item.href}
                      className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
                    >
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <p className="flex-1 font-medium">{item.label}</p>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => toast({ title: "Logged out successfully" })}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>

        {/* Version */}
        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>Groway Consumer Wallet</p>
          <p>Version 1.0.0 (Build 2026.02.15)</p>
        </div>
      </main>
    </PageLayout>
  );
}
