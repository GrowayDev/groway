"use client";

import { useState } from "react";
import { Search, User, UserPlus, Clock, X, Check, ArrowRight } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { contacts, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Step = "select" | "amount" | "confirm" | "success";

export default function SendMoneyPage() {
  const [step, setStep] = useState<Step>("select");
  const [selectedContact, setSelectedContact] = useState<typeof contacts[0] | null>(null);
  const [amount, setAmount] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [note, setNote] = useState("");

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  );

  const recentContacts = contacts.filter((c) => c.recent);

  const handleSelectContact = (contact: typeof contacts[0]) => {
    setSelectedContact(contact);
    setStep("amount");
  };

  const handleAmountSubmit = () => {
    if (parseFloat(amount) > 0) {
      setStep("confirm");
    }
  };

  const handleConfirm = () => {
    setStep("success");
  };

  const handleBack = () => {
    if (step === "amount") {
      setStep("select");
      setSelectedContact(null);
      setAmount("");
    } else if (step === "confirm") {
      setStep("amount");
    } else if (step === "success") {
      setStep("select");
      setSelectedContact(null);
      setAmount("");
      setNote("");
    }
  };

  const numpadKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];

  const handleNumpadPress = (key: string) => {
    if (key === "⌫") {
      setAmount((prev) => prev.slice(0, -1));
    } else if (key === "." && amount.includes(".")) {
      return;
    } else if (amount.length < 10) {
      setAmount((prev) => prev + key);
    }
  };

  if (step === "success") {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title="Success" />
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-20 h-20 rounded-full gradient-card flex items-center justify-center mb-6 pulse-glow">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Money Sent!</h2>
          <p className="text-muted-foreground text-center mb-6">
            {formatCurrency(parseFloat(amount || "0"))} sent to {selectedContact?.name}
          </p>
          
          {/* Receipt Card */}
          <div className="w-full max-w-sm bg-secondary rounded-2xl p-6 space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Recipient</span>
              <span className="font-medium">{selectedContact?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phone</span>
              <span>{selectedContact?.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span>P2P20240115123</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span>{new Date().toLocaleDateString("en-ZA")}</span>
            </div>
            <div className="border-t border-border pt-4">
              <div className="flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold text-primary">
                  {formatCurrency(parseFloat(amount || "0"))}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm mt-6 space-y-3">
            <Button className="w-full gradient-card">
              Share Receipt
            </Button>
            <Button variant="outline" className="w-full" onClick={handleBack}>
              Done
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (step === "confirm") {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title="Confirm" />
        <div className="py-6 px-4 space-y-6">
          {/* Recipient */}
          <div className="flex items-center gap-4 bg-secondary rounded-2xl p-4">
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-7 h-7 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-lg">{selectedContact?.name}</p>
              <p className="text-muted-foreground">{selectedContact?.phone}</p>
            </div>
          </div>

          {/* Amount */}
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-2">You're sending</p>
            <p className="text-4xl font-bold">
              {formatCurrency(parseFloat(amount || "0"))}
            </p>
          </div>

          {/* Note */}
          <div className="bg-secondary rounded-xl p-4">
            <p className="text-sm text-muted-foreground mb-2">Note (optional)</p>
            <Input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note..."
              className="bg-transparent border-0 p-0 h-auto focus-visible:ring-0"
            />
          </div>

          {/* Fee Info */}
          <div className="bg-tertiary rounded-xl p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Transfer fee</span>
              <span className="text-success">Free</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-muted-foreground">Delivery time</span>
              <span>Instant</span>
            </div>
          </div>

          {/* Confirm Button */}
          <Button
            className="w-full gradient-card h-14 text-lg"
            onClick={handleConfirm}
          >
            Confirm & Send
          </Button>

          {/* Security Badge */}
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              🔒 Protected by 256-bit encryption
            </p>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (step === "amount") {
    return (
      <PageLayout mode="consumer">
        <Header showBack onBack={handleBack} title={`Send to ${selectedContact?.name}`} />
        <div className="py-6 px-4 space-y-6">
          {/* Amount Display */}
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">Enter amount</p>
            <div className="flex items-center justify-center gap-1">
              <span className="text-3xl text-muted-foreground">R</span>
              <span className="text-5xl font-bold">
                {amount || "0.00"}
              </span>
            </div>
          </div>

          {/* Numpad */}
          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
            {numpadKeys.map((key) => (
              <button
                key={key}
                onClick={() => handleNumpadPress(key)}
                className="h-16 rounded-2xl bg-secondary text-xl font-semibold flex items-center justify-center active:scale-95 transition-transform touch-target"
              >
                {key}
              </button>
            ))}
          </div>

          {/* Quick Amounts */}
          <div className="flex justify-center gap-2">
            {[100, 200, 500, 1000].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className="px-4 py-2 rounded-full bg-secondary text-sm font-medium hover:bg-tertiary transition-colors"
              >
                R{quickAmount}
              </button>
            ))}
          </div>

          {/* Continue Button */}
          <Button
            className="w-full gradient-card h-14 text-lg"
            disabled={!amount || parseFloat(amount) <= 0}
            onClick={handleAmountSubmit}
          >
            Continue
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Send Money" />
      <div className="py-4 px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search name or phone number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-secondary border-0"
          />
        </div>

        {/* New Recipient */}
        <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-tertiary transition-colors">
          <div className="w-12 h-12 rounded-full gradient-card flex items-center justify-center">
            <UserPlus className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <p className="font-medium">Send to new recipient</p>
            <p className="text-sm text-muted-foreground">Enter phone number or bank account</p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto" />
        </button>

        {/* Recent Contacts */}
        {!searchQuery && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <h3 className="font-medium text-muted-foreground">Recent</h3>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {recentContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => handleSelectContact(contact)}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">
                      {contact.name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-xs text-center truncate w-full">
                    {contact.name.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* All Contacts */}
        <div>
          <h3 className="font-medium text-muted-foreground mb-3">
            {searchQuery ? "Search Results" : "All Contacts"}
          </h3>
          <div className="space-y-2">
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => handleSelectContact(contact)}
                className="w-full flex items-center gap-4 p-3 rounded-xl bg-secondary hover:bg-tertiary transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-semibold text-primary">
                    {contact.name.charAt(0)}
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-medium">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.phone}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
