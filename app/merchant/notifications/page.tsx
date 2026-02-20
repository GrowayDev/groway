"use client";

import { useState } from "react";
import {
  Bell, Check, DollarSign, Package, Users, Megaphone, Info
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const notifications = [
  {
    id: "notif_1",
    type: "payment",
    title: "Payment Received",
    message: `You received ${formatCurrency(2500)} from John Smith`,
    time: "2 min ago",
    read: false,
  },
  {
    id: "notif_2",
    type: "inventory",
    title: "Low Stock Alert",
    message: "5 products are running low on stock",
    time: "1 hour ago",
    read: false,
  },
  {
    id: "notif_3",
    type: "customer",
    title: "New Customer",
    message: "Nomsa Dlamini registered as a new customer",
    time: "3 hours ago",
    read: true,
  },
  {
    id: "notif_4",
    type: "promo",
    title: "Promo Ending Soon",
    message: "Your Summer Sale campaign ends in 3 days",
    time: "Yesterday",
    read: true,
  },
];

const notificationSettings = [
  { id: "payments", label: "Payment Alerts", enabled: true },
  { id: "inventory", label: "Inventory Alerts", enabled: true },
  { id: "customers", label: "Customer Activity", enabled: true },
  { id: "marketing", label: "Marketing Updates", enabled: false },
  { id: "reports", label: "Daily Reports", enabled: true },
];

export default function NotificationsPage() {
  const [settings, setSettings] = useState(notificationSettings);

  const getIcon = (type: string) => {
    switch (type) {
      case "payment": return DollarSign;
      case "inventory": return Package;
      case "customer": return Users;
      case "promo": return Megaphone;
      default: return Info;
    }
  };

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ));
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Notifications" />

      <div className="py-4 px-4 space-y-4">
        {/* Unread Count */}
        <div className="bg-secondary rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold">2 Unread Notifications</p>
              <p className="text-sm text-muted-foreground">You have new alerts</p>
            </div>
          </div>
          <Button variant="outline" size="sm">Mark All Read</Button>
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          <h3 className="font-semibold">Recent</h3>
          {notifications.map((notif) => {
            const Icon = getIcon(notif.type);
            return (
              <div
                key={notif.id}
                className={cn(
                  "bg-secondary rounded-xl p-4 flex gap-3",
                  !notif.read && "border-l-4 border-primary"
                )}
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{notif.title}</p>
                    <span className="text-xs text-muted-foreground">{notif.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notification Settings */}
        <div className="space-y-2">
          <h3 className="font-semibold">Notification Settings</h3>
          <div className="bg-secondary rounded-xl divide-y divide-border">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4"
              >
                <span className="font-medium text-sm">{setting.label}</span>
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
      </div>
    </PageLayout>
  );
}
