"use client";

import { useState } from "react";
import {
  Tag, Plus, TrendingUp, Users, Clock, DollarSign, Target,
  X, Check, Pause, Play, Copy, BarChart3, Sparkles, Zap,
  Calendar, Percent, Gift, ShoppingCart, Eye
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Offer {
  id: string;
  title: string;
  type: "percentage" | "fixed" | "bogo" | "bundle" | "cashback" | "flash";
  discount: number;
  discountLabel: string;
  status: "active" | "paused" | "scheduled" | "expired";
  target: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  impressions: number;
  clips: number;
  redemptions: number;
  revenue: number;
}

const offerTypes = [
  { id: "percentage", label: "Percentage Off", icon: Percent, example: "e.g., 20% off" },
  { id: "fixed", label: "Fixed Amount Off", icon: DollarSign, example: "e.g., R50 off" },
  { id: "bogo", label: "Buy One Get One", icon: Gift, example: "e.g., Buy 1 Get 1 Free" },
  { id: "bundle", label: "Bundle Deal", icon: ShoppingCart, example: "e.g., 2 for R199" },
  { id: "cashback", label: "Cashback Boost", icon: TrendingUp, example: "e.g., Double cashback" },
  { id: "flash", label: "Flash Sale", icon: Zap, example: "e.g., 50% off for 2 hours" },
];

const targetingOptions = [
  { id: "all", label: "All Customers" },
  { id: "bronze", label: "Bronze Members" },
  { id: "silver", label: "Silver Members" },
  { id: "gold", label: "Gold Members" },
  { id: "platinum", label: "Platinum Members" },
  { id: "new", label: "New Customers (First Purchase)" },
  { id: "dormant", label: "Dormant Customers (60+ days)" },
  { id: "high_spend", label: "High Spenders (R1000+)" },
];

export default function OffersPage() {
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showTemplatesModal, setShowTemplatesModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createStep, setCreateStep] = useState(1);
  
  const [newOffer, setNewOffer] = useState({
    title: "",
    type: "percentage" as Offer["type"],
    discount: "",
    minPurchase: "",
    target: "all",
    startDate: "",
    endDate: "",
    budget: "",
    description: "",
  });

  const [offers, setOffers] = useState<Offer[]>([
    {
      id: "off_1",
      title: "Summer Special - 20% Off",
      type: "percentage",
      discount: 20,
      discountLabel: "20% OFF",
      status: "active",
      target: "All Customers",
      startDate: "2024-01-10",
      endDate: "2024-01-31",
      budget: 5000,
      spent: 2100,
      impressions: 12450,
      clips: 342,
      redemptions: 156,
      revenue: 45600,
    },
    {
      id: "off_2",
      title: "Flash Friday - R100 Off",
      type: "fixed",
      discount: 100,
      discountLabel: "R100 OFF",
      status: "scheduled",
      target: "Gold Members",
      startDate: "2024-01-19",
      endDate: "2024-01-19",
      budget: 2000,
      spent: 0,
      impressions: 0,
      clips: 0,
      redemptions: 0,
      revenue: 0,
    },
    {
      id: "off_3",
      title: "Buy 1 Get 1 Free - Coffee",
      type: "bogo",
      discount: 50,
      discountLabel: "BOGO",
      status: "active",
      target: "All Customers",
      startDate: "2024-01-01",
      endDate: "2024-01-31",
      budget: 3000,
      spent: 1800,
      impressions: 8900,
      clips: 567,
      redemptions: 234,
      revenue: 28900,
    },
    {
      id: "off_4",
      title: "Double Cashback Weekend",
      type: "cashback",
      discount: 2,
      discountLabel: "2X CASHBACK",
      status: "paused",
      target: "Platinum Members",
      startDate: "2024-01-05",
      endDate: "2024-01-07",
      budget: 1500,
      spent: 450,
      impressions: 2340,
      clips: 89,
      redemptions: 34,
      revenue: 12400,
    },
  ]);

  const activeOffers = offers.filter(o => o.status === "active").length;
  const totalImpressions = offers.reduce((sum, o) => sum + o.impressions, 0);
  const totalRedemptions = offers.reduce((sum, o) => sum + o.redemptions, 0);
  const totalRevenue = offers.reduce((sum, o) => sum + o.revenue, 0);
  const roi = ((totalRevenue - offers.reduce((sum, o) => sum + o.spent, 0)) / offers.reduce((sum, o) => sum + o.budget, 0) * 100).toFixed(0);

  const handleCreateOffer = () => {
    if (newOffer.title && newOffer.discount && newOffer.startDate) {
      const offer: Offer = {
        id: `off_${Date.now().toString().slice(-6)}`,
        title: newOffer.title,
        type: newOffer.type,
        discount: parseInt(newOffer.discount),
        discountLabel: newOffer.type === "percentage" 
          ? `${newOffer.discount}% OFF`
          : newOffer.type === "fixed"
          ? `R${newOffer.discount} OFF`
          : newOffer.type === "bogo"
          ? "BOGO"
          : newOffer.type === "cashback"
          ? `${newOffer.discount}X CASHBACK`
          : "BUNDLE",
        status: new Date(newOffer.startDate) > new Date() ? "scheduled" : "active",
        target: targetingOptions.find(t => t.id === newOffer.target)?.label || "All Customers",
        startDate: newOffer.startDate,
        endDate: newOffer.endDate,
        budget: parseInt(newOffer.budget) || 1000,
        spent: 0,
        impressions: 0,
        clips: 0,
        redemptions: 0,
        revenue: 0,
      };
      setOffers([offer, ...offers]);
      setNewOffer({
        title: "", type: "percentage", discount: "", minPurchase: "",
        target: "all", startDate: "", endDate: "", budget: "", description: ""
      });
      setCreateStep(1);
      setShowCreateModal(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 2000);
    }
  };

  const toggleOfferStatus = (id: string) => {
    setOffers(prev => prev.map(o => 
      o.id === id ? { ...o, status: o.status === "active" ? "paused" : "active" } : o
    ));
  };

  const duplicateOffer = (offer: Offer) => {
    const newOfferObj: Offer = {
      ...offer,
      id: `off_${Date.now().toString().slice(-6)}`,
      title: `${offer.title} (Copy)`,
      status: "paused",
      spent: 0,
      impressions: 0,
      clips: 0,
      redemptions: 0,
      revenue: 0,
    };
    setOffers([newOfferObj, ...offers]);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success/20 text-success";
      case "paused": return "bg-warning/20 text-warning";
      case "scheduled": return "bg-primary/20 text-primary";
      case "expired": return "bg-muted/20 text-muted-foreground";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Special Offers" />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-success">{activeOffers}</p>
            <p className="text-[9px] text-muted-foreground">Active</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold">{(totalImpressions / 1000).toFixed(1)}K</p>
            <p className="text-[9px] text-muted-foreground">Views</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-primary">{totalRedemptions}</p>
            <p className="text-[9px] text-muted-foreground">Redeemed</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold">{roi}%</p>
            <p className="text-[9px] text-muted-foreground">ROI</p>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm">AI Recommendations</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-background/50 rounded-lg p-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-warning" />
                <span className="text-xs">Flash Sale Friday</span>
              </div>
              <span className="text-[10px] text-success">+45% expected</span>
            </div>
            <div className="flex items-center justify-between bg-background/50 rounded-lg p-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-xs">Win-back dormant users</span>
              </div>
              <span className="text-[10px] text-success">+23% expected</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <Button
            className="flex-1 gradient-card h-11 flex items-center gap-2"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4" />
            Create Offer
          </Button>
          <Button
            variant="outline"
            className="h-11 px-4"
            onClick={() => setShowTemplatesModal(true)}
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>

        {/* Offers List */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Your Offers</h3>
          {offers.map((offer) => {
            const isSelected = selectedOffer === offer.id;
            
            return (
              <div
                key={offer.id}
                className={cn(
                  "bg-secondary rounded-xl overflow-hidden transition-all cursor-pointer",
                  isSelected && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedOffer(isSelected ? null : offer.id)}
              >
                <div className="p-3">
                  <div className="flex items-start gap-3">
                    {/* Offer Badge */}
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      offer.status === "active" ? "gradient-card" : "bg-tertiary"
                    )}>
                      <Tag className={cn(
                        "w-5 h-5",
                        offer.status === "active" ? "text-white" : "text-muted-foreground"
                      )} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-semibold text-sm truncate">{offer.title}</h3>
                        <span className={cn(
                          "px-1.5 py-0.5 rounded-full text-[10px] font-medium",
                          getStatusColor(offer.status)
                        )}>
                          {offer.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <span className="font-semibold text-primary">{offer.discountLabel}</span>
                        <span>•</span>
                        <span>{offer.target}</span>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3 text-muted-foreground" />
                          <span>{offer.impressions.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="w-3 h-3 text-muted-foreground" />
                          <span>{offer.clips}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3 text-success" />
                          <span className="text-success font-medium">{formatCurrency(offer.revenue)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {isSelected && (
                  <div className="px-3 pb-3 pt-0 border-t border-border">
                    <div className="pt-3 space-y-3">
                      {/* Performance Metrics */}
                      <div className="grid grid-cols-4 gap-2">
                        <div className="bg-tertiary rounded-lg p-2 text-center">
                          <p className="text-lg font-bold">{offer.impressions.toLocaleString()}</p>
                          <p className="text-[10px] text-muted-foreground">Views</p>
                        </div>
                        <div className="bg-tertiary rounded-lg p-2 text-center">
                          <p className="text-lg font-bold">{offer.clips}</p>
                          <p className="text-[10px] text-muted-foreground">Clips</p>
                        </div>
                        <div className="bg-tertiary rounded-lg p-2 text-center">
                          <p className="text-lg font-bold">{offer.redemptions}</p>
                          <p className="text-[10px] text-muted-foreground">Redemptions</p>
                        </div>
                        <div className="bg-tertiary rounded-lg p-2 text-center">
                          <p className="text-lg font-bold text-success">{formatCurrency(offer.revenue)}</p>
                          <p className="text-[10px] text-muted-foreground">Revenue</p>
                        </div>
                      </div>

                      {/* Budget Progress */}
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Budget Used</span>
                          <span>{Math.round((offer.spent / offer.budget) * 100)}%</span>
                        </div>
                        <div className="h-2 bg-tertiary rounded-full overflow-hidden">
                          <div 
                            className="h-full gradient-card rounded-full" 
                            style={{ width: `${Math.min((offer.spent / offer.budget) * 100, 100)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                          <span>{formatCurrency(offer.spent)} spent</span>
                          <span>{formatCurrency(offer.budget)} budget</span>
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="flex justify-between text-xs">
                        <div>
                          <p className="text-muted-foreground">Start</p>
                          <p className="font-medium">{offer.startDate}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted-foreground">End</p>
                          <p className="font-medium">{offer.endDate}</p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {offer.status !== "expired" && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 h-8 text-xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleOfferStatus(offer.id);
                            }}
                          >
                            {offer.status === "active" ? (
                              <>
                                <Pause className="w-3 h-3 mr-1" />
                                Pause
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 mr-1" />
                                Resume
                              </>
                            )}
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 h-8 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            duplicateOffer(offer);
                          }}
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          Duplicate
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <BarChart3 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Create Offer Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Create Offer</h3>
              <Button variant="ghost" size="icon" onClick={() => {
                setShowCreateModal(false);
                setCreateStep(1);
              }}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center gap-2 mb-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium",
                    createStep >= step ? "gradient-card text-white" : "bg-tertiary text-muted-foreground"
                  )}>
                    {step}
                  </div>
                  {step < 3 && <div className={cn(
                    "flex-1 h-0.5",
                    createStep > step ? "bg-primary" : "bg-tertiary"
                  )} />}
                </div>
              ))}
            </div>

            {/* Step 1: Offer Details */}
            {createStep === 1 && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Offer Title *</label>
                  <Input
                    value={newOffer.title}
                    onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                    placeholder="e.g., Summer Special - 20% Off"
                    className="h-10"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Offer Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {offerTypes.slice(0, 4).map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setNewOffer({ ...newOffer, type: type.id as Offer["type"] })}
                          className={cn(
                            "p-3 rounded-xl text-left border-2 transition-all",
                            newOffer.type === type.id ? "border-primary bg-primary/10" : "border-transparent bg-secondary"
                          )}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className="w-4 h-4 text-primary" />
                            <span className="text-xs font-medium">{type.label}</span>
                          </div>
                          <span className="text-[10px] text-muted-foreground">{type.example}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium">
                      {newOffer.type === "percentage" ? "Discount %" : "Discount R"}
                    </label>
                    <Input
                      type="number"
                      value={newOffer.discount}
                      onChange={(e) => setNewOffer({ ...newOffer, discount: e.target.value })}
                      placeholder={newOffer.type === "percentage" ? "20" : "50"}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium">Min. Purchase (R)</label>
                    <Input
                      type="number"
                      value={newOffer.minPurchase}
                      onChange={(e) => setNewOffer({ ...newOffer, minPurchase: e.target.value })}
                      placeholder="0"
                      className="h-10"
                    />
                  </div>
                </div>

                <Button
                  className="w-full gradient-card h-11"
                  disabled={!newOffer.title || !newOffer.discount}
                  onClick={() => setCreateStep(2)}
                >
                  Next: Target Audience
                </Button>
              </div>
            )}

            {/* Step 2: Targeting */}
            {createStep === 2 && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    Target Audience
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {targetingOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setNewOffer({ ...newOffer, target: option.id })}
                        className={cn(
                          "p-2.5 rounded-lg text-left border-2 transition-all",
                          newOffer.target === option.id ? "border-primary bg-primary/10" : "border-transparent bg-secondary"
                        )}
                      >
                        <span className="text-xs font-medium">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-tertiary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">
                    <Users className="w-3 h-3 inline mr-1" />
                    Estimated reach: <span className="font-semibold text-foreground">~1,247 customers</span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 h-11"
                    onClick={() => setCreateStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 gradient-card h-11"
                    onClick={() => setCreateStep(3)}
                  >
                    Next: Schedule & Budget
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Schedule & Budget */}
            {createStep === 3 && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Start Date *
                    </label>
                    <Input
                      type="date"
                      value={newOffer.startDate}
                      onChange={(e) => setNewOffer({ ...newOffer, startDate: e.target.value })}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      End Date
                    </label>
                    <Input
                      type="date"
                      value={newOffer.endDate}
                      onChange={(e) => setNewOffer({ ...newOffer, endDate: e.target.value })}
                      className="h-10"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    Budget (R)
                  </label>
                  <Input
                    type="number"
                    value={newOffer.budget}
                    onChange={(e) => setNewOffer({ ...newOffer, budget: e.target.value })}
                    placeholder="1000"
                    className="h-10"
                  />
                  <p className="text-[10px] text-muted-foreground">Maximum amount to spend on this offer</p>
                </div>

                {/* ROI Prediction */}
                <div className="bg-success/10 border border-success/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-success" />
                    <span className="text-sm font-semibold text-success">Predicted ROI: 285%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Based on similar offers, expect ~R2,850 revenue from R1,000 spend
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 h-11"
                    onClick={() => setCreateStep(2)}
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 gradient-card h-11"
                    disabled={!newOffer.startDate}
                    onClick={handleCreateOffer}
                  >
                    <Tag className="w-4 h-4 mr-1" />
                    Create Offer
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Templates Modal */}
      {showTemplatesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Offer Templates</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowTemplatesModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-2">
              {[
                { name: "Weekend Special", type: "15% off all items", icon: Calendar },
                { name: "First Purchase", type: "R50 off first order", icon: Gift },
                { name: "Loyalty Reward", type: "Double points weekend", icon: TrendingUp },
                { name: "Flash Sale", type: "30% off for 4 hours", icon: Zap },
                { name: "Bundle Deal", type: "Buy 2 Get 1 Free", icon: ShoppingCart },
                { name: "Cashback Boost", type: "3X cashback on weekends", icon: DollarSign },
              ].map((template, index) => {
                const Icon = template.icon;
                return (
                  <button
                    key={index}
                    className="w-full flex items-center gap-3 p-3 bg-secondary rounded-xl hover:bg-tertiary transition-colors active:scale-[0.98]"
                    onClick={() => {
                      setNewOffer({
                        ...newOffer,
                        title: template.name,
                        type: template.name.includes("%") ? "percentage" : 
                              template.name.includes("R") ? "fixed" :
                              template.name.includes("Bundle") ? "bundle" :
                              template.name.includes("Cashback") ? "cashback" : "percentage",
                      });
                      setShowTemplatesModal(false);
                      setShowCreateModal(true);
                    }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-sm">{template.name}</p>
                      <p className="text-xs text-muted-foreground">{template.type}</p>
                    </div>
                    <Plus className="w-4 h-4 text-muted-foreground" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">Offer created successfully!</span>
        </div>
      )}
    </PageLayout>
  );
}
