"use client";

import { Send, QrCode, Receipt, Smartphone, Gift, MoreHorizontal, TrendingUp, ChevronRight, Wallet, Zap } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { BalanceCard, QuickActions } from "@/components/consumer/balance-card";
import { TransactionFeed } from "@/components/consumer/transaction-list";
import { AIAssistant } from "@/components/ai-assistant/ai-chat";
import { specialOffers, formatCurrency } from "@/lib/mock-data";

const quickActions = [
  { icon: Send, label: "Send", href: "/consumer/send" },
  { icon: QrCode, label: "QR Pay", href: "/consumer/qr-pay" },
  { icon: Receipt, label: "Bills", href: "/consumer/bills" },
  { icon: Smartphone, label: "Airtime", href: "/consumer/airtime" },
  { icon: Gift, label: "Vouchers", href: "/consumer/vouchers" },
  { icon: MoreHorizontal, label: "More", href: "/consumer/more" },
];

export default function ConsumerHome() {
  return (
    <PageLayout mode="consumer">
      <Header showLogo showNotification showSearch />

      <div className="py-4 space-y-6">
        {/* Balance Card */}
        <BalanceCard />

        {/* Quick Actions */}
        <QuickActions actions={quickActions} />

        {/* PayHub & EWA Quick Access */}
        <div className="grid grid-cols-2 gap-3">
          <Link href="/consumer/payhub">
            <div className="bg-gradient-to-br from-[#34ae7c]/10 to-[#3db571]/10 rounded-2xl p-4 border border-[#34ae7c]/20 hover:border-[#34ae7c]/40 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#34ae7c] flex items-center justify-center">
                  <Wallet className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-sm">PayHub</span>
              </div>
              <p className="text-xs text-muted-foreground">Manage cards & bank accounts</p>
            </div>
          </Link>
          <Link href="/consumer/ewa">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 border border-purple-200 hover:border-purple-400 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-sm">Pay+</span>
              </div>
              <p className="text-xs text-muted-foreground">Access R5,700 earned</p>
            </div>
          </Link>
        </div>

        {/* Smart Insights Card */}
        <div className="bg-secondary rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Smart Insights</h3>
              <p className="text-xs text-muted-foreground">AI-powered analysis</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">
            You've spent <span className="text-foreground font-medium">R8,234</span> this month.
            Your grocery spending is 23% higher than usual.
          </p>
        </div>

        {/* Special Offers Carousel */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Special Offers</h2>
            <Link href="/consumer/offers" className="text-sm text-primary font-medium">
              See all
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {specialOffers.map((offer) => (
              <div
                key={offer.id}
                className="flex-shrink-0 w-64 bg-secondary rounded-xl p-4 border border-border"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                    {offer.merchant.charAt(0)}
                  </div>
                  <span className="font-medium text-sm">{offer.merchant}</span>
                </div>
                <h4 className="font-semibold mb-1">{offer.title}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {offer.description}
                </p>
                <div className="mt-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                  {offer.discount}% off
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction Feed */}
        <TransactionFeed />

        {/* Security Badges */}
        <div className="bg-tertiary rounded-xl p-4">
          <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>FSCA Regulated</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>NCR Registered</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>POPIA</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant */}
      <AIAssistant mode="consumer" />
    </PageLayout>
  );
}
