"use client";

import { useState, useMemo } from "react";
import {
  Search, Plus, Gift, Tag, Clock, Users, Check, ChevronRight,
  DollarSign, Percent, Calendar, AlertCircle, Sparkles, Copy,
  ArrowRight, X, Shield, Star, Eye, EyeOff, Trash2, Edit
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const formatCurrency = (amount: number) => `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type VoucherType = "fixed" | "percentage";
type Step = "list" | "create" | "redeem" | "details";

interface Voucher {
  id: string;
  code: string;
  type: VoucherType;
  value: number;
  minPurchase: number;
  maxDiscount?: number;
  usageLimit: number;
  usedCount: number;
  validFrom: string;
  validUntil: string;
  status: "active" | "expired" | "used_up";
  description: string;
  createdAt: string;
}

// Mock vouchers for demo
const mockVouchers: Voucher[] = [
  { id: "1", code: "WELCOME50", type: "percentage", value: 10, minPurchase: 100, usageLimit: 100, usedCount: 45, validFrom: "2024-01-01", validUntil: "2024-03-31", status: "active", description: "10% off for new customers", createdAt: "2024-01-01" },
  { id: "2", code: "SAVE100", type: "fixed", value: 100, minPurchase: 500, usageLimit: 50, usedCount: 50, validFrom: "2024-01-01", validUntil: "2024-02-15", status: "used_up", description: "R100 off orders over R500", createdAt: "2024-01-01" },
  { id: "3", code: "FEBRUARY25", type: "percentage", value: 25, minPurchase: 200, maxDiscount: 500, usageLimit: 200, usedCount: 120, validFrom: "2024-02-01", validUntil: "2024-02-29", status: "active", description: "25% off February special", createdAt: "2024-02-01" },
];

// Available merchants for voucher redemption (from consumer app)
const merchantCategories = [
  { id: "grocery", name: "Grocery", merchants: ["Woolworths", "Pick n Pay", "Checkers", "Shoprite"] },
  { id: "food", name: "Food & Dining", merchants: ["Nando's", "KFC", "Steers", "McDonald's"] },
  { id: "online", name: "Online Shopping", merchants: ["Takealot", "Amazon", "Shein"] },
  { id: "streaming", name: "Streaming", merchants: ["Netflix", "Showmax", "Spotify"] },
];

export default function MerchantVouchersPage() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>("list");
  const [vouchers, setVouchers] = useState<Voucher[]>(mockVouchers);
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [redeemCode, setRedeemCode] = useState("");
  const [redeemAmount, setRedeemAmount] = useState("");
  const [showCode, setShowCode] = useState(false);

  // Create voucher form
  const [createForm, setCreateForm] = useState({
    code: "",
    type: "percentage" as VoucherType,
    value: "",
    minPurchase: "",
    maxDiscount: "",
    usageLimit: "100",
    validDays: "30",
    description: "",
  });

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStep, setDialogStep] = useState<"confirm" | "success">("confirm");

  const filteredVouchers = useMemo(() => {
    if (!searchQuery) return vouchers;
    return vouchers.filter(v => 
      v.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [vouchers, searchQuery]);

  const generateCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCreateForm(prev => ({ ...prev, code }));
  };

  const createVoucher = () => {
    const voucher: Voucher = {
      id: Date.now().toString(),
      code: createForm.code.toUpperCase(),
      type: createForm.type,
      value: parseFloat(createForm.value),
      minPurchase: parseFloat(createForm.minPurchase) || 0,
      maxDiscount: createForm.maxDiscount ? parseFloat(createForm.maxDiscount) : undefined,
      usageLimit: parseInt(createForm.usageLimit) || 100,
      usedCount: 0,
      validFrom: new Date().toISOString().split("T")[0],
      validUntil: new Date(Date.now() + parseInt(createForm.validDays) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "active",
      description: createForm.description,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setVouchers([voucher, ...vouchers]);
    setStep("list");
    setCreateForm({ code: "", type: "percentage", value: "", minPurchase: "", maxDiscount: "", usageLimit: "100", validDays: "30", description: "" });
    toast({ title: "Voucher Created!", description: `Code: ${voucher.code}` });
  };

  const redeemVoucher = () => {
    const voucher = vouchers.find(v => v.code.toLowerCase() === redeemCode.toLowerCase());
    if (!voucher) {
      toast({ title: "Invalid Code", description: "Voucher not found", variant: "destructive" });
      return;
    }
    if (voucher.status === "expired") {
      toast({ title: "Expired", description: "This voucher has expired", variant: "destructive" });
      return;
    }
    if (voucher.status === "used_up") {
      toast({ title: "Used Up", description: "This voucher has reached its usage limit", variant: "destructive" });
      return;
    }
    
    setSelectedVoucher(voucher);
    setDialogStep("confirm");
    setDialogOpen(true);
  };

  const confirmRedemption = () => {
    if (!selectedVoucher) return;
    
    // Update voucher usage
    setVouchers(prev => prev.map(v => 
      v.id === selectedVoucher.id 
        ? { ...v, usedCount: v.usedCount + 1, status: v.usedCount + 1 >= v.usageLimit ? "used_up" : v.status }
        : v
    ));
    
    setDialogStep("success");
    toast({ 
      title: "Voucher Redeemed!", 
      description: `Discount applied: ${selectedVoucher.type === "percentage" ? `${selectedVoucher.value}%` : formatCurrency(selectedVoucher.value)}` 
    });
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setRedeemCode("");
    setRedeemAmount("");
    setSelectedVoucher(null);
  };

  // List View
  if (step === "list") {
    return (
      <PageLayout mode="merchant">
        <Header title="Vouchers" />
        <div className="py-4 px-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Voucher Management</h2>
              <p className="text-sm text-muted-foreground">Create and redeem vouchers</p>
            </div>
            <Button onClick={() => setStep("create")} className="gradient-card h-12">
              <Plus className="w-5 h-5 mr-1" /> Create
            </Button>
          </div>

          {/* Redeem Section */}
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Gift className="w-5 h-5 text-primary" />
              Redeem Customer Voucher
            </h3>
            <div className="flex gap-2">
              <Input
                value={redeemCode}
                onChange={(e) => setRedeemCode(e.target.value.toUpperCase())}
                placeholder="Enter voucher code"
                className="h-12 bg-background border-0 font-mono uppercase"
              />
              <Button onClick={redeemVoucher} className="h-12 gradient-card">
                Apply
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vouchers..."
              className="pl-9 h-10 bg-secondary border-0"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-secondary rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-primary">{vouchers.filter(v => v.status === "active").length}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>
            <div className="bg-secondary rounded-xl p-3 text-center">
              <p className="text-2xl font-bold">{vouchers.reduce((sum, v) => sum + v.usedCount, 0)}</p>
              <p className="text-xs text-muted-foreground">Redemptions</p>
            </div>
            <div className="bg-secondary rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-success">{formatCurrency(vouchers.reduce((sum, v) => sum + (v.usedCount * v.value), 0))}</p>
              <p className="text-xs text-muted-foreground">Given</p>
            </div>
          </div>

          {/* Voucher List */}
          <div className="space-y-3">
            <h3 className="font-semibold">Your Vouchers</h3>
            {filteredVouchers.map((voucher) => (
              <button
                key={voucher.id}
                onClick={() => { setSelectedVoucher(voucher); setStep("details"); }}
                className="w-full p-4 rounded-xl bg-secondary flex items-center gap-4 transition-all hover:bg-tertiary"
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  voucher.status === "active" ? "bg-green-500/20" : "bg-muted/20"
                )}>
                  {voucher.type === "percentage" ? (
                    <Percent className={cn("w-6 h-6", voucher.status === "active" ? "text-green-500" : "text-muted-foreground")} />
                  ) : (
                    <DollarSign className={cn("w-6 h-6", voucher.status === "active" ? "text-green-500" : "text-muted-foreground")} />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="font-mono font-bold">{voucher.code}</p>
                    <span className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      voucher.status === "active" ? "bg-green-500/20 text-green-500" :
                      voucher.status === "expired" ? "bg-red-500/20 text-red-500" : "bg-yellow-500/20 text-yellow-500"
                    )}>
                      {voucher.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{voucher.description}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span>{voucher.type === "percentage" ? `${voucher.value}% off` : formatCurrency(voucher.value)}</span>
                    <span>•</span>
                    <span>{voucher.usedCount}/{voucher.usageLimit} used</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>

        {/* Redemption Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-md">
            {dialogStep === "confirm" && selectedVoucher && (
              <>
                <DialogHeader>
                  <DialogTitle>Confirm Redemption</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="bg-secondary rounded-xl p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Voucher Code</p>
                    <p className="text-2xl font-mono font-bold">{selectedVoucher.code}</p>
                  </div>
                  
                  <div className="bg-secondary rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Discount</span>
                      <span className="font-semibold">
                        {selectedVoucher.type === "percentage" ? `${selectedVoucher.value}%` : formatCurrency(selectedVoucher.value)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Min Purchase</span>
                      <span>{formatCurrency(selectedVoucher.minPurchase)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Usage</span>
                      <span>{selectedVoucher.usedCount + 1} of {selectedVoucher.usageLimit}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-800">Valid voucher</span>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={closeDialog} className="flex-1 h-12">Cancel</Button>
                    <Button onClick={confirmRedemption} className="flex-1 h-12 gradient-card">
                      <Check className="w-4 h-4 mr-1" /> Redeem
                    </Button>
                  </div>
                </div>
              </>
            )}

            {dialogStep === "success" && selectedVoucher && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-center text-green-500">Voucher Redeemed!</DialogTitle>
                </DialogHeader>
                <div className="py-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-xl font-bold">{selectedVoucher.code}</p>
                  <p className="text-muted-foreground">Discount applied successfully</p>
                </div>
                <Button onClick={closeDialog} className="w-full h-12 gradient-card">
                  Done
                </Button>
              </>
            )}
          </DialogContent>
        </Dialog>
      </PageLayout>
    );
  }

  // Create Voucher
  if (step === "create") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("list")} title="Create Voucher" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-tertiary rounded-xl p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Create Discount Vouchers</p>
              Generate vouchers for promotions, customer rewards, or special offers.
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Voucher Code</label>
              <div className="flex gap-2">
                <Input
                  value={createForm.code}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                  placeholder="e.g. SAVE20"
                  className="h-12 bg-secondary border-0 font-mono uppercase flex-1"
                />
                <Button onClick={generateCode} variant="outline" className="h-12">
                  <Sparkles className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Description</label>
              <Input
                value={createForm.description}
                onChange={(e) => setCreateForm(prev => ({ ...prev, description: e.target.value }))}
                placeholder="e.g. Summer sale discount"
                className="h-12 bg-secondary border-0"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Discount Type</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setCreateForm(prev => ({ ...prev, type: "percentage" }))}
                  className={cn(
                    "flex-1 p-4 rounded-xl border-2 transition-all",
                    createForm.type === "percentage" ? "border-primary bg-primary/10" : "border-border bg-secondary"
                  )}
                >
                  <Percent className="w-5 h-5 mx-auto mb-1" />
                  <p className="text-sm font-medium">Percentage</p>
                </button>
                <button
                  onClick={() => setCreateForm(prev => ({ ...prev, type: "fixed" }))}
                  className={cn(
                    "flex-1 p-4 rounded-xl border-2 transition-all",
                    createForm.type === "fixed" ? "border-primary bg-primary/10" : "border-border bg-secondary"
                  )}
                >
                  <DollarSign className="w-5 h-5 mx-auto mb-1" />
                  <p className="text-sm font-medium">Fixed Amount</p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  {createForm.type === "percentage" ? "Discount %" : "Amount (R)"}
                </label>
                <Input
                  type="number"
                  value={createForm.value}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, value: e.target.value }))}
                  placeholder={createForm.type === "percentage" ? "10" : "100"}
                  className="h-12 bg-secondary border-0"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Min Purchase (R)</label>
                <Input
                  type="number"
                  value={createForm.minPurchase}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, minPurchase: e.target.value }))}
                  placeholder="0"
                  className="h-12 bg-secondary border-0"
                />
              </div>
            </div>

            {createForm.type === "percentage" && (
              <div>
                <label className="text-sm font-medium mb-1.5 block">Max Discount (R) - Optional</label>
                <Input
                  type="number"
                  value={createForm.maxDiscount}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, maxDiscount: e.target.value }))}
                  placeholder="e.g. 500"
                  className="h-12 bg-secondary border-0"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Usage Limit</label>
                <Input
                  type="number"
                  value={createForm.usageLimit}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, usageLimit: e.target.value }))}
                  placeholder="100"
                  className="h-12 bg-secondary border-0"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Valid For (Days)</label>
                <Input
                  type="number"
                  value={createForm.validDays}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, validDays: e.target.value }))}
                  placeholder="30"
                  className="h-12 bg-secondary border-0"
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          {createForm.code && createForm.value && (
            <div className="bg-secondary rounded-xl p-4">
              <h3 className="font-semibold mb-3">Preview</h3>
              <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl p-4 text-center">
                <Gift className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-mono text-xl font-bold">{createForm.code}</p>
                <p className="text-primary font-semibold mt-1">
                  {createForm.type === "percentage" ? `${createForm.value}% OFF` : `R${createForm.value} OFF`}
                </p>
                {createForm.minPurchase && (
                  <p className="text-xs text-muted-foreground mt-1">Min purchase: R{createForm.minPurchase}</p>
                )}
              </div>
            </div>
          )}

          <Button
            className="w-full h-14 gradient-card text-lg font-semibold"
            disabled={!createForm.code || !createForm.value}
            onClick={createVoucher}
          >
            <Gift className="w-5 h-5 mr-2" />
            Create Voucher
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Voucher Details
  if (step === "details" && selectedVoucher) {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("list")} title="Voucher Details" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-6 text-center">
            <Gift className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Voucher Code</p>
            <p className="text-3xl font-mono font-bold tracking-wider">{selectedVoucher.code}</p>
            <Button variant="ghost" size="sm" className="mt-2" onClick={() => {
              navigator.clipboard.writeText(selectedVoucher.code);
              toast({ title: "Copied!" });
            }}>
              <Copy className="w-4 h-4 mr-1" /> Copy Code
            </Button>
          </div>

          <div className="bg-secondary rounded-2xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span className="font-semibold">
                {selectedVoucher.type === "percentage" ? `${selectedVoucher.value}%` : formatCurrency(selectedVoucher.value)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Min Purchase</span>
              <span>{formatCurrency(selectedVoucher.minPurchase)}</span>
            </div>
            {selectedVoucher.maxDiscount && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Discount</span>
                <span>{formatCurrency(selectedVoucher.maxDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Usage</span>
              <span>{selectedVoucher.usedCount} / {selectedVoucher.usageLimit}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Valid Until</span>
              <span>{selectedVoucher.validUntil}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-xs",
                selectedVoucher.status === "active" ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"
              )}>
                {selectedVoucher.status}
              </span>
            </div>
          </div>

          <div className="bg-tertiary rounded-xl p-4">
            <p className="font-medium text-foreground mb-1">{selectedVoucher.description}</p>
            <p className="text-xs text-muted-foreground">Created: {selectedVoucher.createdAt}</p>
          </div>

          {/* Usage Progress */}
          <div className="bg-secondary rounded-xl p-4">
            <h3 className="font-semibold mb-3">Usage Progress</h3>
            <div className="w-full bg-tertiary rounded-full h-3">
              <div 
                className="bg-primary rounded-full h-3 transition-all" 
                style={{ width: `${Math.min((selectedVoucher.usedCount / selectedVoucher.usageLimit) * 100, 100)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {selectedVoucher.usageLimit - selectedVoucher.usedCount} remaining
            </p>
          </div>

          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="flex-1 h-12"
              onClick={() => {
                setCreateForm({
                  code: selectedVoucher.code + "-2",
                  type: selectedVoucher.type,
                  value: selectedVoucher.value.toString(),
                  minPurchase: selectedVoucher.minPurchase.toString(),
                  maxDiscount: selectedVoucher.maxDiscount?.toString() || "",
                  usageLimit: selectedVoucher.usageLimit.toString(),
                  validDays: "30",
                  description: selectedVoucher.description,
                });
                setStep("create");
              }}
            >
              <Copy className="w-4 h-4 mr-1" /> Duplicate
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return null;
}
