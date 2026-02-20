"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  CreditCard,
  Wallet,
  QrCode,
  Building2,
  Users,
  Globe,
  Smartphone,
  ChevronRight,
  Plus,
  CheckCircle,
  Star,
  Settings
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  { 
    id: "wallet", 
    type: "wallet", 
    name: "Groway Wallet", 
    balance: 3427.50, 
    isDefault: true 
  },
  { 
    id: "card1", 
    type: "card", 
    name: "Visa •••• 4567", 
    bank: "FNB", 
    expiry: "12/27", 
    isDefault: false 
  },
  { 
    id: "card2", 
    type: "card", 
    name: "Mastercard •••• 8901", 
    bank: "Capitec", 
    expiry: "06/26", 
    isDefault: false 
  },
];

const bankAccounts = [
  { id: "bank1", bank: "FNB", account: "•••• 5678", type: "Cheque", verified: true },
  { id: "bank2", bank: "Capitec", account: "•••• 1234", type: "Savings", verified: true },
];

const quickPayContacts = [
  { id: "1", name: "Mom", phone: "0821234567", avatar: "M" },
  { id: "2", name: "Dad", phone: "0839876543", avatar: "D" },
  { id: "3", name: "Sipho", phone: "0845551234", avatar: "S" },
  { id: "4", name: "Jacky", phone: "0812223456", avatar: "J" },
];

export default function PayHubPage() {
  const { toast } = useToast();
  const [showAddCard, setShowAddCard] = useState(false);
  const [showAddBank, setShowAddBank] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="PayHub" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Wallet Balance */}
        <Card className="mb-6 bg-gradient-to-br from-[#34ae7c] to-[#3db571] text-white overflow-hidden">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <p className="text-sm text-white/80 mb-1">Available Balance</p>
              <p className="text-4xl font-bold mb-4">{formatCurrency(3427.50)}</p>
              <div className="flex gap-3">
                <Link href="/consumer/send">
                  <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0">
                    Send Money
                  </Button>
                </Link>
                <Link href="/consumer/qr-pay">
                  <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0">
                    <QrCode className="w-4 h-4 mr-1" />
                    Pay with QR
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Payment Methods</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setShowAddCard(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    {method.type === "wallet" ? (
                      <Wallet className="w-6 h-6 text-[#34ae7c]" />
                    ) : (
                      <CreditCard className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{method.name}</p>
                      {method.isDefault && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#34ae7c]/10 text-[#34ae7c]">Default</span>
                      )}
                    </div>
                    {method.type === "wallet" ? (
                      <p className="text-sm text-muted-foreground">{formatCurrency(method.balance)}</p>
                    ) : (
                      <p className="text-sm text-muted-foreground">{method.bank} • Expires {method.expiry}</p>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bank Accounts */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Linked Bank Accounts</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setShowAddBank(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Link
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {bankAccounts.map((bank) => (
                <div
                  key={bank.id}
                  className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{bank.bank}</p>
                      {bank.verified && <CheckCircle className="w-4 h-4 text-green-600" />}
                    </div>
                    <p className="text-sm text-muted-foreground">{bank.type} {bank.account}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Pay Contacts */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Quick Pay</CardTitle>
              <Link href="/consumer/beneficiaries">
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {quickPayContacts.map((contact) => (
                <Link
                  key={contact.id}
                  href={`/consumer/send?to=${contact.phone}`}
                  className="flex flex-col items-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#34ae7c] flex items-center justify-center text-white font-bold text-lg mb-1">
                    {contact.avatar}
                  </div>
                  <span className="text-xs">{contact.name}</span>
                </Link>
              ))}
              <Link href="/consumer/beneficiaries" className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-1">
                  <Plus className="w-6 h-6 text-muted-foreground" />
                </div>
                <span className="text-xs text-muted-foreground">Add</span>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Payment Services */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Payment Services</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              <Link href="/consumer/bills" className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Pay Bills</p>
                  <p className="text-xs text-muted-foreground">Electricity, DStv, Internet & more</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link href="/consumer/airtime" className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Airtime & Data</p>
                  <p className="text-xs text-muted-foreground">Vodacom, MTN, Cell C, Telkom</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link href="/consumer/remittance" className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">International Transfer</p>
                  <p className="text-xs text-muted-foreground">Send money abroad</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link href="/consumer/vouchers" className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Vouchers & Gift Cards</p>
                  <p className="text-xs text-muted-foreground">Buy & send vouchers</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Payment Settings */}
        <Card>
          <CardContent className="p-0">
            <Link href="/consumer/settings" className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Payment Settings</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
            </Link>
          </CardContent>
        </Card>
      </main>

      {/* Add Card Dialog */}
      <Dialog open={showAddCard} onOpenChange={setShowAddCard}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add Payment Card</DialogTitle>
          </DialogHeader>
          <div className="text-center py-8">
            <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Card scanning coming soon</p>
            <p className="text-xs text-muted-foreground mt-1">Enter card details manually</p>
          </div>
          <Button onClick={() => setShowAddCard(false)} className="w-full">Close</Button>
        </DialogContent>
      </Dialog>

      {/* Add Bank Dialog */}
      <Dialog open={showAddBank} onOpenChange={setShowAddBank}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Link Bank Account</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {["FNB", "Standard Bank", "Absa", "Capitec", "Nedbank", "TymeBank"].map((bank) => (
              <button
                key={bank}
                onClick={() => {
                  toast({ title: "Bank linking started", description: `Connecting to ${bank}...` });
                  setShowAddBank(false);
                }}
                className="w-full p-3 rounded-xl border hover:border-[#34ae7c] transition-colors text-left"
              >
                <span className="font-medium">{bank}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
