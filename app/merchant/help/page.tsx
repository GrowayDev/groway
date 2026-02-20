"use client";

import { useState } from "react";
import {
  HelpCircle, MessageCircle, Phone, Mail, ChevronRight,
  FileText, Video, Search
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const faqs = [
  {
    id: "faq_1",
    question: "How do I accept a payment?",
    answer: "Tap 'Accept Payment' on the dashboard, enter items manually, or use the POS Terminal to select products from inventory. Choose a payment method (Cash, Card, QR, or Wallet) and complete the transaction.",
  },
  {
    id: "faq_2",
    question: "How do I create a QR code?",
    answer: "Go to QR Code Management and tap 'Create New QR Code'. Choose between static (any amount) or dynamic (fixed amount). Name your QR code and save it.",
  },
  {
    id: "faq_3",
    question: "How do I add a new product?",
    answer: "Navigate to Inventory and tap 'Add New Product'. Enter the product name, price, stock quantity, and category. Save to add the product to your inventory.",
  },
  {
    id: "faq_4",
    question: "How do I generate a sales report?",
    answer: "Go to Reports and select the period (Today, Week, Month, Year). Choose the report type (Sales, Inventory, Customer, Financial) and export as PDF or Excel.",
  },
  {
    id: "faq_5",
    question: "How do I add a new customer?",
    answer: "Go to Customers and tap 'Add New Customer'. Enter their name and WhatsApp number. The customer will be added to your CRM for loyalty tracking.",
  },
];

const helpCategories = [
  { id: "getting_started", label: "Getting Started", icon: Video, count: 8 },
  { id: "payments", label: "Payments & Transfers", icon: FileText, count: 12 },
  { id: "inventory", label: "Inventory Management", icon: FileText, count: 6 },
  { id: "customers", label: "Customer Management", icon: FileText, count: 5 },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Help Centre" />

      <div className="py-4 px-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-secondary border-0"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-xl active:scale-95 transition-transform">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium">Live Chat</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-xl active:scale-95 transition-transform">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium">Call Us</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-xl active:scale-95 transition-transform">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium">Email</span>
          </button>
        </div>

        {/* Help Categories */}
        <div className="space-y-2">
          <h3 className="font-semibold">Browse Topics</h3>
          <div className="bg-secondary rounded-xl divide-y divide-border">
            {helpCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  className="w-full flex items-center gap-4 p-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium">{category.label}</p>
                    <p className="text-xs text-muted-foreground">{category.count} articles</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-2">
          <h3 className="font-semibold">Frequently Asked Questions</h3>
          <div className="space-y-2">
            {filteredFaqs.map((faq) => (
              <button
                key={faq.id}
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                className="w-full bg-secondary rounded-xl overflow-hidden"
              >
                <div className="flex items-center justify-between p-4">
                  <p className="font-medium text-sm text-left">{faq.question}</p>
                  <ChevronRight
                    className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform",
                      expandedFaq === faq.id && "rotate-90"
                    )}
                  />
                </div>
                {expandedFaq === faq.id && (
                  <div className="px-4 pb-4 pt-0 border-t border-border">
                    <p className="text-sm text-muted-foreground text-left">{faq.answer}</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-tertiary rounded-xl p-4">
          <h3 className="font-semibold mb-2">Contact Support</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span>0861 GROWAY (476929)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>support@groway.co.za</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-muted-foreground" />
              <span>WhatsApp: +27 82 123 4567</span>
            </div>
          </div>
        </div>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground">
          Groway Merchant OS v1.0.0
        </p>
      </div>
    </PageLayout>
  );
}
