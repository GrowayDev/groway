"use client";

import { useState } from "react";
import { ArrowRight, Wallet, Store, Shield, Lock, Smartphone, FileText, Settings, Download } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { PWAInstallPrompt, IOSInstallInstructions } from "@/components/pwa-install-prompt";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await fetch('/groway-complete.zip');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'groway-complete.zip';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      // Fallback: open in new tab
      window.open('/groway-complete.zip', '_blank');
    }
    setDownloading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* PWA Install Prompts */}
      <PWAInstallPrompt />
      <IOSInstallInstructions />

      {/* Download Banner */}
      <div className="bg-gradient-to-r from-primary to-emerald-600 p-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Download className="w-5 h-5 text-white" />
            <span className="text-white font-semibold text-lg">Ready for Netlify Deployment</span>
          </div>
          <p className="text-white/80 text-sm mb-3">
            Complete project with Consumer, Merchant & Admin Console (74+ pages)
          </p>
          <Button 
            onClick={handleDownload}
            disabled={downloading}
            className="bg-white text-primary hover:bg-white/90 px-6 py-2.5 rounded-full font-semibold"
          >
            {downloading ? (
              <>Downloading...</>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Download groway-complete.zip (627 KB)
              </>
            )}
          </Button>
        </div>
      </div>
      
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Logo */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Logo size="xl" />
        </div>

        {/* Tagline */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Your Complete Fintech Platform
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-md">
            South Africa's premier financial superapp for payments, credit, and business solutions
          </p>
        </div>

        {/* Mode Selector Cards */}
        <div className="w-full max-w-md space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          {/* Consumer Card */}
          <Link href="/consumer" className="block">
            <div className="relative overflow-hidden rounded-2xl gradient-card p-6 shadow-lg group hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/20 -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/2" />
              </div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Wallet className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Consumer Wallet</h2>
                    <p className="text-white/80 text-sm">Pay, send, save & borrow</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </Link>

          {/* Merchant Card */}
          <Link href="/merchant" className="block">
            <div className="relative overflow-hidden rounded-2xl bg-secondary border border-border p-6 shadow-lg group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-primary/30">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-primary -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-growth-green translate-y-1/2 -translate-x-1/2" />
              </div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Store className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Merchant OS</h2>
                    <p className="text-muted-foreground text-sm">Sell, manage & grow</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </Link>

          {/* Admin Console Card */}
          <Link href="/admin" className="block">
            <div className="relative overflow-hidden rounded-2xl bg-secondary border border-border p-6 shadow-lg group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/30">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-purple-500 -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-purple-400 translate-y-1/2 -translate-x-1/2" />
              </div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center">
                    <Settings className="w-7 h-7 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Admin Console</h2>
                    <p className="text-muted-foreground text-sm">Platform management</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </Link>
        </div>

        {/* Security Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-xs">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">PCI DSS Level 1</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-xs">
            <Lock className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">256-bit Encryption</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-xs">
            <Smartphone className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">POPIA Compliant</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 text-center">
        <Link href="/docs">
          <Button variant="outline" size="sm" className="mb-4">
            <FileText className="w-4 h-4 mr-2" />
            View Documentation
          </Button>
        </Link>
        <p className="text-xs text-muted-foreground">
          © 2024 Groway (Pty) Ltd. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Registered FSP 50123 | NCRCP1234
        </p>
      </div>
    </div>
  );
}
