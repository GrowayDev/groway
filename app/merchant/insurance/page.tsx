"use client";

import { useState } from "react";
import {
  Shield, ChevronRight, Star, Check, X, ChevronDown,
  Heart, Car, Home, Smartphone, Building, Umbrella,
  FileText, Clock, AlertTriangle, Phone, Download
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const insuranceCategories = [
  { id: "business", name: "Business", icon: Building, color: "text-blue-500", bgColor: "bg-blue-500/20" },
  { id: "liability", name: "Liability", icon: Umbrella, color: "text-purple-500", bgColor: "bg-purple-500/20" },
  { id: "vehicle", name: "Vehicle", icon: Car, color: "text-orange-500", bgColor: "bg-orange-500/20" },
  { id: "property", name: "Property", icon: Home, color: "text-green-500", bgColor: "bg-green-500/20" },
  { id: "device", name: "Devices", icon: Smartphone, color: "text-pink-500", bgColor: "bg-pink-500/20" },
  { id: "life", name: "Key Person", icon: Heart, color: "text-red-500", bgColor: "bg-red-500/20" },
];

const insurers = [
  { id: "santam", name: "Santam", logo: "S", rating: 4.8, claims: "97%", color: "#003399" },
  { id: "oldmutual", name: "Old Mutual", logo: "OM", rating: 4.7, claims: "96%", color: "#00A651" },
  { id: "discovery", name: "Discovery", logo: "D", rating: 4.6, claims: "95%", color: "#000000" },
  { id: "mmi", name: "Momentum", logo: "M", rating: 4.5, claims: "94%", color: "#E31837" },
  { id: "hollard", name: "Hollard", logo: "H", rating: 4.5, claims: "93%", color: "#003366" },
  { id: "mutual", name: "Mutual & Federal", logo: "MF", rating: 4.4, claims: "92%", color: "#1E4D8C" },
];

const activePolicies = [
  {
    id: "POL001",
    type: "Business Insurance",
    insurer: "Santam",
    coverage: "R 500,000",
    premium: 1250,
    status: "active",
    renewalDate: "2024-06-15",
    policyNumber: "SAN-BIZ-2024-78945"
  },
  {
    id: "POL002",
    type: "Public Liability",
    insurer: "Old Mutual",
    coverage: "R 1,000,000",
    premium: 450,
    status: "active",
    renewalDate: "2024-08-20",
    policyNumber: "OM-LIA-2024-45678"
  },
];

const pendingClaims = [
  { id: "CLM001", type: "Water Damage", amount: 15000, status: "under_review", date: "2024-01-10" },
  { id: "CLM002", type: "Theft", amount: 8500, status: "documents_required", date: "2024-01-08" },
];

export default function InsurancePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showPolicyDetail, setShowPolicyDetail] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedInsurers, setSelectedInsurers] = useState<string[]>([]);
  const [quoteStep, setQuoteStep] = useState(1);
  const [quoteData, setQuoteData] = useState({
    category: "",
    coverage: "",
    businessType: "",
    annualRevenue: "",
  });

  const toggleInsurerSelection = (insurerId: string) => {
    if (selectedInsurers.includes(insurerId)) {
      setSelectedInsurers(selectedInsurers.filter(id => id !== insurerId));
    } else if (selectedInsurers.length < 3) {
      setSelectedInsurers([...selectedInsurers, insurerId]);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-success";
      case "under_review": return "text-warning";
      case "documents_required": return "text-orange-500";
      default: return "text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active": return "Active";
      case "under_review": return "Under Review";
      case "documents_required": return "Documents Required";
      default: return status;
    }
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Insurance Marketplace" />

      <div className="py-3 px-3 space-y-3">
        {/* Active Policies Summary */}
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span className="font-semibold">Your Coverage</span>
            </div>
            <span className="text-xs opacity-80">{activePolicies.length} Active Policies</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-2xl font-bold">{formatCurrency(activePolicies.reduce((sum, p) => sum + p.premium, 0))}</p>
              <p className="text-xs opacity-80">Total Monthly Premium</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold">R 1.5M</p>
              <p className="text-xs opacity-80">Total Coverage</p>
            </div>
          </div>
        </div>

        {/* Insurance Categories */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Get a Quote</h3>
          <div className="grid grid-cols-3 gap-2">
            {insuranceCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setQuoteData({ ...quoteData, category: category.name });
                    setShowQuoteModal(true);
                  }}
                  className="bg-secondary rounded-xl p-3 flex flex-col items-center gap-2 active:scale-[0.98] transition-transform"
                >
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", category.bgColor)}>
                    <Icon className={cn("w-5 h-5", category.color)} />
                  </div>
                  <span className="text-xs font-medium">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Policies */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Active Policies</h3>
            <button className="text-xs text-primary">View All</button>
          </div>
          {activePolicies.map((policy) => (
            <button
              key={policy.id}
              onClick={() => setShowPolicyDetail(policy.id)}
              className="w-full bg-secondary rounded-xl p-3 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-card flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{policy.type}</p>
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[10px]",
                      policy.status === "active" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                    )}>
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{policy.insurer}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">{formatCurrency(policy.premium)}</p>
                  <p className="text-[10px] text-muted-foreground">/month</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>

        {/* Pending Claims */}
        {pendingClaims.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Pending Claims</h3>
            {pendingClaims.map((claim) => (
              <div key={claim.id} className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    claim.status === "documents_required" ? "bg-orange-500/20" : "bg-warning/20"
                  )}>
                    {claim.status === "documents_required" ? (
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                    ) : (
                      <Clock className="w-5 h-5 text-warning" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{claim.type}</p>
                    <p className={cn("text-xs", getStatusColor(claim.status))}>
                      {getStatusLabel(claim.status)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(claim.amount)}</p>
                    <p className="text-[10px] text-muted-foreground">{claim.date}</p>
                  </div>
                </div>
                {claim.status === "documents_required" && (
                  <Button variant="outline" size="sm" className="w-full mt-2 h-8 text-xs">
                    <FileText className="w-3 h-3 mr-1" />
                    Upload Documents
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Compare Insurers */}
        <div className="bg-secondary rounded-xl p-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm">Compare Insurers</h3>
            <button
              onClick={() => setCompareMode(!compareMode)}
              className="text-xs text-primary"
            >
              {compareMode ? "Cancel" : "Select to Compare"}
            </button>
          </div>
          <div className="space-y-2">
            {insurers.map((insurer) => (
              <button
                key={insurer.id}
                onClick={() => compareMode && toggleInsurerSelection(insurer.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-2 rounded-lg transition-all",
                  selectedInsurers.includes(insurer.id) && "bg-primary/10 ring-1 ring-primary"
                )}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: insurer.color }}
                >
                  {insurer.logo}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-sm">{insurer.name}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs">{insurer.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{insurer.claims} claims paid</span>
                  </div>
                </div>
                {compareMode && (
                  <div className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center",
                    selectedInsurers.includes(insurer.id) ? "bg-primary border-primary" : "border-muted-foreground"
                  )}>
                    {selectedInsurers.includes(insurer.id) && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
          {compareMode && selectedInsurers.length > 1 && (
            <Button className="w-full mt-3 gradient-card h-10">
              Compare ({selectedInsurers.length})
            </Button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button className="bg-secondary rounded-xl p-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">File Claim</span>
          </button>
          <button className="bg-secondary rounded-xl p-3 flex items-center gap-2">
            <Download className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Certificates</span>
          </button>
        </div>

        {/* Partner Insurers */}
        <div className="bg-tertiary rounded-xl p-3">
          <p className="text-xs text-muted-foreground text-center mb-2">Trusted SA Insurers</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["Santam", "Old Mutual", "Discovery", "Momentum", "Hollard"].map((name) => (
              <div key={name} className="bg-secondary rounded px-2 py-1 text-[10px] font-medium">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quote Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Get a Quote</h3>
                <Button variant="ghost" size="icon" onClick={() => {
                  setShowQuoteModal(false);
                  setQuoteStep(1);
                }}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {quoteStep === 1 && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-medium">Insurance Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {insuranceCategories.slice(0, 4).map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => setQuoteData({ ...quoteData, category: cat.name })}
                            className={cn(
                              "p-3 rounded-xl flex items-center gap-2 border",
                              quoteData.category === cat.name ? "border-primary bg-primary/10" : "border-border bg-secondary"
                            )}
                          >
                            <Icon className="w-4 h-4" />
                            <span className="text-xs">{cat.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium">Business Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Retail", "Restaurant", "Services", "Manufacturing"].map((type) => (
                        <button
                          key={type}
                          onClick={() => setQuoteData({ ...quoteData, businessType: type })}
                          className={cn(
                            "p-3 rounded-xl text-xs border",
                            quoteData.businessType === type ? "border-primary bg-primary/10" : "border-border bg-secondary"
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium">Annual Revenue</label>
                    <Input
                      type="number"
                      value={quoteData.annualRevenue}
                      onChange={(e) => setQuoteData({ ...quoteData, annualRevenue: e.target.value })}
                      placeholder="e.g., 500000"
                      className="h-11"
                    />
                  </div>

                  <Button
                    className="w-full gradient-card h-11"
                    disabled={!quoteData.category || !quoteData.businessType || !quoteData.annualRevenue}
                    onClick={() => setQuoteStep(2)}
                  >
                    Continue
                  </Button>
                </>
              )}

              {quoteStep === 2 && (
                <>
                  <div className="text-center py-4">
                    <Shield className="w-12 h-12 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold">Getting Your Quotes...</h4>
                    <p className="text-sm text-muted-foreground">
                      Comparing {insurers.length} insurers
                    </p>
                  </div>

                  {/* Simulated quotes */}
                  <div className="space-y-3">
                    {insurers.slice(0, 3).map((insurer, index) => (
                      <div
                        key={insurer.id}
                        className="bg-secondary rounded-xl p-4 border-2 border-transparent hover:border-primary transition-all"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                            style={{ backgroundColor: insurer.color }}
                          >
                            {insurer.logo}
                          </div>
                          <div>
                            <p className="font-medium">{insurer.name}</p>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                              <span className="text-xs">{insurer.rating}</span>
                            </div>
                          </div>
                          {index === 0 && (
                            <span className="ml-auto px-2 py-1 bg-success/20 text-success text-xs rounded-full">
                              Best Value
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl font-bold">{formatCurrency(850 + index * 150)}</p>
                            <p className="text-xs text-muted-foreground">per month</p>
                          </div>
                          <Button className="gradient-card" size="sm">
                            Select
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full h-11" onClick={() => setQuoteStep(1)}>
                    Back
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Policy Detail Modal */}
      {showPolicyDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Policy Details</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowPolicyDetail(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              {(() => {
                const policy = activePolicies.find(p => p.id === showPolicyDetail);
                if (!policy) return null;
                return (
                  <>
                    <div className="text-center">
                      <Shield className="w-12 h-12 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold text-lg">{policy.type}</h4>
                      <p className="text-sm text-muted-foreground">{policy.insurer}</p>
                    </div>

                    <div className="bg-secondary rounded-xl p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Policy Number</span>
                        <span className="text-sm font-mono">{policy.policyNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Coverage</span>
                        <span className="text-sm font-medium">{policy.coverage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Monthly Premium</span>
                        <span className="text-sm font-medium">{formatCurrency(policy.premium)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Renewal Date</span>
                        <span className="text-sm">{policy.renewalDate}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="h-10">
                        <Download className="w-4 h-4 mr-1" />
                        Certificate
                      </Button>
                      <Button variant="outline" className="h-10">
                        <FileText className="w-4 h-4 mr-1" />
                        File Claim
                      </Button>
                    </div>

                    <Button className="w-full gradient-card h-11">
                      <Phone className="w-4 h-4 mr-2" />
                      Contact Insurer
                    </Button>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
