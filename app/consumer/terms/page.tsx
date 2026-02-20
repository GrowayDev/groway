"use client";

import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <PageLayout mode="consumer">
      <Header showBack title="Terms of Service" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        <Card className="mb-4">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Last updated: February 15, 2026</p>
          </CardContent>
        </Card>

        <div className="prose prose-sm max-w-none">
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">1. Introduction</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                Welcome to Groway. These Terms of Service ("Terms") govern your access to and use of the Groway mobile application, website, and related services (collectively, the "Services") provided by Groway (Pty) Ltd ("Groway," "we," "us," or "our").
              </p>
              <p>
                By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, do not use our Services.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">2. Eligibility</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>To use our Services, you must:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Be at least 18 years old</li>
                <li>Be a resident of South Africa</li>
                <li>Have a valid South African ID or passport</li>
                <li>Have a valid South African bank account</li>
                <li>Not be prohibited from using financial services under South African law</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">3. Account Registration</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                To access certain features of our Services, you must register for an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate.
              </p>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">4. Financial Services</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>Groway provides the following financial services:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Digital wallet services</li>
                <li>Peer-to-peer payments</li>
                <li>Bill payments</li>
                <li>Airtime and data purchases</li>
                <li>Credit facilitation (through third-party lenders)</li>
                <li>Insurance aggregation (through third-party insurers)</li>
              </ul>
              <p className="mt-3">
                Groway is a registered Credit Provider (NCRCPxxxx) and authorized Financial Services Provider (FSP xxxxx).
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">5. Fees and Charges</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                Our fee schedule is available within the app and on our website. By using our Services, you agree to pay all applicable fees.
              </p>
              <p>
                We reserve the right to modify our fees upon 30 days notice to you. Continued use of our Services after such modifications constitutes acceptance of the new fees.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">6. Security</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                You are responsible for maintaining the security of your account, including your PIN, password, and biometric data. You must notify us immediately of any unauthorized access or security breach.
              </p>
              <p>
                We employ industry-standard security measures including encryption, two-factor authentication, and fraud monitoring.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">7. Prohibited Activities</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>You may not use our Services for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Illegal activities</li>
                <li>Money laundering or terrorist financing</li>
                <li>Fraud or misrepresentation</li>
                <li>Violating any applicable laws or regulations</li>
                <li>Infringing on others' rights</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">8. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                To the maximum extent permitted by law, Groway shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our Services.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">9. Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                Any disputes arising from these Terms or your use of our Services shall be resolved through binding arbitration in Johannesburg, South Africa, under the rules of the Arbitration Foundation of South Africa.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">10. Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>For questions about these Terms, contact us at:</p>
              <p>
                Groway (Pty) Ltd<br />
                Email: legal@groway.co.za<br />
                Phone: 0800 GROWAY (476929)
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </PageLayout>
  );
}
