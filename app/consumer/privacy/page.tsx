"use client";

import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <PageLayout mode="consumer">
      <Header showBack title="Privacy Policy" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        <Card className="mb-4">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Last updated: February 15, 2026</p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">1. Introduction</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>
              Groway (Pty) Ltd ("Groway," "we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application, website, and financial services.
            </p>
            <p>
              We comply with the Protection of Personal Information Act (POPIA) and other applicable South African data protection laws.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">2. Information We Collect</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p><strong>Personal Information:</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Full name and date of birth</li>
              <li>South African ID number</li>
              <li>Contact information (phone, email, address)</li>
              <li>Bank account details</li>
              <li>Biometric data (fingerprint, face ID)</li>
            </ul>
            
            <p className="mt-3"><strong>Financial Information:</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Transaction history</li>
              <li>Account balances</li>
              <li>Credit score and history</li>
              <li>Payment patterns</li>
            </ul>
            
            <p className="mt-3"><strong>Device Information:</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Device type and operating system</li>
              <li>IP address</li>
              <li>Location data (with consent)</li>
              <li>App usage analytics</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">3. How We Use Your Information</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>We use your information to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide and maintain our services</li>
              <li>Process transactions and payments</li>
              <li>Verify your identity (KYC/KYB)</li>
              <li>Prevent fraud and money laundering</li>
              <li>Comply with legal obligations</li>
              <li>Improve our services</li>
              <li>Communicate with you</li>
              <li>Personalize your experience</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">4. Information Sharing</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>We may share your information with:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Banking partners for payment processing</li>
              <li>Credit bureaus for credit assessments</li>
              <li>Regulatory authorities as required by law</li>
              <li>Service providers under contract</li>
              <li>Lenders and insurers (with your consent)</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal information to third parties.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">5. Data Security</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>
              We implement robust security measures including:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>256-bit SSL encryption</li>
              <li>Two-factor authentication</li>
              <li>Biometric verification</li>
              <li>Regular security audits</li>
              <li>Fraud detection systems</li>
              <li>Secure data centers</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">6. Your Rights (POPIA)</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>Under POPIA, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Object to processing</li>
              <li>Lodge a complaint with the Information Regulator</li>
            </ul>
            <p className="mt-3">
              To exercise these rights, contact us at privacy@groway.co.za
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">7. Data Retention</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>
              We retain your information for as long as necessary to:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide our services</li>
              <li>Comply with legal obligations (FICA, NCA requirements)</li>
              <li>Resolve disputes</li>
              <li>Enforce our agreements</li>
            </ul>
            <p className="mt-3">
              Financial records are typically retained for 5-7 years as required by law.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">8. Cookies and Tracking</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>
              We use cookies and similar technologies to improve your experience, analyze usage, and provide personalized content. You can manage cookie preferences through your device settings.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">9. Children's Privacy</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>
              Our services are not intended for children under 18. We do not knowingly collect information from children. Youth accounts (for ages 13-17) require parental consent.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">10. Changes to This Policy</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of significant changes via the app or email. Continued use of our services constitutes acceptance of the updated policy.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-base">11. Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>For privacy-related inquiries:</p>
            <p>
              <strong>Information Officer:</strong><br />
              Groway (Pty) Ltd<br />
              Email: privacy@groway.co.za<br />
              Phone: 0800 GROWAY (476929)<br />
              Address: Johannesburg, South Africa
            </p>
            <p className="mt-3">
              To lodge a complaint with the Information Regulator:<br />
              Website: www.justice.gov.za/inforeg<br />
              Email: inforeg@justice.gov.za
            </p>
          </CardContent>
        </Card>
      </main>
    </PageLayout>
  );
}
