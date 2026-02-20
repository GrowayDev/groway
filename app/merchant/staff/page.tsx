"use client";

import { useState } from "react";
import {
  Users, Clock, DollarSign, Edit, Calendar,
  UserPlus, X, Check
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { staffMembers, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  status: string;
  clockedIn: boolean;
  clockInTime: string | null;
  salary: number;
}

export default function StaffPage() {
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [staff, setStaff] = useState<StaffMember[]>(staffMembers as StaffMember[]);
  const [newStaff, setNewStaff] = useState({
    name: "",
    role: "Cashier",
    phone: "",
    email: "",
    salary: "",
  });

  const activeStaff = staff.filter(s => s.clockedIn).length;
  const totalSalary = staff.reduce((sum, s) => sum + s.salary, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-success";
      case "on_leave": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active": return "Active";
      case "on_leave": return "On Leave";
      default: return "Inactive";
    }
  };

  const handleAddStaff = () => {
    if (newStaff.name && newStaff.phone.length >= 9 && newStaff.salary) {
      const employee: StaffMember = {
        id: `staff_${Date.now()}`,
        name: newStaff.name,
        role: newStaff.role,
        phone: `+27 ${newStaff.phone}`,
        email: newStaff.email || `${newStaff.name.toLowerCase().replace(/\s/g, '.')}@groway.co.za`,
        status: "active",
        clockedIn: false,
        clockInTime: null,
        salary: parseInt(newStaff.salary),
      };
      setStaff([employee, ...staff]);
      setNewStaff({ name: "", role: "Cashier", phone: "", email: "", salary: "" });
      setShowAddModal(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 2000);
    }
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Staff Management" />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold">{staff.length}</p>
            <p className="text-[10px] text-muted-foreground">Total Staff</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-success">{activeStaff}</p>
            <p className="text-[10px] text-muted-foreground">Clocked In</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold">{formatCurrency(totalSalary)}</p>
            <p className="text-[10px] text-muted-foreground">Payroll/mo</p>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-secondary rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-sm">Today's Schedule</h3>
            </div>
            <span className="text-xs text-muted-foreground">{new Date().toLocaleDateString("en-ZA")}</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {staff.filter(s => s.clockedIn).map((member) => (
              <div
                key={member.id}
                className="flex-shrink-0 w-24 bg-tertiary rounded-xl p-2 text-center"
              >
                <div className="w-8 h-8 rounded-full gradient-card flex items-center justify-center mx-auto mb-1">
                  <span className="font-bold text-white text-xs">{member.name.charAt(0)}</span>
                </div>
                <p className="font-medium text-xs truncate">{member.name.split(" ")[0]}</p>
                <p className="text-[10px] text-muted-foreground">{member.role}</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span className="text-[10px] text-success">{member.clockInTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Staff List */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">All Staff</h3>
          {staff.map((member) => (
            <div
              key={member.id}
              className={cn(
                "bg-secondary rounded-xl overflow-hidden transition-all cursor-pointer",
                selectedStaff === member.id && "ring-2 ring-primary"
              )}
              onClick={() => setSelectedStaff(selectedStaff === member.id ? null : member.id)}
            >
              <div className="p-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full gradient-card flex items-center justify-center">
                      <span className="font-bold text-white text-sm">{member.name.charAt(0)}</span>
                    </div>
                    {member.clockedIn && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-secondary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm truncate">{member.name}</h3>
                      <span className={cn(
                        "px-1.5 py-0.5 rounded-full text-[10px] font-medium",
                        member.status === "active" && "bg-success/20 text-success",
                        member.status === "on_leave" && "bg-warning/20 text-warning"
                      )}>
                        {getStatusLabel(member.status)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{formatCurrency(member.salary)}</p>
                    <p className="text-[10px] text-muted-foreground">/month</p>
                  </div>
                </div>
              </div>

              {selectedStaff === member.id && (
                <div className="px-3 pb-3 pt-0 space-y-3">
                  <div className="border-t border-border pt-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-tertiary rounded-lg p-2">
                        <p className="text-[10px] text-muted-foreground">Phone</p>
                        <p className="text-xs">{member.phone}</p>
                      </div>
                      <div className="bg-tertiary rounded-lg p-2">
                        <p className="text-[10px] text-muted-foreground">Email</p>
                        <p className="text-xs truncate">{member.email}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                        <Edit className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        Timesheet
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                        <DollarSign className="w-3 h-3 mr-1" />
                        Payroll
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add Staff Button */}
        <Button
          className="w-full gradient-card h-12 flex items-center gap-2"
          onClick={() => setShowAddModal(true)}
        >
          <UserPlus className="w-4 h-4" />
          Add New Staff Member
        </Button>
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add New Staff Member</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Full Name *</label>
                <Input
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  placeholder="Employee name"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Role *</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {["Cashier", "Manager", "Clerk", "Sales"].map((role) => (
                    <button
                      key={role}
                      onClick={() => setNewStaff({ ...newStaff, role })}
                      className={cn(
                        "p-2 rounded text-[10px] text-center transition-all",
                        newStaff.role === role
                          ? "bg-primary/20 border border-primary"
                          : "bg-secondary border border-transparent"
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">WhatsApp Number *</label>
                <div className="flex gap-2">
                  <div className="flex items-center px-3 bg-secondary rounded-xl border border-border">
                    <span className="text-muted-foreground text-sm">+27</span>
                  </div>
                  <Input
                    value={newStaff.phone}
                    onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value.replace(/\D/g, "").slice(0, 9) })}
                    placeholder="82 123 4567"
                    className="flex-1 h-10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Email (optional)</label>
                <Input
                  type="email"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                  placeholder="employee@email.com"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Monthly Salary (R) *</label>
                <Input
                  type="number"
                  value={newStaff.salary}
                  onChange={(e) => setNewStaff({ ...newStaff, salary: e.target.value })}
                  placeholder="12000"
                  className="h-10"
                />
              </div>

              <Button
                className="w-full gradient-card h-11"
                disabled={!newStaff.name || newStaff.phone.length < 9 || !newStaff.salary}
                onClick={handleAddStaff}
              >
                <UserPlus className="w-4 h-4 mr-1" />
                Add Staff Member
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">Staff member added!</span>
        </div>
      )}
    </PageLayout>
  );
}
