"use client";

import { useState } from "react";
import {
  Megaphone, Plus, TrendingUp, Users, DollarSign, Calendar,
  X, Check, Play, Pause, BarChart3
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Campaign {
  id: string;
  name: string;
  type: string;
  status: "active" | "paused" | "completed";
  reach: number;
  engagement: number;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
}

export default function MarketingPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [newCampaign, setNewCampaign] = useState({
    name: "",
    type: "whatsapp",
    budget: "",
    duration: "7",
  });
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: "camp_1",
      name: "Summer Sale",
      type: "WhatsApp Blast",
      status: "active",
      reach: 1250,
      engagement: 342,
      budget: 500,
      spent: 280,
      startDate: "2024-01-10",
      endDate: "2024-01-20",
    },
    {
      id: "camp_2",
      name: "New Year Special",
      type: "SMS Campaign",
      status: "completed",
      reach: 890,
      engagement: 156,
      budget: 300,
      spent: 300,
      startDate: "2024-01-01",
      endDate: "2024-01-05",
    },
  ]);

  const activeCampaigns = campaigns.filter(c => c.status === "active").length;
  const totalReach = campaigns.reduce((sum, c) => sum + c.reach, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);

  const handleCreateCampaign = () => {
    if (newCampaign.name && newCampaign.budget) {
      const campaign: Campaign = {
        id: `camp_${Date.now()}`,
        name: newCampaign.name,
        type: newCampaign.type === "whatsapp" ? "WhatsApp Blast" : "SMS Campaign",
        status: "active",
        reach: 0,
        engagement: 0,
        budget: parseInt(newCampaign.budget),
        spent: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + parseInt(newCampaign.duration) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      };
      setCampaigns([campaign, ...campaigns]);
      setNewCampaign({ name: "", type: "whatsapp", budget: "", duration: "7" });
      setShowCreateModal(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 2000);
    }
  };

  const toggleCampaign = (id: string) => {
    setCampaigns(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === "active" ? "paused" : "active" } : c
    ));
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Marketing" />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-success">{activeCampaigns}</p>
            <p className="text-[10px] text-muted-foreground">Active</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-primary">{totalReach.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">Reach</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold">{formatCurrency(totalSpent)}</p>
            <p className="text-[10px] text-muted-foreground">Spent</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-secondary rounded-xl p-3">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            Performance Overview
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-tertiary rounded-lg p-3">
              <div className="flex items-center gap-1 mb-1">
                <Users className="w-3 h-3 text-primary" />
                <span className="text-[10px] text-muted-foreground">Total Customers</span>
              </div>
              <p className="text-lg font-bold">1,247</p>
            </div>
            <div className="bg-tertiary rounded-lg p-3">
              <div className="flex items-center gap-1 mb-1">
                <TrendingUp className="w-3 h-3 text-success" />
                <span className="text-[10px] text-muted-foreground">Engagement Rate</span>
              </div>
              <p className="text-lg font-bold text-success">27%</p>
            </div>
          </div>
        </div>

        {/* Campaign List */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Campaigns</h3>
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className={cn(
                "bg-secondary rounded-xl overflow-hidden cursor-pointer",
                selectedCampaign === campaign.id && "ring-2 ring-primary"
              )}
              onClick={() => setSelectedCampaign(selectedCampaign === campaign.id ? null : campaign.id)}
            >
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm">{campaign.name}</h3>
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-medium",
                    campaign.status === "active" && "bg-success/20 text-success",
                    campaign.status === "paused" && "bg-warning/20 text-warning",
                    campaign.status === "completed" && "bg-muted/20 text-muted-foreground"
                  )}>
                    {campaign.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{campaign.type}</p>
                
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-muted-foreground" />
                    <span>{campaign.reach.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-success" />
                    <span className="text-success">{campaign.engagement}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3 text-muted-foreground" />
                    <span>{formatCurrency(campaign.spent)}/{formatCurrency(campaign.budget)}</span>
                  </div>
                </div>
              </div>

              {selectedCampaign === campaign.id && (
                <div className="px-3 pb-3 pt-0 border-t border-border">
                  <div className="pt-3 space-y-3">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Budget Used</span>
                        <span>{Math.round((campaign.spent / campaign.budget) * 100)}%</span>
                      </div>
                      <div className="h-2 bg-tertiary rounded-full overflow-hidden">
                        <div 
                          className="h-full gradient-card rounded-full" 
                          style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="flex justify-between text-xs">
                      <div>
                        <p className="text-muted-foreground">Start</p>
                        <p>{campaign.startDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-muted-foreground">End</p>
                        <p>{campaign.endDate}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    {campaign.status !== "completed" && (
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 h-8 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCampaign(campaign.id);
                          }}
                        >
                          {campaign.status === "active" ? (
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
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Create Campaign Button */}
        <Button
          className="w-full gradient-card h-12 flex items-center gap-2"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4" />
          Create Campaign
        </Button>
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Create Campaign</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowCreateModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Campaign Name *</label>
                <Input
                  value={newCampaign.name}
                  onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                  placeholder="e.g., Summer Sale"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Campaign Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setNewCampaign({ ...newCampaign, type: "whatsapp" })}
                    className={cn(
                      "p-3 bg-secondary rounded-xl text-left border-2 transition-all",
                      newCampaign.type === "whatsapp" ? "border-primary" : "border-transparent"
                    )}
                  >
                    <p className="font-medium text-sm">WhatsApp</p>
                    <p className="text-[10px] text-muted-foreground">R0.50/message</p>
                  </button>
                  <button
                    onClick={() => setNewCampaign({ ...newCampaign, type: "sms" })}
                    className={cn(
                      "p-3 bg-secondary rounded-xl text-left border-2 transition-all",
                      newCampaign.type === "sms" ? "border-primary" : "border-transparent"
                    )}
                  >
                    <p className="font-medium text-sm">SMS</p>
                    <p className="text-[10px] text-muted-foreground">R0.35/message</p>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Budget (R) *</label>
                <Input
                  type="number"
                  value={newCampaign.budget}
                  onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                  placeholder="500"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Duration (days)</label>
                <Input
                  type="number"
                  value={newCampaign.duration}
                  onChange={(e) => setNewCampaign({ ...newCampaign, duration: e.target.value })}
                  placeholder="7"
                  className="h-10"
                />
              </div>

              <Button
                className="w-full gradient-card h-11"
                disabled={!newCampaign.name || !newCampaign.budget}
                onClick={handleCreateCampaign}
              >
                <Plus className="w-4 h-4 mr-1" />
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">Campaign created!</span>
        </div>
      )}
    </PageLayout>
  );
}
