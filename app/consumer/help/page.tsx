"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  Search,
  MessageCircle,
  Phone,
  Mail,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  FileText,
  CreditCard,
  Lock,
  Users,
  Wallet
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";

const faqCategories = [
  { 
    icon: Wallet, 
    title: "Wallet & Balance", 
    questions: [
      { q: "How do I top up my wallet?", a: "You can top up via bank transfer, card payment, or at any Pick n Pay, Checkers, or Shoprite store." },
      { q: "What are my transaction limits?", a: "Daily limit: R5,000, Monthly limit: R20,000. Increase limits by completing KYC verification." },
      { q: "How long do transfers take?", a: "P2P transfers are instant. PayShap transfers to banks take under 10 seconds." },
    ]
  },
  { 
    icon: CreditCard, 
    title: "Payments & Transfers", 
    questions: [
      { q: "How do I send money?", a: "Tap 'Send' on the home screen, select a contact or enter phone number, enter amount and confirm with PIN." },
      { q: "Can I cancel a transfer?", a: "P2P transfers cannot be cancelled once confirmed. Please double-check before sending." },
      { q: "What is PayShap?", a: "PayShap is an instant payment system that lets you send money to any SA bank account in under 10 seconds." },
    ]
  },
  { 
    icon: Lock, 
    title: "Security", 
    questions: [
      { q: "How do I change my PIN?", a: "Go to Settings > Security > Change PIN. You'll need your current PIN to change it." },
      { q: "What if I forget my PIN?", a: "Tap 'Forgot PIN' on the login screen. You'll need to verify your identity with OTP." },
      { q: "Is my money safe?", a: "Yes! We use bank-grade encryption and your funds are held in a regulated trust account." },
    ]
  },
  { 
    icon: Users, 
    title: "Account & Profile", 
    questions: [
      { q: "How do I verify my account?", a: "Go to Settings > Profile > KYC. Upload your ID and proof of address for verification." },
      { q: "Can I have multiple accounts?", a: "No, each person may only have one Groway account linked to their ID number." },
      { q: "How do I close my account?", a: "Contact support via the app or email support@groway.co.za to request account closure." },
    ]
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Help & Support" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Quick Actions */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            <Button 
              variant="outline" 
              className="flex flex-col h-auto py-3"
              onClick={() => setShowChat(true)}
            >
              <MessageCircle className="w-5 h-5 mb-1 text-[#34ae7c]" />
              <span className="text-xs">Chat</span>
            </Button>
            <Button variant="outline" className="flex flex-col h-auto py-3">
              <Phone className="w-5 h-5 mb-1 text-[#34ae7c]" />
              <span className="text-xs">Call</span>
            </Button>
            <Button variant="outline" className="flex flex-col h-auto py-3">
              <Mail className="w-5 h-5 mb-1 text-[#34ae7c]" />
              <span className="text-xs">Email</span>
            </Button>
          </CardContent>
        </Card>

        {/* FAQ Categories */}
        <h2 className="font-semibold mb-3">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqCategories.map((category, idx) => {
            const Icon = category.icon;
            const isExpanded = expandedCategory === category.title;
            
            return (
              <Card key={idx}>
                <button
                  onClick={() => setExpandedCategory(isExpanded ? null : category.title)}
                  className="w-full"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-[#34ae7c]" />
                        <span className="font-medium">{category.title}</span>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </CardContent>
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="space-y-2">
                      {category.questions.map((item, i) => {
                        const isQExpanded = expandedQuestion === `${category.title}-${i}`;
                        return (
                          <div key={i} className="bg-secondary rounded-lg">
                            <button
                              onClick={() => setExpandedQuestion(isQExpanded ? null : `${category.title}-${i}`)}
                              className="w-full p-3 text-left"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{item.q}</span>
                                <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${isQExpanded ? 'rotate-90' : ''}`} />
                              </div>
                            </button>
                            {isQExpanded && (
                              <p className="px-3 pb-3 text-sm text-muted-foreground">
                                {item.a}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Legal Links */}
        <Card className="mt-6">
          <CardContent className="p-0">
            <Link href="/consumer/terms" className="flex items-center gap-3 p-4 hover:bg-secondary/50">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <span className="flex-1 font-medium text-sm">Terms of Service</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link href="/consumer/privacy" className="flex items-center gap-3 p-4 hover:bg-secondary/50 border-t">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <span className="flex-1 font-medium text-sm">Privacy Policy</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>
      </main>

      {/* Live Chat Dialog */}
      <Dialog open={showChat} onOpenChange={setShowChat}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Live Chat</DialogTitle>
          </DialogHeader>
          <div className="h-64 bg-secondary rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Chat coming soon</p>
              <p className="text-xs text-muted-foreground">Email support@groway.co.za</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
