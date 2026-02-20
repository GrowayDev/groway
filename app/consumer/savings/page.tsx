"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  PiggyBank,
  Plus,
  Target,
  TrendingUp,
  Calendar,
  ChevronRight,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "@/components/ui/dialog";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { useToast } from "@/hooks/use-toast";

const savingsGoals = [
  { 
    id: "1", 
    name: "Emergency Fund", 
    target: 50000, 
    current: 35000, 
    icon: "🛡️",
    deadline: "2026-06-01"
  },
  { 
    id: "2", 
    name: "Holiday Trip", 
    target: 15000, 
    current: 8500, 
    icon: "✈️",
    deadline: "2026-04-15"
  },
  { 
    id: "3", 
    name: "New Phone", 
    target: 12000, 
    current: 12000, 
    icon: "📱",
    deadline: "2026-02-01"
  },
  { 
    id: "4", 
    name: "Wedding Gift", 
    target: 5000, 
    current: 2500, 
    icon: "💍",
    deadline: "2026-03-20"
  },
];

export default function SavingsPage() {
  const { toast } = useToast();
  const [showCreateGoal, setShowCreateGoal] = useState(false);
  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [showDeposit, setShowDeposit] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<any>(null);
  const [depositAmount, setDepositAmount] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getProgress = (current: number, target: number) => {
    return Math.min(Math.round((current / target) * 100), 100);
  };

  const handleCreateGoal = () => {
    if (!newGoalName || !newGoalTarget) {
      toast({ title: "Missing information", variant: "destructive" });
      return;
    }
    toast({ title: "Goal created!", description: `${newGoalName} - ${formatCurrency(parseInt(newGoalTarget))}` });
    setShowCreateGoal(false);
    setNewGoalName("");
    setNewGoalTarget("");
  };

  const handleDeposit = () => {
    if (!depositAmount) return;
    toast({ title: "Deposit successful!", description: `Added ${formatCurrency(parseInt(depositAmount))} to ${selectedGoal?.name}` });
    setShowDeposit(false);
    setDepositAmount("");
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Savings Goals" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Total Savings */}
        <Card className="mb-6 bg-gradient-to-br from-[#34ae7c] to-[#3db571] text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <PiggyBank className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-white/80">Total Saved</p>
                <p className="text-3xl font-bold">{formatCurrency(58000)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+R2,500 this month</span>
            </div>
          </CardContent>
        </Card>

        {/* Goals List */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Your Goals</h2>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowCreateGoal(true)}
          >
            <Plus className="w-4 h-4 mr-1" />
            New Goal
          </Button>
        </div>

        <div className="space-y-4">
          {savingsGoals.map((goal) => {
            const progress = getProgress(goal.current, goal.target);
            const isComplete = progress >= 100;
            
            return (
              <Card key={goal.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{goal.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium">{goal.name}</h3>
                        {isComplete && (
                          <CheckCircle className="w-5 h-5 text-[#34ae7c]" />
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <span>{formatCurrency(goal.current)}</span>
                        <span>of {formatCurrency(goal.target)}</span>
                      </div>
                      <Progress value={progress} className="h-2 mb-2" />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {new Date(goal.deadline).toLocaleDateString("en-ZA", { month: "short", day: "numeric" })}
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              setSelectedGoal(goal);
                              setShowDeposit(true);
                            }}
                          >
                            Add Funds
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Savings Tips */}
        <Card className="mt-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">💡 Savings Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Set up automatic transfers on payday</li>
              <li>• Start with an emergency fund (3 months expenses)</li>
              <li>• Review your goals monthly</li>
            </ul>
          </CardContent>
        </Card>
      </main>

      {/* Create Goal Dialog */}
      <Dialog open={showCreateGoal} onOpenChange={setShowCreateGoal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Goal</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Goal Name</label>
              <Input
                placeholder="e.g. New Car"
                value={newGoalName}
                onChange={(e) => setNewGoalName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Target Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">R</span>
                <Input
                  placeholder="0"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value.replace(/[^0-9]/g, ""))}
                  className="pl-8"
                />
              </div>
            </div>
            <Button onClick={handleCreateGoal} className="w-full bg-[#34ae7c]">
              Create Goal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Deposit Dialog */}
      <Dialog open={showDeposit} onOpenChange={setShowDeposit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add to {selectedGoal?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">R</span>
                <Input
                  placeholder="0"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value.replace(/[^0-9]/g, ""))}
                  className="pl-8 text-xl font-bold"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {[100, 250, 500].map((amt) => (
                <Button
                  key={amt}
                  variant="outline"
                  size="sm"
                  onClick={() => setDepositAmount(amt.toString())}
                >
                  R{amt}
                </Button>
              ))}
            </div>
            <Button onClick={handleDeposit} className="w-full bg-[#34ae7c]">
              Deposit
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
