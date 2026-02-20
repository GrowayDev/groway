"use client";

import { useState } from "react";
import {
  Wallet, Clock, Users, Check, X, ChevronRight,
  TrendingUp, AlertTriangle, Calendar, DollarSign,
  RefreshCw, FileText, Settings, Info, Plus, Ban
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Sample employees with EWA enrollment status
const employees = [
  {
    id: "1",
    name: "Thabo Molefe",
    role: "Cashier",
    salary: 12500,
    enrolled: true,
    earnedToDate: 8750,
    withdrawn: 3200,
    available: 1850,
    lastWithdrawal: "2024-01-12",
    nextPayday: "2024-01-25",
    avatar: "TM"
  },
  {
    id: "2",
    name: "Lerato Dlamini",
    role: "Manager",
    salary: 18500,
    enrolled: true,
    earnedToDate: 12950,
    withdrawn: 5000,
    available: 3450,
    lastWithdrawal: "2024-01-10",
    nextPayday: "2024-01-25",
    avatar: "LD"
  },
  {
    id: "3",
    name: "Sipho Zulu",
    role: "Sales Clerk",
    salary: 10000,
    enrolled: false,
    earnedToDate: 0,
    withdrawn: 0,
    available: 0,
    lastWithdrawal: null,
    nextPayday: "2024-01-25",
    avatar: "SZ"
  },
  {
    id: "4",
    name: "Nomsa Khumalo",
    role: "Cashier",
    salary: 12000,
    enrolled: true,
    earnedToDate: 8400,
    withdrawn: 2000,
    available: 2600,
    lastWithdrawal: "2024-01-14",
    nextPayday: "2024-01-25",
    avatar: "NK"
  },
  {
    id: "5",
    name: "Johan van der Berg",
    role: "Supervisor",
    salary: 15000,
    enrolled: true,
    earnedToDate: 10500,
    withdrawn: 0,
    available: 4500,
    lastWithdrawal: null,
    nextPayday: "2024-01-25",
    avatar: "JV"
  },
];

const withdrawalHistory = [
  { id: "W001", employee: "Thabo Molefe", amount: 1500, date: "2024-01-12", status: "completed", fee: 45 },
  { id: "W002", employee: "Lerato Dlamini", amount: 2000, date: "2024-01-10", status: "completed", fee: 60 },
  { id: "W003", employee: "Nomsa Khumalo", amount: 1000, date: "2024-01-14", status: "completed", fee: 30 },
  { id: "W004", employee: "Lerato Dlamini", amount: 3000, date: "2024-01-08", status: "completed", fee: 90 },
];

const payrollSystems = [
  { id: "sage", name: "Sage", connected: true, lastSync: "2 hours ago" },
  { id: "vip", name: "VIP (Sage)", connected: true, lastSync: "5 hours ago" },
  { id: "sap", name: "SAP SuccessFactors", connected: false, lastSync: null },
  { id: "workday", name: "Workday", connected: false, lastSync: null },
];

export default function PayPlusPage() {
  const [selectedTab, setSelectedTab] = useState<"overview" | "employees" | "history">("overview");
  const [showSettings, setShowSettings] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showEmployeeDetail, setShowEmployeeDetail] = useState<string | null>(null);
  const [settings, setSettings] = useState({
    maxWithdrawalPercent: 50,
    feeType: "per_withdrawal",
    feeAmount: 3,
    monthlyFee: 99,
    autoRepayEnabled: true,
  });

  const enrolledEmployees = employees.filter(e => e.enrolled);
  const totalAvailable = enrolledEmployees.reduce((sum, e) => sum + e.available, 0);
  const totalWithdrawn = enrolledEmployees.reduce((sum, e) => sum + e.withdrawn, 0);
  const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Pay+ EWA" rightContent={
        <button onClick={() => setShowSettings(true)}>
          <Settings className="w-5 h-5" />
        </button>
      } />

      <div className="py-3 px-3 space-y-3">
        {/* EWA Header Card */}
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5" />
              <span className="font-semibold">Earned Wage Access</span>
            </div>
            <span className="text-xs opacity-80 px-2 py-1 bg-white/20 rounded-full">
              Active
            </span>
          </div>
          <p className="text-xs opacity-80 mb-3">
            Let employees access their earned wages before payday
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{enrolledEmployees.length}</p>
              <p className="text-[10px] opacity-80">Enrolled</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{formatCurrency(totalAvailable)}</p>
              <p className="text-[10px] opacity-80">Available</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{formatCurrency(totalWithdrawn)}</p>
              <p className="text-[10px] opacity-80">Withdrawn</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-secondary rounded-xl">
          {[
            { id: "overview", label: "Overview" },
            { id: "employees", label: "Employees" },
            { id: "history", label: "History" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
              className={cn(
                "flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all",
                selectedTab === tab.id
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {selectedTab === "overview" && (
          <div className="space-y-3">
            {/* Payroll Integration */}
            <div className="bg-secondary rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm">Payroll Integration</h3>
                <span className="text-[10px] text-success flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  Connected
                </span>
              </div>
              <div className="space-y-2">
                {payrollSystems.filter(p => p.connected).map((system) => (
                  <div key={system.id} className="flex items-center justify-between p-2 bg-tertiary rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
                        <RefreshCw className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{system.name}</p>
                        <p className="text-[10px] text-muted-foreground">Synced {system.lastSync}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 text-xs">
                      Sync Now
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <p className="text-xl font-bold">{formatCurrency(totalWithdrawn)}</p>
                <p className="text-[10px] text-muted-foreground">Total Withdrawals</p>
              </div>
              <div className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Revenue</span>
                </div>
                <p className="text-xl font-bold">{formatCurrency(totalWithdrawn * 0.03)}</p>
                <p className="text-[10px] text-muted-foreground">Fees Earned (3%)</p>
              </div>
            </div>

            {/* Next Payday */}
            <div className="bg-secondary rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Next Payday</h3>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold">25 January 2024</p>
                  <p className="text-xs text-muted-foreground">Auto-repayment enabled</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{formatCurrency(totalWithdrawn)}</p>
                  <p className="text-xs text-muted-foreground">To be recovered</p>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-tertiary rounded-xl p-3">
              <h4 className="text-xs font-medium mb-2">How Pay+ Works</h4>
              <div className="space-y-2">
                {[
                  { step: 1, text: "Employee works and earns wages daily" },
                  { step: 2, text: "Available earnings shown in their app" },
                  { step: 3, text: "Employee can withdraw up to 50% anytime" },
                  { step: 4, text: "Auto-repaid from salary on payday" },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <p className="text-[11px] text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Employees Tab */}
        {selectedTab === "employees" && (
          <div className="space-y-3">
            {/* Enroll Button */}
            <Button
              className="w-full gradient-card h-11"
              onClick={() => setShowInviteModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Enroll Employees
            </Button>

            {/* Employee List */}
            <div className="space-y-2">
              {employees.map((employee) => (
                <button
                  key={employee.id}
                  onClick={() => setShowEmployeeDetail(employee.id)}
                  className="w-full bg-secondary rounded-xl p-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-card flex items-center justify-center">
                      <span className="font-bold text-white text-sm">{employee.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{employee.name}</p>
                        {employee.enrolled ? (
                          <span className="px-1.5 py-0.5 bg-success/20 text-success text-[10px] rounded">
                            Enrolled
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-muted text-muted-foreground text-[10px] rounded">
                            Not Enrolled
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{employee.role}</p>
                    </div>
                    <div className="text-right">
                      {employee.enrolled ? (
                        <>
                          <p className="font-semibold text-sm text-primary">{formatCurrency(employee.available)}</p>
                          <p className="text-[10px] text-muted-foreground">Available</p>
                        </>
                      ) : (
                        <p className="text-xs text-muted-foreground">Tap to enroll</p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* History Tab */}
        {selectedTab === "history" && (
          <div className="space-y-3">
            {/* Summary */}
            <div className="bg-secondary rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">This Month</p>
                  <p className="text-lg font-bold">{withdrawalHistory.length} Withdrawals</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{formatCurrency(withdrawalHistory.reduce((sum, w) => sum + w.amount, 0))}</p>
                  <p className="text-xs text-muted-foreground">Total Amount</p>
                </div>
              </div>
            </div>

            {/* Withdrawal List */}
            <div className="space-y-2">
              {withdrawalHistory.map((withdrawal) => (
                <div key={withdrawal.id} className="bg-secondary rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Wallet className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{withdrawal.employee}</p>
                      <p className="text-xs text-muted-foreground">{withdrawal.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{formatCurrency(withdrawal.amount)}</p>
                      <p className="text-[10px] text-muted-foreground">Fee: R{withdrawal.fee}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compliance Footer */}
        <div className="bg-tertiary rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-medium">Compliance</span>
          </div>
          <ul className="text-[10px] text-muted-foreground space-y-1">
            <li>• NCR registered credit provider</li>
            <li>• Max 50% of earned wages accessible</li>
            <li>• No interest charged - flat fee only</li>
            <li>• Auto-repayment via payroll deduction</li>
          </ul>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Pay+ Settings</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowSettings(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium">Max Withdrawal %</label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={settings.maxWithdrawalPercent}
                    onChange={(e) => setSettings({ ...settings, maxWithdrawalPercent: parseInt(e.target.value) })}
                    className="h-10"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
                <p className="text-[10px] text-muted-foreground">Maximum % of earned wages employees can access</p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium">Fee Structure</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSettings({ ...settings, feeType: "per_withdrawal" })}
                    className={cn(
                      "p-3 rounded-xl border text-xs text-left",
                      settings.feeType === "per_withdrawal" ? "border-primary bg-primary/10" : "border-border"
                    )}
                  >
                    <p className="font-medium">Per Withdrawal</p>
                    <p className="text-muted-foreground">{settings.feeAmount}% fee</p>
                  </button>
                  <button
                    onClick={() => setSettings({ ...settings, feeType: "monthly" })}
                    className={cn(
                      "p-3 rounded-xl border text-xs text-left",
                      settings.feeType === "monthly" ? "border-primary bg-primary/10" : "border-border"
                    )}
                  >
                    <p className="font-medium">Monthly</p>
                    <p className="text-muted-foreground">R{settings.monthlyFee}/mo unlimited</p>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                <div>
                  <p className="text-sm font-medium">Auto-Repay</p>
                  <p className="text-xs text-muted-foreground">Deduct from payroll automatically</p>
                </div>
                <button
                  onClick={() => setSettings({ ...settings, autoRepayEnabled: !settings.autoRepayEnabled })}
                  className={cn(
                    "w-12 h-6 rounded-full transition-all",
                    settings.autoRepayEnabled ? "bg-primary" : "bg-muted"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full bg-white transition-all",
                    settings.autoRepayEnabled ? "translate-x-6" : "translate-x-0.5"
                  )} />
                </button>
              </div>

              <Button className="w-full gradient-card h-11" onClick={() => setShowSettings(false)}>
                Save Settings
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Enroll Employees</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowInviteModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <p className="text-sm text-muted-foreground">
                Select employees to enroll in Pay+ EWA. They will receive an SMS with instructions.
              </p>
              <div className="space-y-2">
                {employees.filter(e => !e.enrolled).map((employee) => (
                  <div key={employee.id} className="flex items-center gap-3 p-3 bg-secondary rounded-xl">
                    <div className="w-10 h-10 rounded-full gradient-card flex items-center justify-center">
                      <span className="font-bold text-white text-sm">{employee.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{employee.name}</p>
                      <p className="text-xs text-muted-foreground">{employee.role}</p>
                    </div>
                    <Button size="sm" className="gradient-card h-8">
                      Enroll
                    </Button>
                  </div>
                ))}
              </div>
              {employees.filter(e => !e.enrolled).length === 0 && (
                <div className="text-center py-6">
                  <Check className="w-12 h-12 text-success mx-auto mb-2" />
                  <p className="font-medium">All Employees Enrolled</p>
                  <p className="text-xs text-muted-foreground">All eligible employees are already enrolled</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Employee Detail Modal */}
      {showEmployeeDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Employee Details</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowEmployeeDetail(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              {(() => {
                const employee = employees.find(e => e.id === showEmployeeDetail);
                if (!employee) return null;
                return (
                  <>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full gradient-card flex items-center justify-center mx-auto mb-2">
                        <span className="font-bold text-white text-xl">{employee.avatar}</span>
                      </div>
                      <h4 className="font-semibold text-lg">{employee.name}</h4>
                      <p className="text-sm text-muted-foreground">{employee.role}</p>
                    </div>

                    {employee.enrolled ? (
                      <>
                        <div className="bg-secondary rounded-xl p-4 space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Monthly Salary</span>
                            <span className="text-sm font-medium">{formatCurrency(employee.salary)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Earned to Date</span>
                            <span className="text-sm font-medium">{formatCurrency(employee.earnedToDate)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Withdrawn</span>
                            <span className="text-sm font-medium">{formatCurrency(employee.withdrawn)}</span>
                          </div>
                          <div className="flex justify-between border-t border-border pt-3">
                            <span className="text-sm font-medium">Available</span>
                            <span className="text-lg font-bold text-primary">{formatCurrency(employee.available)}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" className="h-10">
                            <FileText className="w-4 h-4 mr-1" />
                            History
                          </Button>
                          <Button variant="outline" className="h-10 text-red-500">
                            <Ban className="w-4 h-4 mr-1" />
                            Suspend
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-sm text-muted-foreground mb-4">
                          This employee is not enrolled in Pay+
                        </p>
                        <Button className="gradient-card" onClick={() => {
                          setShowEmployeeDetail(null);
                          setShowInviteModal(true);
                        }}>
                          <Plus className="w-4 h-4 mr-2" />
                          Enroll Now
                        </Button>
                      </div>
                    )}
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
