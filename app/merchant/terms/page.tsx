"use client";

import { ChevronDown } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { cn } from "@/lib/utils";
import { useState } from "react";

const sections = [
  {
    id: "intro",
    title: "1. Introduction",
    content: `Welcome to Groway Merchant OS. These Terms and Conditions govern your use of our merchant services platform. By registering and using Groway, you agree to be bound by these terms. Groway (Pty) Ltd is a licensed Financial Services Provider (FSP 50123) and operates in compliance with South African financial regulations including the Financial Sector Regulation Act, POPIA, and FICA requirements.`
  },
  {
    id: "services",
    title: "2. Services",
    content: `Groway provides payment processing, point-of-sale systems, customer management, and related financial services to merchants. Our services include POS transactions, QR payments, invoice management, inventory tracking, and customer relationship management. All payment processing is PCI DSS Level 1 compliant and EMVco certified for QR payments.`
  },
  {
    id: "fees",
    title: "3. Fees & Pricing",
    content: `Merchant fees are charged as a percentage of transaction value (typically 1.5% - 3% depending on payment method) plus fixed per-transaction fees. Monthly subscription fees may apply for premium features. All fees are transparently displayed before transaction confirmation. VAT is charged where applicable.`
  },
  {
    id: "compliance",
    title: "4. Compliance Requirements",
    content: `Merchants must comply with all applicable laws including POPIA (data protection), CPA (Consumer Protection Act), and FICA (Know Your Customer requirements). You agree to provide accurate business information and maintain necessary licenses for your business operations. Groway reserves the right to request updated compliance documentation.`
  },
  {
    id: "data",
    title: "5. Data Protection",
    content: `Groway processes personal data in accordance with POPIA. We collect only necessary data for service provision. Customer payment data is encrypted and never stored in full. You retain ownership of your business data. We do not sell or share your data with third parties except as required for payment processing or legal compliance.`
  },
  {
    id: "liability",
    title: "6. Liability",
    content: `Groway's liability is limited to direct damages and does not exceed fees paid in the preceding 12 months. We are not liable for indirect, incidental, or consequential damages. Force majeure events relieve both parties from performance obligations. You agree to indemnify Groway against claims arising from your business operations.`
  },
  {
    id: "termination",
    title: "7. Termination",
    content: `Either party may terminate with 30 days written notice. Upon termination, outstanding balances become immediately due. We will provide transaction history and customer data export. Funds held in settlement accounts will be released within 5 business days after all obligations are settled.`
  },
  {
    id: "disputes",
    title: "8. Dispute Resolution",
    content: `Disputes should first be addressed through our support team. Unresolved disputes may be referred to the Banking Ombudsman or alternative dispute resolution. South African law governs these terms, and South African courts have exclusive jurisdiction.`
  },
];

export default function TermsPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>("intro");

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Terms & Conditions" />

      <div className="py-4 px-4 space-y-4">
        {/* Intro */}
        <div className="bg-secondary rounded-xl p-4">
          <p className="text-sm text-muted-foreground">
            Last updated: February 14, 2024
          </p>
          <p className="text-sm mt-2">
            Please read these terms carefully before using Groway Merchant OS.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
              className="w-full bg-secondary rounded-xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-4">
                <p className="font-semibold text-sm">{section.title}</p>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-muted-foreground transition-transform",
                    expandedSection === section.id && "rotate-180"
                  )}
                />
              </div>
              {expandedSection === section.id && (
                <div className="px-4 pb-4 pt-0 border-t border-border">
                  <p className="text-sm text-muted-foreground text-left leading-relaxed">
                    {section.content}
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Regulatory Info */}
        <div className="bg-tertiary rounded-xl p-4 text-xs text-muted-foreground space-y-2">
          <p className="font-semibold text-foreground">Regulatory Information</p>
          <p>Groway (Pty) Ltd</p>
          <p>Registration: 2023/123456/07</p>
          <p>FSP License: 50123</p>
          <p>NCR Registration: NCRCP1234</p>
          <p>VAT: 4123456789</p>
        </div>

        {/* Acceptance */}
        <div className="bg-secondary rounded-xl p-4 text-center">
          <p className="text-sm">
            By using Groway Merchant OS, you acknowledge that you have read, understood, and agree to these Terms & Conditions.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
