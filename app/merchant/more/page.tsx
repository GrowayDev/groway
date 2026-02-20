"use client";

import Link from "next/link";
import {
  Store, Shield, Bell, HelpCircle, FileText, LogOut,
  ChevronRight, Package, Users, DollarSign, Megaphone, BarChart3,
  Globe, Lock, CreditCard, Smartphone, Building, QrCode, HandCoins,
  Send, Umbrella, Wallet, ShoppingBag, Zap, Nfc, Calendar, Clock,
  ChefHat, LayoutGrid, AlertTriangle, Settings2, Gift, Receipt,
  TrendingUp, Calculator, Banknote, ArrowRightLeft, Sparkles
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { sampleMerchant, merchantDashboard } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/mock-data";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  href: string;
  value?: string;
  badge?: string;
  highlight?: boolean;
  highlightColor?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    title: "💰 Payments & Sales",
    items: [
      { icon: HandCoins, label: "Accept Payment", href: "/merchant/pos", highlight: true, highlightColor: "from-emerald-500 to-teal-500", badge: "KEY" },
      { icon: Zap, label: "Bill Payments", href: "/merchant/services/bills", badge: "NEW" },
      { icon: Gift, label: "Vouchers", href: "/merchant/services/vouchers", badge: "NEW" },
      { icon: QrCode, label: "QR Codes", href: "/merchant/qr-codes" },
    ],
  },
  {
    title: "📊 Business Management",
    items: [
      { icon: Package, label: "Inventory", href: "/merchant/inventory" },
      { icon: Users, label: "Customers (CRM)", href: "/merchant/customers" },
      { icon: Calculator, label: "Accounting", href: "/merchant/accounting", badge: "NEW" },
      { icon: Megaphone, label: "Marketing", href: "/merchant/marketing" },
      { icon: BarChart3, label: "Reports", href: "/merchant/reports" },
    ],
  },
  {
    title: "🍽️ Restaurant Features",
    items: [
      { icon: LayoutGrid, label: "Table Management", href: "/merchant/tables" },
      { icon: ChefHat, label: "Kitchen Orders (KOT)", href: "/merchant/kitchen" },
    ],
  },
  {
    title: "💆 Services & Appointments",
    items: [
      { icon: Calendar, label: "Appointments", href: "/merchant/appointments" },
      { icon: Clock, label: "Services & Packages", href: "/merchant/services" },
    ],
  },
  {
    title: "🌍 Money Transfer",
    items: [
      { icon: ArrowRightLeft, label: "International Transfer", href: "/merchant/services/money-transfer", badge: "NEW", highlight: false },
      { icon: Umbrella, label: "Insurance Marketplace", href: "/merchant/insurance", badge: "NEW" },
    ],
  },
  {
    title: "⚙️ Operations",
    items: [
      { icon: Smartphone, label: "POS Terminal", href: "/merchant/pos" },
      { icon: Nfc, label: "Card Terminal", href: "/merchant/card-terminal" },
      { icon: Building, label: "Staff Management", href: "/merchant/staff" },
    ],
  },
  {
    title: "🚀 Growth & Finance",
    items: [
      { icon: Wallet, label: "Pay+ EWA", href: "/merchant/payplus", badge: "NEW" },
      { icon: ShoppingBag, label: "GroSupply B2B", href: "/merchant/grosupply", badge: "NEW" },
    ],
  },
  {
    title: "Settings",
    items: [
      { icon: Store, label: "Business Profile", href: "/merchant/profile" },
      { icon: Settings2, label: "Business Setup", href: "/merchant/onboarding" },
      { icon: Bell, label: "Notifications", href: "/merchant/notifications" },
      { icon: Lock, label: "Security Settings", href: "/merchant/security" },
      { icon: Globe, label: "Language", href: "#", value: "English" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help Centre", href: "/merchant/help" },
      { icon: FileText, label: "Terms & Conditions", href: "/merchant/terms" },
    ],
  },
];

