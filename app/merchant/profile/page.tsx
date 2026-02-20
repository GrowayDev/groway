"use client";

import { useState } from "react";
import { Camera, Mail, Phone, MapPin, Shield, Edit, ChevronRight, Building, CreditCard, Calendar, FileText, BarChart3 } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { sampleMerchant, merchantDashboard } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/mock-data";

export default function MerchantProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Business Profile" showMore />

      <div className="py-4 px-4 space-y-4">
        {/* Business Header */}
        <div className="bg-secondary rounded-2xl p-6 text-center">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full gradient-card flex items-center justify-center">
              <Building className="w-12 h-12 text-white" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>

          <h2 className="text-xl font-bold">{sampleMerchant.businessName}</h2>
          <p className="text-sm text-muted-foreground mb-2">{sampleMerchant.tradingName}</p>
          <p className="text-sm text-muted-foreground">{sampleMerchant.category}</p>

          <div className="flex justify-center gap-2 mt-4">
            {sampleMerchant.verified && (
              <span className="px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Verified Business
              </span>
            )}
            {sampleMerchant.pciDssLevel && (
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                PCI DSS L{sampleMerchant.pciDssLevel}
              </span>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-primary">{formatCurrency(merchantDashboard.month.revenue)}</p>
            <p className="text-xs text-muted-foreground">Monthly Revenue</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-xl font-bold">{merchantDashboard.month.transactions.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Transactions</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-success">+{merchantDashboard.month.growth}%</p>
            <p className="text-xs text-muted-foreground">Growth</p>
          </div>
        </div>

        {/* Business Information */}
        <div className="bg-secondary rounded-2xl overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-border">
            <h3 className="font-semibold">Business Information</h3>
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)}>
              <Edit className="w-4 h-4" />
            </Button>
          </div>

          <div className="divide-y divide-border">
            <div className="p-4 flex items-center gap-4">
              <Building className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Registration Number</p>
                <p className="font-medium font-mono">{sampleMerchant.registrationNumber}</p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-4">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">VAT Number</p>
                <p className="font-medium font-mono">{sampleMerchant.vatNumber}</p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-4">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Business Email</p>
                <p className="font-medium">{sampleMerchant.email}</p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-4">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Business Phone</p>
                <p className="font-medium">{sampleMerchant.phone}</p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-4">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Business Address</p>
                <p className="font-medium">{sampleMerchant.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Licenses & Compliance */}
        <div className="bg-secondary rounded-xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Licenses & Compliance
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-tertiary rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>FSP License</span>
              </div>
              <span className="font-mono text-sm">{sampleMerchant.fspLicense}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-tertiary rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>NCR Registration</span>
              </div>
              <span className="font-mono text-sm">{sampleMerchant.ncrRegistration}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-tertiary rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>PCI DSS Level</span>
              </div>
              <span className="font-mono text-sm">{sampleMerchant.pciDssLevel}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-tertiary rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>EMVco Certified</span>
              </div>
              <span className="text-success text-sm">Yes</span>
            </div>
          </div>
        </div>

        {/* Security Compliance */}
        <div className="bg-secondary rounded-xl p-4">
          <h3 className="font-semibold mb-3">Security Compliance</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-tertiary rounded-lg p-3 text-center">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-2">
                <Shield className="w-5 h-5 text-success" />
              </div>
              <p className="text-sm font-medium">256-bit SSL</p>
              <p className="text-xs text-muted-foreground">Encryption</p>
            </div>
            <div className="bg-tertiary rounded-lg p-3 text-center">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-2">
                <CreditCard className="w-5 h-5 text-success" />
              </div>
              <p className="text-sm font-medium">3D Secure 2.0</p>
              <p className="text-xs text-muted-foreground">Card Payments</p>
            </div>
            <div className="bg-tertiary rounded-lg p-3 text-center">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-2">
                <BarChart3 className="w-5 h-5 text-success" />
              </div>
              <p className="text-sm font-medium">Fraud Detection</p>
              <p className="text-xs text-muted-foreground">AI-Powered</p>
            </div>
            <div className="bg-tertiary rounded-lg p-3 text-center">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-2">
                <Shield className="w-5 h-5 text-success" />
              </div>
              <p className="text-sm font-medium">POPIA</p>
              <p className="text-xs text-muted-foreground">Compliant</p>
            </div>
          </div>
        </div>

        {/* Regulatory */}
        <div className="bg-tertiary rounded-xl p-4 text-xs text-muted-foreground text-center space-y-1">
          <p><strong>{sampleMerchant.businessName}</strong></p>
          <p>Reg: {sampleMerchant.registrationNumber} | VAT: {sampleMerchant.vatNumber}</p>
          <p>FSP: {sampleMerchant.fspLicense} | NCR: {sampleMerchant.ncrRegistration}</p>
          <p className="pt-2 border-t border-border">POPIA Compliant | PASA Member | SARB Registered</p>
        </div>
      </div>
    </PageLayout>
  );
}
