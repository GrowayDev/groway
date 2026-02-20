"use client";

import { useState } from "react";
import { 
  Gift, 
  Star, 
  Trophy, 
  ChevronRight, 
  Zap,
  Crown,
  Target,
  TrendingUp,
  Award,
  CheckCircle,
  Lock
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const rewardTiers = [
  { name: "Bronze", minPoints: 0, maxPoints: 500, color: "#CD7F32", icon: "🥉", benefits: ["1% cashback", "Birthday bonus"] },
  { name: "Silver", minPoints: 500, maxPoints: 2000, color: "#C0C0C0", icon: "🥈", benefits: ["2% cashback", "Birthday bonus", "Priority support"] },
  { name: "Gold", minPoints: 2000, maxPoints: 5000, color: "#FFD700", icon: "🥇", benefits: ["3% cashback", "Birthday bonus", "Priority support", "Exclusive offers"] },
  { name: "Platinum", minPoints: 5000, maxPoints: Infinity, color: "#E5E4E2", icon: "💎", benefits: ["5% cashback", "Birthday bonus", "VIP support", "Exclusive offers", "Free transfers"] },
];

const availableRewards = [
  { id: 1, name: "R50 Voucher", points: 500, image: "🎁", category: "Voucher" },
  { id: 2, name: "R100 Airtime", points: 800, image: "📱", category: "Airtime" },
  { id: 3, name: "Movie Ticket", points: 1200, image: "🎬", category: "Entertainment" },
  { id: 4, name: "R200 Grocery Voucher", points: 1500, image: "🛒", category: "Groceries" },
  { id: 5, name: "Coffee Voucher", points: 300, image: "☕", category: "Food & Drink" },
  { id: 6, name: "Data Bundle 5GB", points: 600, image: "📡", category: "Data" },
];

const recentActivity = [
  { action: "Earned points", points: 50, description: "Airtime purchase", date: "Today" },
  { action: "Earned points", points: 120, description: "Send money transaction", date: "Yesterday" },
  { action: "Redeemed", points: -300, description: "Coffee voucher", date: "2 days ago" },
  { action: "Earned points", points: 200, description: "Referral bonus", date: "3 days ago" },
];

const challenges = [
  { name: "First Send", description: "Send money for the first time", points: 100, completed: true },
  { name: "Weekly Saver", description: "Save R500 this week", points: 150, completed: false, progress: 60 },
  { name: "Referral Champion", description: "Refer 3 friends", points: 500, completed: false, progress: 33 },
  { name: "Bill Payer", description: "Pay 5 bills this month", points: 200, completed: false, progress: 40 },
];

export default function RewardsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  // Mock data
  const currentPoints = 1850;
  const currentTier = rewardTiers.find(t => currentPoints >= t.minPoints && currentPoints < t.maxPoints) || rewardTiers[0];
  const nextTier = rewardTiers.find(t => t.minPoints > currentPoints);
  const progressToNextTier = nextTier ? ((currentPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100 : 100;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(val);
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Rewards" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Points Balance Card */}
        <Card className="mb-6 bg-gradient-to-br from-[#34ae7c] to-[#3db571] text-white overflow-hidden border-0 shadow-lg">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-5 h-5" />
                <span className="text-sm font-medium text-white/80">Groway Rewards</span>
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <p className="text-4xl font-bold">{currentPoints.toLocaleString()}</p>
                <span className="text-white/80">points</span>
              </div>
              
              {/* Current Tier */}
              <div className="bg-white/20 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{currentTier.icon}</span>
                    <div>
                      <p className="font-semibold">{currentTier.name} Member</p>
                      <p className="text-xs text-white/70">{currentTier.benefits[0]}</p>
                    </div>
                  </div>
                  {nextTier && (
                    <div className="text-right">
                      <p className="text-xs text-white/70">Next: {nextTier.name}</p>
                      <p className="text-sm font-medium">{nextTier.minPoints - currentPoints} pts to go</p>
                    </div>
                  )}
                </div>
                {nextTier && (
                  <Progress value={progressToNextTier} className="h-2 bg-white/30" />
                )}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-xl font-bold">R{(currentPoints * 0.02).toFixed(0)}</p>
                  <p className="text-xs text-white/70">Cash Value</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold">12</p>
                  <p className="text-xs text-white/70">Rewards</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold">4</p>
                  <p className="text-xs text-white/70">Challenges</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Challenges */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-[#34ae7c]" />
                Active Challenges
              </CardTitle>
              <span className="text-xs text-muted-foreground">Earn bonus points</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {challenges.map((challenge, i) => (
                <div key={i} className={`p-3 rounded-xl ${challenge.completed ? "bg-green-50 border border-green-200" : "bg-secondary"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${challenge.completed ? "bg-green-100" : "bg-[#34ae7c]/10"}`}>
                        {challenge.completed ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <Trophy className="w-5 h-5 text-[#34ae7c]" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{challenge.name}</p>
                        <p className="text-xs text-muted-foreground">{challenge.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#34ae7c]">+{challenge.points}</p>
                      {!challenge.completed && challenge.progress && (
                        <p className="text-xs text-muted-foreground">{challenge.progress}%</p>
                      )}
                    </div>
                  </div>
                  {!challenge.completed && challenge.progress && (
                    <Progress value={challenge.progress} className="h-1.5 mt-2" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Available Rewards */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#34ae7c]" />
              Available Rewards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {availableRewards.map((reward) => (
                <button
                  key={reward.id}
                  disabled={currentPoints < reward.points}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    currentPoints >= reward.points 
                      ? "border-[#34ae7c]/30 hover:border-[#34ae7c] bg-white" 
                      : "border-gray-200 bg-gray-50 opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{reward.image}</span>
                    {currentPoints < reward.points && <Lock className="w-3 h-3 text-muted-foreground" />}
                  </div>
                  <p className="font-medium text-sm">{reward.name}</p>
                  <p className="text-xs text-muted-foreground mb-2">{reward.category}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#34ae7c]" />
                    <span className="text-sm font-semibold text-[#34ae7c]">{reward.points}</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tier Benefits */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#34ae7c]" />
              Tier Benefits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rewardTiers.map((tier, i) => (
                <div 
                  key={tier.name}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    currentTier.name === tier.name 
                      ? "border-[#34ae7c] bg-[#34ae7c]/5" 
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{tier.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold" style={{ color: tier.color }}>{tier.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {tier.maxPoints === Infinity ? `${tier.minPoints}+ points` : `${tier.minPoints} - ${tier.maxPoints} points`}
                      </p>
                    </div>
                    {currentTier.name === tier.name && (
                      <span className="px-2 py-1 rounded-full bg-[#34ae7c] text-white text-xs">Current</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {tier.benefits.map((benefit, j) => (
                      <span key={j} className="px-2 py-0.5 rounded-full bg-secondary text-xs">{benefit}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="mb-4 border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#34ae7c]" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.points > 0 ? "bg-green-100" : "bg-orange-100"
                  }`}>
                    {activity.points > 0 ? (
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    ) : (
                      <Gift className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${activity.points > 0 ? "text-green-600" : "text-orange-600"}`}>
                      {activity.points > 0 ? "+" : ""}{activity.points}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* How to Earn */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              How to Earn Points
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Send money</span>
                <span className="font-medium">+10 pts per R100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Buy airtime/data</span>
                <span className="font-medium">+5 pts per R50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pay bills</span>
                <span className="font-medium">+15 pts per bill</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Refer friends</span>
                <span className="font-medium">+200 pts per referral</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </PageLayout>
  );
}