export default function MerchantMorePage() {
  return (
    <PageLayout mode="merchant">
      <Header title="More" showNotification />

      <div className="py-4 px-4 space-y-6">
        {/* Business Card */}
        <Link href="/merchant/profile">
          <div className="bg-secondary rounded-2xl p-4 flex items-center gap-4 active:scale-[0.98] transition-transform">
            <div className="w-16 h-16 rounded-full gradient-card flex items-center justify-center">
              <Store className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{sampleMerchant.businessName}</h2>
              <p className="text-sm text-muted-foreground">{sampleMerchant.category}</p>
              <div className="flex items-center gap-2 mt-1">
                {sampleMerchant.verified && (
                  <div className="flex items-center gap-1 text-xs text-success">
                    <Shield className="w-3 h-3" />
                    Verified
                  </div>
                )}
                {sampleMerchant.pciDssLevel && (
                  <div className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs">
                    PCI DSS L{sampleMerchant.pciDssLevel}
                  </div>
                )}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Link>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-primary">{formatCurrency(merchantDashboard.today.revenue)}</p>
            <p className="text-xs text-muted-foreground">Today</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-xl font-bold">{merchantDashboard.today.transactions}</p>
            <p className="text-xs text-muted-foreground">Transactions</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-success">+{merchantDashboard.week.growth}%</p>
            <p className="text-xs text-muted-foreground">Growth</p>
          </div>
        </div>

        {/* Quick Actions - Highlighted */}
        <div className="grid grid-cols-2 gap-3">
          <Link href="/merchant/pos" className="col-span-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-4 flex items-center gap-4 shadow-lg shadow-emerald-500/20">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <HandCoins className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-bold text-lg">Accept Payment</p>
                <p className="text-white/80 text-sm">Start a new sale</p>
              </div>
              <ChevronRight className="w-6 h-6 text-white/80" />
            </div>
          </Link>
          <Link href="/merchant/services/money-transfer">
            <div className="bg-secondary rounded-2xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <ArrowRightLeft className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="font-semibold">Send Money</p>
                <p className="text-xs text-muted-foreground">International</p>
              </div>
            </div>
          </Link>
          <Link href="/merchant/services/bills">
            <div className="bg-secondary rounded-2xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Receipt className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="font-semibold">Pay Bills</p>
                <p className="text-xs text-muted-foreground">Utilities & Fines</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Compliance Badges */}
        <div className="bg-secondary rounded-2xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Security & Compliance
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-tertiary rounded-lg p-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div>
                <p className="text-sm font-medium">PCI DSS Level 1</p>
                <p className="text-xs text-muted-foreground">Certified</p>
              </div>
            </div>
            <div className="bg-tertiary rounded-lg p-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div>
                <p className="text-sm font-medium">EMVco Certified</p>
                <p className="text-xs text-muted-foreground">QR Payments</p>
              </div>
            </div>
            <div className="bg-tertiary rounded-lg p-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div>
                <p className="text-sm font-medium">256-bit SSL</p>
                <p className="text-xs text-muted-foreground">Encryption</p>
              </div>
            </div>
            <div className="bg-tertiary rounded-lg p-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div>
                <p className="text-sm font-medium">3D Secure 2.0</p>
                <p className="text-xs text-muted-foreground">Card Payments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section) => (
          <div key={section.title} className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground px-1">{section.title}</h3>
            <div className="bg-secondary rounded-2xl overflow-hidden divide-y divide-border">
              {section.items.map((item) => {
                const Icon = item.icon;

                // Highlighted item style
                if (item.highlight) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 hover:from-emerald-500/20 hover:to-teal-500/20 transition-colors"
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br",
                        item.highlightColor || "from-emerald-500 to-teal-500"
                      )}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="flex-1 font-semibold">{item.label}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] rounded-full font-medium">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </Link>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 p-4 hover:bg-tertiary transition-colors active:bg-tertiary"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-primary text-white text-[10px] rounded-full font-medium">
                        {item.badge}
                      </span>
                    )}
                    {item.value && (
                      <span className="text-muted-foreground">{item.value}</span>
                    )}
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Regulatory Info */}
        <div className="bg-tertiary rounded-xl p-4 text-xs text-muted-foreground space-y-2">
          <p><strong>{sampleMerchant.businessName}</strong></p>
          <p>Reg: {sampleMerchant.registrationNumber}</p>
          <p>VAT: {sampleMerchant.vatNumber}</p>
          <p>FSP License: {sampleMerchant.fspLicense} | NCR: {sampleMerchant.ncrRegistration}</p>
          <p className="pt-2 border-t border-border">POPIA Compliant | PASA Member</p>
        </div>

        {/* App Version */}
        <div className="text-center text-xs text-muted-foreground">
          <p>Groway Merchant OS v1.0.0</p>
          <p className="mt-1">© 2024 Groway (Pty) Ltd. All rights reserved.</p>
        </div>

        {/* Logout Button */}
        <button className="w-full flex items-center justify-center gap-2 p-4 bg-red-500/10 rounded-xl text-red-500 font-medium active:bg-red-500/20 transition-colors">
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </PageLayout>
  );
}
