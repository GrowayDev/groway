"use client";

import Link from "next/link";
import { 
  ArrowLeft,
  CreditCard,
  Shield,
  PiggyBank,
  Plane,
  Ticket,
  Gift,
  Percent,
  Smartphone,
  Building2,
  Users,
  Settings,
  HelpCircle,
  FileText,
  Bell,
  Globe,
  Wallet,
  ChevronRight,
  Star,
  Lock
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const serviceCategories = [
  {
    title: "Financial Services",
    items: [
      { icon: CreditCard, label: "Credit Marketplace", href: "/consumer/credit", description: "Compare loan offers" },
      { icon: PiggyBank, label: "Savings Goals", href: "/consumer/savings", description: "Save for your goals" },
      { icon: Shield, label: "Insurance", href: "/consumer/insurance", description: "Compare & buy cover" },
      { icon: Wallet, label: "Pay+ EWA", href: "/consumer/ewa", description: "Access your pay early" },
    ]
  },
  {
    title: "Payments & Transfers",
    items: [
      { icon: Wallet, label: "PayHub", href: "/consumer/payhub", description: "Manage payment methods" },
      { icon: Building2, label: "Bank Accounts", href: "/consumer/payhub", description: "Link your banks" },
      { icon: Globe, label: "International Transfer", href: "/consumer/remittance", description: "Send money abroad" },
      { icon: Users, label: "Beneficiaries", href: "/consumer/beneficiaries", description: "Manage recipients" },
    ]
  },
  {
    title: "Shopping & Lifestyle",
    items: [
      { icon: Gift, label: "Vouchers & Gift Cards", href: "/consumer/vouchers", description: "Buy & send vouchers" },
      { icon: Percent, label: "Special Offers", href: "/consumer/offers", description: "Deals near you" },
      { icon: Star, label: "Rewards", href: "/consumer/rewards", description: "View your points" },
    ]
  },
  {
    title: "Travel & Entertainment",
    items: [
      { icon: Plane, label: "Flights", href: "/consumer/travel?type=flights", description: "Book domestic flights" },
      { icon: Ticket, label: "Bus Tickets", href: "/consumer/travel?type=bus", description: "Intercity travel" },
      { icon: Smartphone, label: "Events & Movies", href: "/consumer/events", description: "Book tickets" },
    ]
  }
];

const settingsItems = [
  { icon: Settings, label: "Settings", href: "/consumer/settings" },
  { icon: Bell, label: "Notifications", href: "/consumer/notifications" },
  { icon: Lock, label: "Security", href: "/consumer/security" },
  { icon: HelpCircle, label: "Help & Support", href: "/consumer/help" },
  { icon: FileText, label: "Terms & Privacy", href: "/consumer/terms" },
];

export default function MorePage() {
  return (
    <PageLayout mode="consumer">
      <Header showBack title="More Services" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Service Categories */}
        {serviceCategories.map((category, idx) => (
          <Card key={idx} className="mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-muted-foreground">
                {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {category.items.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={i}
                      href={item.href}
                      className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#34ae7c]/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#34ae7c]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Settings & Support */}
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground">
              Settings & Support
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {settingsItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <p className="flex-1 font-medium">{item.label}</p>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* App Version */}
        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">Groway Consumer Wallet</p>
          <p className="text-xs text-muted-foreground">Version 1.0.0</p>
        </div>
      </main>
    </PageLayout>
  );
}
