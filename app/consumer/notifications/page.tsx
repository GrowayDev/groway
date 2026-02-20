"use client";

import Link from "next/link";
import { 
  ArrowLeft,
  Bell,
  Receipt,
  Gift,
  Shield,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const notifications = {
  all: [
    { 
      id: "1", 
      type: "payment", 
      title: "Payment Received", 
      message: "You received R500 from Jacky Machaba", 
      time: "2 min ago",
      read: false 
    },
    { 
      id: "2", 
      type: "offer", 
      title: "Special Offer", 
      message: "20% off at Woolworths - expires today!", 
      time: "1 hour ago",
      read: false 
    },
    { 
      id: "3", 
      type: "security", 
      title: "Login Alert", 
      message: "New login from iPhone 15 Pro in Johannesburg", 
      time: "3 hours ago",
      read: true 
    },
    { 
      id: "4", 
      type: "payment", 
      title: "Transfer Complete", 
      message: "R1,000 sent to Sipho Ndaba via PayShap", 
      time: "Yesterday",
      read: true 
    },
    { 
      id: "5", 
      type: "reward", 
      title: "Points Earned", 
      message: "You earned 250 points from your purchase at Clicks", 
      time: "Yesterday",
      read: true 
    },
  ],
  payments: [
    { 
      id: "1", 
      type: "payment", 
      title: "Payment Received", 
      message: "You received R500 from Jacky Machaba", 
      time: "2 min ago",
      read: false 
    },
    { 
      id: "4", 
      type: "payment", 
      title: "Transfer Complete", 
      message: "R1,000 sent to Sipho Ndaba via PayShap", 
      time: "Yesterday",
      read: true 
    },
  ],
  offers: [
    { 
      id: "2", 
      type: "offer", 
      title: "Special Offer", 
      message: "20% off at Woolworths - expires today!", 
      time: "1 hour ago",
      read: false 
    },
  ],
  security: [
    { 
      id: "3", 
      type: "security", 
      title: "Login Alert", 
      message: "New login from iPhone 15 Pro in Johannesburg", 
      time: "3 hours ago",
      read: true 
    },
  ],
};

export default function NotificationsPage() {
  const getIcon = (type: string) => {
    switch (type) {
      case "payment":
        return <Receipt className="w-5 h-5 text-[#34ae7c]" />;
      case "offer":
        return <Gift className="w-5 h-5 text-orange-500" />;
      case "security":
        return <Shield className="w-5 h-5 text-blue-500" />;
      case "reward":
        return <Gift className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Notifications" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="payments">Pay</TabsTrigger>
            <TabsTrigger value="offers">Offers</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          {Object.entries(notifications).map(([key, items]) => (
            <TabsContent key={key} value={key}>
              <div className="space-y-3">
                {items.map((notification) => (
                  <Card 
                    key={notification.id} 
                    className={notification.read ? "opacity-70" : ""}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium text-sm">{notification.title}</h3>
                            {!notification.read && (
                              <div className="w-2 h-2 rounded-full bg-[#34ae7c]" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {items.length === 0 && (
                  <div className="text-center py-12">
                    <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-muted-foreground">No notifications</p>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </PageLayout>
  );
}
