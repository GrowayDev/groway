"use client";

import { useMemo } from "react";
import {
  TrendingUp, TrendingDown, DollarSign, CreditCard, Users, Package, ChevronRight,
  Shield, Lock, Eye, ShoppingCart, UtensilsCrossed, Scale, Scissors, Building,
  Calendar, Clock, ChefHat, Table2, Star
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { merchantDashboard, formatCurrency } from "@/lib/mock-data";
import { AIAssistant } from "@/components/ai-assistant/ai-chat";
import { WhatsAppAssistant } from "@/components/whatsapp/whatsapp-chat";
import { useVerticalConfig, BusinessType, getBusinessTypeColor } from "@/contexts/VerticalContext";
import { cn } from "@/lib/utils";

export default function MerchantDashboard() {
  const { config, hasFeature } = useVerticalConfig();
  const businessType = config?.businessType || "retail";
  const { today, week, month, chartData } = merchantDashboard;

  // Get business type specific configuration
  const businessConfig = useMemo(() => {
    switch (businessType) {
      case "restaurant":
        return {
          icon: UtensilsCrossed,
          color: "text-orange-500",
          bgColor: "bg-orange-500/20",
          label: "Restaurant",
          gradientFrom: "from-orange-500",
          gradientTo: "to-red-500",
          quickActions: [
            { icon: ShoppingCart, label: "New Order", href: "/merchant/pos", color: "bg-orange-500/20" },
            { icon: Table2, label: "Tables", href: "/merchant/tables", color: "bg-blue-500/20", feature: "table_management" },
            { icon: ChefHat, label: "Kitchen", href: "/merchant/kitchen", color: "bg-green-500/20", feature: "kitchen_orders" },
            { icon: Users, label: "Customers", href: "/merchant/customers", color: "bg-purple-500/20" },
          ],
          metrics: [
            { label: "Orders", value: today.transactions, icon: ShoppingCart },
            { label: "Avg Order", value: formatCurrency(today.averageTicket), icon: DollarSign },
            { label: "Tables", value: 12, icon: Table2 },
          ]
        };
      case "grocery":
        return {
          icon: Scale,
          color: "text-green-500",
          bgColor: "bg-green-500/20",
          label: "Grocery",
          gradientFrom: "from-green-500",
          gradientTo: "to-emerald-500",
          quickActions: [
            { icon: ShoppingCart, label: "New Sale", href: "/merchant/pos", color: "bg-green-500/20" },
            { icon: Package, label: "Inventory", href: "/merchant/inventory", color: "bg-blue-500/20" },
            { icon: Scale, label: "Weigh", href: "/merchant/pos", color: "bg-yellow-500/20" },
            { icon: Users, label: "Customers", href: "/merchant/customers", color: "bg-purple-500/20" },
          ],
          metrics: [
            { label: "Transactions", value: today.transactions, icon: CreditCard },
            { label: "Avg Basket", value: formatCurrency(today.averageTicket), icon: ShoppingCart },
            { label: "Items Sold", value: 847, icon: Package },
          ]
        };
      case "services":
        return {
          icon: Scissors,
          color: "text-purple-500",
          bgColor: "bg-purple-500/20",
          label: "Services",
          gradientFrom: "from-purple-500",
          gradientTo: "to-pink-500",
          quickActions: [
            { icon: Calendar, label: "Bookings", href: "/merchant/appointments", color: "bg-purple-500/20", feature: "appointment_booking" },
            { icon: ShoppingCart, label: "New Sale", href: "/merchant/pos", color: "bg-green-500/20" },
            { icon: Users, label: "Clients", href: "/merchant/customers", color: "bg-blue-500/20" },
            { icon: Clock, label: "Schedule", href: "/merchant/staff", color: "bg-orange-500/20" },
          ],
          metrics: [
            { label: "Appointments", value: 24, icon: Calendar },
            { label: "Avg Service", value: formatCurrency(450), icon: DollarSign },
            { label: "Clients", value: 156, icon: Users },
          ]
        };
      case "retail":
      default:
        return {
          icon: Package,
          color: "text-blue-500",
          bgColor: "bg-blue-500/20",
          label: "Retail",
          gradientFrom: "from-blue-500",
          gradientTo: "to-indigo-500",
          quickActions: [
            { icon: DollarSign, label: "New Sale", href: "/merchant/pos", color: "bg-blue-500/20" },
            { icon: Package, label: "Inventory", href: "/merchant/inventory", color: "bg-green-500/20" },
            { icon: Users, label: "Customers", href: "/merchant/customers", color: "bg-purple-500/20" },
            { icon: CreditCard, label: "Payments", href: "/merchant/payments", color: "bg-orange-500/20" },
          ],
          metrics: [
            { label: "Transactions", value: today.transactions, icon: CreditCard },
            { label: "Avg Ticket", value: formatCurrency(today.averageTicket), icon: DollarSign },
            { label: "Items Sold", value: 634, icon: Package },
          ]
        };
    }
  }, [businessType, today]);

  const BusinessIcon = businessConfig.icon;

  // Filter quick actions based on feature flags
  const visibleQuickActions = businessConfig.quickActions.filter((action) => {
    if (action.feature && !hasFeature(action.feature)) {
      return false;
    }
    return true;
  });

  return (
    <PageLayout mode="merchant">
      <Header showLogo showNotification showSwitch />

      <div className="py-4 px-4 space-y-6">
        {/* Business Type Badge */}
        <div className="flex items-center gap-2">
          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", businessConfig.bgColor)}>
            <BusinessIcon className={cn("w-4 h-4", businessConfig.color)} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{businessConfig.label}</p>
            <p className="font-semibold text-sm">{config?.businessName || "My Business"}</p>
          </div>
        </div>

        {/* Revenue Card - Industry themed */}
        <div className={cn(
          "relative overflow-hidden rounded-2xl p-6 shadow-xl",
          `bg-gradient-to-br ${businessConfig.gradientFrom} ${businessConfig.gradientTo}`
        )}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/20 -translate-y-1/2 translate-x-1/2" />
          </div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/80 text-sm">Today's Revenue</span>
              <div className="flex items-center gap-1 text-white/80 text-sm">
                <TrendingUp className="w-4 h-4" />
                +{week.growth}%
              </div>
            </div>
            <p className="text-4xl font-bold text-white mb-4">
              {formatCurrency(today.revenue)}
            </p>
            <div className="grid grid-cols-3 gap-4">
              {businessConfig.metrics.map((metric, index) => {
                const MetricIcon = metric.icon;
                return (
                  <div key={index} className="bg-white/10 rounded-lg p-2">
                    <div className="flex items-center gap-1 mb-1">
                      <MetricIcon className="w-3 h-3 text-white/60" />
                      <p className="text-white/60 text-[10px]">{metric.label}</p>
                    </div>
                    <p className="text-white font-bold text-sm">{metric.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions - Industry specific */}
        <div className="grid grid-cols-4 gap-3">
          {visibleQuickActions.map((action, index) => {
            const ActionIcon = action.icon;
            return (
              <Link key={index} href={action.href}>
                <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary hover:bg-tertiary transition-colors touch-target active:scale-95">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", action.color)}>
                    <ActionIcon className={cn("w-6 h-6", businessConfig.color)} />
                  </div>
                  <span className="text-xs text-center text-muted-foreground">{action.label}</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Security Compliance Badges */}
        <div className="bg-secondary rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-3 mb-3">
            <Shield className={cn("w-6 h-6", businessConfig.color)} />
            <h3 className="font-semibold">Security & Compliance</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 p-3 bg-tertiary rounded-lg">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div>
                <p className="text-sm font-medium">PCI DSS Level 1</p>
                <p className="text-xs text-muted-foreground">Compliant</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-tertiary rounded-lg">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div>
                <p className="text-sm font-medium">EMVCo Certified</p>
                <p className="text-xs text-muted-foreground">QR Payments</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-tertiary rounded-lg">
              <Lock className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">256-bit Encryption</p>
                <p className="text-xs text-muted-foreground">All Transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-tertiary rounded-lg">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">3D Secure 2.0</p>
                <p className="text-xs text-muted-foreground">Card Payments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="bg-secondary rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Weekly Revenue</h3>
            <span className="text-sm text-muted-foreground">Last 7 days</span>
          </div>
          <div className="flex items-end justify-between h-32 gap-2">
            {chartData.map((day, index) => {
              const maxValue = Math.max(...chartData.map((d) => d.revenue));
              const height = (day.revenue / maxValue) * 100;
              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className={cn("w-full rounded-t-lg", `bg-gradient-to-t ${businessConfig.gradientFrom} ${businessConfig.gradientTo}`)}
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-muted-foreground mt-2">{day.day}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-muted-foreground">Weekly Total</span>
            <span className="font-bold">{formatCurrency(week.revenue)}</span>
          </div>
        </div>

        {/* Industry-specific insights */}
        <div className={cn("rounded-xl p-4", businessConfig.bgColor)}>
          <div className="flex items-center gap-3 mb-3">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", businessConfig.bgColor)}>
              <Star className={cn("w-5 h-5", businessConfig.color)} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{businessConfig.label} Insights</h3>
              <p className="text-xs text-muted-foreground">Business recommendations</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
          {businessType === "restaurant" && (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• 4 tables available for lunch rush</li>
              <li>• Kitchen orders running 3 min behind</li>
              <li>• T-Bone Steak is today's top seller</li>
            </ul>
          )}
          {businessType === "grocery" && (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• 5 products below minimum stock</li>
              <li>• Fresh produce selling fast today</li>
              <li>• Consider restocking dairy section</li>
            </ul>
          )}
          {businessType === "services" && (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• 3 appointments pending confirmation</li>
              <li>• Jane has 2 slots open at 2pm</li>
              <li>• Deep Tissue Massage trending</li>
            </ul>
          )}
          {businessType === "retail" && (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Revenue is 15% above target this week</li>
              <li>• 5 products running low on stock</li>
              <li>• Consider increasing prices on 12 items</li>
            </ul>
          )}
        </div>

        {/* Month Summary */}
        <div className="bg-secondary rounded-2xl p-4">
          <h3 className="font-semibold mb-4">Monthly Performance</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Revenue</span>
              <span className="font-bold">{formatCurrency(month.revenue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transactions</span>
              <span>{month.transactions.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Growth</span>
              <span className={cn("font-semibold", month.growth > 0 ? "text-success" : "text-error")}>
                {month.growth > 0 ? "+" : ""}{month.growth}%
              </span>
            </div>
          </div>
        </div>

        {/* Regulatory Footer */}
        <div className="bg-tertiary rounded-xl p-4 text-center">
          <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>FSP 50123</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>NCRCP1234</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>VAT Registered</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant */}
      <AIAssistant mode="merchant" />
      
      {/* WhatsApp Business Support */}
      <WhatsAppAssistant mode="merchant" />
    </PageLayout>
  );
}
