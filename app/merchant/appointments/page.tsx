"use client";

import { useState } from "react";
import {
  Calendar, Clock, User, ChevronLeft, ChevronRight, Plus,
  Check, X, Phone, Mail, MoreVertical, Edit, Trash2
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type AppointmentStatus = "scheduled" | "confirmed" | "in_progress" | "completed" | "cancelled" | "no_show";

interface Appointment {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  staffName: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  price: number;
  status: AppointmentStatus;
  notes: string | null;
}

const mockAppointments: Appointment[] = [
  { id: "1", customerName: "Sarah Mitchell", customerPhone: "+27 82 123 4567", serviceName: "Deep Tissue Massage", staffName: "Jane Smith", date: "2024-01-16", startTime: "09:00", endTime: "10:00", duration: 60, price: 450, status: "confirmed", notes: "First time customer" },
  { id: "2", customerName: "John Davis", customerPhone: "+27 83 234 5678", serviceName: "Haircut & Beard", staffName: "Mike Johnson", date: "2024-01-16", startTime: "09:30", endTime: "10:15", duration: 45, price: 280, status: "scheduled", notes: null },
  { id: "3", customerName: "Emma Wilson", customerPhone: "+27 84 345 6789", serviceName: "Facial Treatment", staffName: "Jane Smith", date: "2024-01-16", startTime: "11:00", endTime: "12:00", duration: 60, price: 550, status: "in_progress", notes: "Allergic to nuts" },
  { id: "4", customerName: "David Brown", customerPhone: "+27 85 456 7890", serviceName: "Sports Massage", staffName: "Tom Wilson", date: "2024-01-16", startTime: "14:00", endTime: "15:00", duration: 60, price: 400, status: "scheduled", notes: null },
  { id: "5", customerName: "Lisa Anderson", customerPhone: "+27 86 567 8901", serviceName: "Manicure & Pedicure", staffName: "Sarah Lee", date: "2024-01-16", startTime: "15:00", endTime: "16:30", duration: 90, price: 380, status: "completed", notes: null },
  { id: "6", customerName: "Michael Chen", customerPhone: "+27 87 678 9012", serviceName: "Hot Stone Massage", staffName: "Jane Smith", date: "2024-01-17", startTime: "10:00", endTime: "11:30", duration: 90, price: 650, status: "confirmed", notes: "Prefers soft music" },
];

const staff = ["All Staff", "Jane Smith", "Mike Johnson", "Tom Wilson", "Sarah Lee"];

const getStatusColor = (status: AppointmentStatus): string => {
  switch (status) {
    case "scheduled": return "bg-blue-500";
    case "confirmed": return "bg-success";
    case "in_progress": return "bg-primary";
    case "completed": return "bg-muted";
    case "cancelled": return "bg-red-500";
    case "no_show": return "bg-warning";
  }
};

const getStatusBgColor = (status: AppointmentStatus): string => {
  switch (status) {
    case "scheduled": return "bg-blue-500/20 text-blue-500";
    case "confirmed": return "bg-success/20 text-success";
    case "in_progress": return "bg-primary/20 text-primary";
    case "completed": return "bg-muted/20 text-muted-foreground";
    case "cancelled": return "bg-red-500/20 text-red-500";
    case "no_show": return "bg-warning/20 text-warning";
  }
};

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [selectedDate, setSelectedDate] = useState("2024-01-16");
  const [selectedStaff, setSelectedStaff] = useState("All Staff");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");

  const todayAppointments = appointments.filter((a) => a.date === selectedDate);
  const filteredAppointments = selectedStaff === "All Staff"
    ? todayAppointments
    : todayAppointments.filter((a) => a.staffName === selectedStaff);

  const stats = {
    total: todayAppointments.length,
    scheduled: todayAppointments.filter((a) => a.status === "scheduled" || a.status === "confirmed").length,
    completed: todayAppointments.filter((a) => a.status === "completed").length,
    revenue: todayAppointments.reduce((sum, a) => sum + a.price, 0),
  };

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(appointments.map((a) => a.id === id ? { ...a, status } : a));
    setSelectedAppointment(null);
  };

  const navigateDate = (direction: "prev" | "next") => {
    const current = new Date(selectedDate);
    const newDate = new Date(current);
    newDate.setDate(current.getDate() + (direction === "next" ? 1 : -1));
    setSelectedDate(newDate.toISOString().split("T")[0]);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Appointments" rightContent={
        <button onClick={() => setShowBookingModal(true)}>
          <Plus className="w-5 h-5" />
        </button>
      } />

      <div className="py-3 px-3 space-y-3">
        {/* Date Navigation */}
        <div className="flex items-center justify-between bg-secondary rounded-xl p-3">
          <button onClick={() => navigateDate("prev")} className="p-1">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <p className="font-semibold">{formatDate(selectedDate)}</p>
            <p className="text-xs text-muted-foreground">{filteredAppointments.length} appointments</p>
          </div>
          <button onClick={() => navigateDate("next")} className="p-1">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-lg font-bold">{stats.total}</p>
            <p className="text-[10px] text-muted-foreground">Total</p>
          </div>
          <div className="bg-primary/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-primary">{stats.scheduled}</p>
            <p className="text-[10px] text-muted-foreground">Pending</p>
          </div>
          <div className="bg-success/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-success">{stats.completed}</p>
            <p className="text-[10px] text-muted-foreground">Done</p>
          </div>
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-lg font-bold">{formatCurrency(stats.revenue)}</p>
            <p className="text-[10px] text-muted-foreground">Revenue</p>
          </div>
        </div>

        {/* Staff Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {staff.map((name) => (
            <button
              key={name}
              onClick={() => setSelectedStaff(name)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                selectedStaff === name ? "gradient-card text-white" : "bg-secondary"
              )}
            >
              {name}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex gap-1 p-1 bg-secondary rounded-lg">
          <button
            onClick={() => setViewMode("list")}
            className={cn(
              "flex-1 py-1.5 text-xs font-medium rounded transition-all",
              viewMode === "list" ? "bg-background shadow-sm" : "text-muted-foreground"
            )}
          >
            List View
          </button>
          <button
            onClick={() => setViewMode("calendar")}
            className={cn(
              "flex-1 py-1.5 text-xs font-medium rounded transition-all",
              viewMode === "calendar" ? "bg-background shadow-sm" : "text-muted-foreground"
            )}
          >
            Calendar
          </button>
        </div>

        {/* List View */}
        {viewMode === "list" && (
          <div className="space-y-2">
            {filteredAppointments.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground">No appointments</p>
              </div>
            ) : (
              filteredAppointments.map((appointment) => (
                <button
                  key={appointment.id}
                  onClick={() => setSelectedAppointment(appointment)}
                  className="w-full bg-secondary rounded-xl p-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-1 h-14 rounded-full",
                      getStatusColor(appointment.status)
                    )} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm">{appointment.customerName}</p>
                        <span className={cn(
                          "text-[10px] px-1.5 py-0.5 rounded capitalize",
                          getStatusBgColor(appointment.status)
                        )}>
                          {appointment.status.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{appointment.serviceName}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <Clock className="w-3 h-3" />
                        <span>{appointment.startTime} - {appointment.endTime}</span>
                        <span>•</span>
                        <User className="w-3 h-3" />
                        <span>{appointment.staffName}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{formatCurrency(appointment.price)}</p>
                      <p className="text-[10px] text-muted-foreground">{appointment.duration} min</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {/* Calendar View */}
        {viewMode === "calendar" && (
          <div className="bg-secondary rounded-xl overflow-hidden">
            <div className="grid grid-cols-12 text-center text-[10px] text-muted-foreground py-2 border-b border-border">
              {timeSlots.map((slot) => (
                <div key={slot} className="border-l border-border">{slot.split(":")[0]}</div>
              ))}
            </div>
            {staff.slice(1).map((staffName) => (
              <div key={staffName} className="relative h-16 border-b border-border">
                <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  {staffName}
                </div>
                <div className="grid grid-cols-12 h-full">
                  {timeSlots.map((slot, idx) => (
                    <div key={slot} className={cn("border-l border-border h-full", idx === 0 && "ml-16")} />
                  ))}
                </div>
                {todayAppointments
                  .filter((a) => a.staffName === staffName)
                  .map((apt) => {
                    const startIdx = timeSlots.indexOf(apt.startTime);
                    const endIdx = timeSlots.indexOf(apt.endTime);
                    const width = (endIdx - startIdx) * (100 / 12);
                    const left = startIdx * (100 / 12);
                    return (
                      <div
                        key={apt.id}
                        onClick={() => setSelectedAppointment(apt)}
                        className={cn(
                          "absolute top-1 h-14 rounded-lg p-1 cursor-pointer overflow-hidden",
                          getStatusBgColor(apt.status)
                        )}
                        style={{ left: `calc(64px + ${left}%)`, width: `calc(${width}% - 4px)` }}
                      >
                        <p className="text-[10px] font-medium truncate">{apt.customerName}</p>
                        <p className="text-[9px] truncate">{apt.serviceName}</p>
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{selectedAppointment.customerName}</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedAppointment(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className={cn("p-4 rounded-xl text-center", getStatusBgColor(selectedAppointment.status))}>
                <p className="text-2xl font-bold">{selectedAppointment.startTime}</p>
                <p className="text-sm">{selectedAppointment.endTime} • {selectedAppointment.duration} min</p>
                <span className="text-xs capitalize">{selectedAppointment.status.replace("_", " ")}</span>
              </div>

              <div className="bg-secondary rounded-xl p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service</span>
                  <span className="font-medium">{selectedAppointment.serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Staff</span>
                  <span className="font-medium">{selectedAppointment.staffName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-bold">{formatCurrency(selectedAppointment.price)}</span>
                </div>
              </div>

              <div className="bg-secondary rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{selectedAppointment.customerPhone}</span>
                </div>
              </div>

              {selectedAppointment.notes && (
                <div className="bg-warning/20 rounded-xl p-3">
                  <p className="text-xs font-medium mb-1">Notes</p>
                  <p className="text-sm">{selectedAppointment.notes}</p>
                </div>
              )}

              <div className="space-y-2">
                {selectedAppointment.status === "scheduled" && (
                  <Button className="w-full gradient-card h-11" onClick={() => updateStatus(selectedAppointment.id, "confirmed")}>
                    <Check className="w-4 h-4 mr-2" />
                    Confirm Appointment
                  </Button>
                )}

                {selectedAppointment.status === "confirmed" && (
                  <Button className="w-full gradient-card h-11" onClick={() => updateStatus(selectedAppointment.id, "in_progress")}>
                    Start Service
                  </Button>
                )}

                {selectedAppointment.status === "in_progress" && (
                  <Button className="w-full h-11 bg-success hover:bg-success/90" onClick={() => updateStatus(selectedAppointment.id, "completed")}>
                    Complete Service
                  </Button>
                )}

                {(selectedAppointment.status === "scheduled" || selectedAppointment.status === "confirmed") && (
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-10" onClick={() => updateStatus(selectedAppointment.id, "cancelled")}>
                      Cancel
                    </Button>
                    <Button variant="outline" className="h-10" onClick={() => updateStatus(selectedAppointment.id, "no_show")}>
                      No Show
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">New Appointment</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowBookingModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Customer Name</label>
                <Input placeholder="Enter customer name" className="h-10" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Phone Number</label>
                <Input placeholder="+27 XX XXX XXXX" className="h-10" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Date</label>
                  <Input type="date" className="h-10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Time</label>
                  <Input type="time" className="h-10" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Service</label>
                <select className="w-full h-10 bg-secondary rounded-xl px-3 text-sm">
                  <option>Deep Tissue Massage (60 min) - R450</option>
                  <option>Sports Massage (60 min) - R400</option>
                  <option>Hot Stone Massage (90 min) - R650</option>
                  <option>Facial Treatment (60 min) - R550</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Staff Member</label>
                <select className="w-full h-10 bg-secondary rounded-xl px-3 text-sm">
                  <option>Jane Smith</option>
                  <option>Mike Johnson</option>
                  <option>Tom Wilson</option>
                  <option>Sarah Lee</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Notes (optional)</label>
                <Input placeholder="Special requests..." className="h-10" />
              </div>

              <Button className="w-full gradient-card h-11" onClick={() => setShowBookingModal(false)}>
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
