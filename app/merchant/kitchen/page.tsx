"use client";

import { useState, useEffect } from "react";
import {
  Clock, ChefHat, Check, X, AlertTriangle, Bell,
  RefreshCw, Filter, Volume2
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type KOTStatus = "pending" | "acknowledged" | "preparing" | "ready" | "served";
type Priority = "normal" | "rush" | "low";

interface KOTItem {
  id: string;
  productName: string;
  quantity: number;
  modifiers: string[];
  specialInstructions: string | null;
  station: string;
}

interface KOT {
  id: string;
  kotNumber: string;
  tableNumber: string;
  tableId: string;
  serverName: string;
  items: KOTItem[];
  status: KOTStatus;
  priority: Priority;
  createdAt: Date;
  acknowledgedAt: Date | null;
  station: string;
  elapsed: number; // seconds
}

const stations = ["All", "Grill", "Fryer", "Salad", "Bar", "Oven"];

const mockKOTs: KOT[] = [
  {
    id: "KOT001",
    kotNumber: "KOT-001",
    tableNumber: "T2",
    tableId: "2",
    serverName: "Thabo M",
    items: [
      { id: "1", productName: "T-Bone Steak", quantity: 2, modifiers: ["Medium Rare", "No Salt"], specialInstructions: null, station: "Grill" },
      { id: "2", productName: "Grilled Chicken", quantity: 1, modifiers: ["Extra Sauce"], specialInstructions: "Well done", station: "Grill" },
    ],
    status: "pending",
    priority: "normal",
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    acknowledgedAt: null,
    station: "Grill",
    elapsed: 300,
  },
  {
    id: "KOT002",
    kotNumber: "KOT-002",
    tableNumber: "V1",
    tableId: "5",
    serverName: "Sipho Z",
    items: [
      { id: "1", productName: "Fish & Chips", quantity: 4, modifiers: [], specialInstructions: null, station: "Fryer" },
      { id: "2", productName: "Calamari Rings", quantity: 2, modifiers: ["Extra Tartar"], specialInstructions: null, station: "Fryer" },
    ],
    status: "preparing",
    priority: "rush",
    createdAt: new Date(Date.now() - 12 * 60 * 1000),
    acknowledgedAt: new Date(Date.now() - 10 * 60 * 1000),
    station: "Fryer",
    elapsed: 720,
  },
  {
    id: "KOT003",
    kotNumber: "KOT-003",
    tableNumber: "T3",
    tableId: "3",
    serverName: "Lerato D",
    items: [
      { id: "1", productName: "Caesar Salad", quantity: 2, modifiers: ["No Croutons"], specialInstructions: "Dressing on side", station: "Salad" },
      { id: "2", productName: "Greek Salad", quantity: 1, modifiers: [], specialInstructions: null, station: "Salad" },
    ],
    status: "ready",
    priority: "normal",
    createdAt: new Date(Date.now() - 18 * 60 * 1000),
    acknowledgedAt: new Date(Date.now() - 16 * 60 * 1000),
    station: "Salad",
    elapsed: 1080,
  },
  {
    id: "KOT004",
    kotNumber: "KOT-004",
    tableNumber: "T5",
    tableId: "8",
    serverName: "Thabo M",
    items: [
      { id: "1", productName: "Mojito", quantity: 2, modifiers: ["Extra Mint"], specialInstructions: null, station: "Bar" },
      { id: "2", productName: "Cocktail Special", quantity: 1, modifiers: [], specialInstructions: null, station: "Bar" },
    ],
    status: "pending",
    priority: "normal",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    acknowledgedAt: null,
    station: "Bar",
    elapsed: 120,
  },
  {
    id: "KOT005",
    kotNumber: "KOT-005",
    tableNumber: "T2",
    tableId: "2",
    serverName: "Thabo M",
    items: [
      { id: "1", productName: "Margherita Pizza", quantity: 1, modifiers: ["Extra Cheese"], specialInstructions: "Thin base", station: "Oven" },
    ],
    status: "acknowledged",
    priority: "normal",
    createdAt: new Date(Date.now() - 8 * 60 * 1000),
    acknowledgedAt: new Date(Date.now() - 7 * 60 * 1000),
    station: "Oven",
    elapsed: 480,
  },
];

const getStatusColor = (status: KOTStatus): string => {
  switch (status) {
    case "pending": return "bg-red-500";
    case "acknowledged": return "bg-yellow-500";
    case "preparing": return "bg-primary";
    case "ready": return "bg-success";
    case "served": return "bg-muted";
    default: return "bg-muted";
  }
};

const getStatusLabel = (status: KOTStatus): string => {
  switch (status) {
    case "pending": return "Pending";
    case "acknowledged": return "Acknowledged";
    case "preparing": return "Preparing";
    case "ready": return "Ready";
    case "served": return "Served";
    default: return status;
  }
};

const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case "rush": return "text-red-500 bg-red-500/20";
    case "normal": return "text-primary bg-primary/20";
    case "low": return "text-muted-foreground bg-muted/20";
  }
};

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export default function KitchenOrdersPage() {
  const [kots, setKots] = useState<KOT[]>(mockKOTs);
  const [selectedStation, setSelectedStation] = useState<string>("All");
  const [selectedKOT, setSelectedKOT] = useState<KOT | null>(null);
  const [showAcknowledged, setShowAcknowledged] = useState(false);

  // Update elapsed time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setKots((prev) =>
        prev.map((kot) => ({
          ...kot,
          elapsed: kot.elapsed + 1,
        }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredKOTs = kots.filter((kot) => {
    if (selectedStation !== "All" && kot.station !== selectedStation) return false;
    if (!showAcknowledged && kot.status === "served") return false;
    return true;
  });

  const pendingCount = kots.filter((k) => k.status === "pending").length;
  const preparingCount = kots.filter((k) => k.status === "preparing" || k.status === "acknowledged").length;
  const readyCount = kots.filter((k) => k.status === "ready").length;

  const updateKOTStatus = (kotId: string, newStatus: KOTStatus) => {
    setKots((prev) =>
      prev.map((kot) =>
        kot.id === kotId ? { ...kot, status: newStatus } : kot
      )
    );
    setSelectedKOT(null);
  };

  const getTimerColor = (elapsed: number, status: KOTStatus): string => {
    if (status === "ready" || status === "served") return "text-success";
    if (elapsed > 900) return "text-red-500"; // 15+ minutes
    if (elapsed > 600) return "text-warning"; // 10+ minutes
    return "text-foreground";
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Kitchen Orders" rightContent={
        <button>
          <Volume2 className="w-5 h-5" />
        </button>
      } />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-red-500/20 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-red-500">{pendingCount}</p>
            <p className="text-[10px] text-muted-foreground">Pending</p>
          </div>
          <div className="bg-primary/20 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-primary">{preparingCount}</p>
            <p className="text-[10px] text-muted-foreground">Preparing</p>
          </div>
          <div className="bg-success/20 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-success">{readyCount}</p>
            <p className="text-[10px] text-muted-foreground">Ready</p>
          </div>
        </div>

        {/* Station Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {stations.map((station) => (
            <button
              key={station}
              onClick={() => setSelectedStation(station)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                selectedStation === station ? "gradient-card text-white" : "bg-secondary"
              )}
            >
              {station}
            </button>
          ))}
        </div>

        {/* Toggle Show Completed */}
        <div className="flex items-center justify-between">
          <label className="text-xs text-muted-foreground">Show Served</label>
          <button
            onClick={() => setShowAcknowledged(!showAcknowledged)}
            className={cn(
              "w-10 h-6 rounded-full transition-all relative",
              showAcknowledged ? "bg-primary" : "bg-tertiary"
            )}
          >
            <div className={cn(
              "w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all",
              showAcknowledged ? "right-0.5" : "left-0.5"
            )} />
          </button>
        </div>

        {/* KOT List */}
        <div className="space-y-3">
          {filteredKOTs.length === 0 ? (
            <div className="text-center py-8">
              <ChefHat className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">No orders in queue</p>
            </div>
          ) : (
            filteredKOTs.map((kot) => (
              <button
                key={kot.id}
                onClick={() => setSelectedKOT(kot)}
                className={cn(
                  "w-full bg-secondary rounded-xl p-3 text-left transition-all",
                  kot.status === "pending" && "ring-2 ring-red-500",
                  kot.status === "ready" && "ring-2 ring-success"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{kot.kotNumber}</span>
                    <span className="text-xs bg-tertiary px-2 py-0.5 rounded">{kot.tableNumber}</span>
                    {kot.priority === "rush" && (
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded", getPriorityColor(kot.priority))}>
                        RUSH
                      </span>
                    )}
                  </div>
                  <div className={cn("flex items-center gap-1 font-mono text-sm", getTimerColor(kot.elapsed, kot.status))}>
                    <Clock className="w-3 h-3" />
                    {formatTime(kot.elapsed)}
                  </div>
                </div>

                <div className="space-y-1">
                  {kot.items.slice(0, 2).map((item) => (
                    <div key={item.id} className="flex items-center gap-2">
                      <span className="font-bold text-primary">{item.quantity}x</span>
                      <span className="text-sm">{item.productName}</span>
                      {item.modifiers.length > 0 && (
                        <span className="text-[10px] text-muted-foreground">({item.modifiers.join(", ")})</span>
                      )}
                    </div>
                  ))}
                  {kot.items.length > 2 && (
                    <p className="text-xs text-muted-foreground">+{kot.items.length - 2} more items</p>
                  )}
                </div>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
                  <span className="text-xs text-muted-foreground">{kot.serverName}</span>
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", getStatusColor(kot.status))} />
                    <span className="text-xs capitalize">{getStatusLabel(kot.status)}</span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* KOT Detail Modal */}
      {selectedKOT && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-background p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{selectedKOT.kotNumber}</h3>
                  <p className="text-sm text-muted-foreground">Table {selectedKOT.tableNumber} • {selectedKOT.serverName}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedKOT(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Timer */}
              <div className={cn("text-center py-4 rounded-xl bg-secondary", getTimerColor(selectedKOT.elapsed, selectedKOT.status))}>
                <p className="text-4xl font-mono font-bold">{formatTime(selectedKOT.elapsed)}</p>
                <p className="text-sm text-muted-foreground mt-1">{getStatusLabel(selectedKOT.status)}</p>
              </div>

              {/* Items */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Order Items</h4>
                {selectedKOT.items.map((item) => (
                  <div key={item.id} className="bg-secondary rounded-xl p-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center font-bold text-primary">
                        {item.quantity}x
                      </span>
                      <div className="flex-1">
                        <p className="font-medium">{item.productName}</p>
                        {item.modifiers.length > 0 && (
                          <p className="text-xs text-muted-foreground">{item.modifiers.join(" • ")}</p>
                        )}
                        {item.specialInstructions && (
                          <p className="text-xs text-warning mt-1">Note: {item.specialInstructions}</p>
                        )}
                      </div>
                      <span className="text-xs bg-tertiary px-2 py-1 rounded">{item.station}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                {selectedKOT.status === "pending" && (
                  <Button
                    className="w-full gradient-card h-12"
                    onClick={() => updateKOTStatus(selectedKOT.id, "acknowledged")}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Acknowledge Order
                  </Button>
                )}

                {selectedKOT.status === "acknowledged" && (
                  <Button
                    className="w-full gradient-card h-12"
                    onClick={() => updateKOTStatus(selectedKOT.id, "preparing")}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Start Preparing
                  </Button>
                )}

                {selectedKOT.status === "preparing" && (
                  <Button
                    className="w-full h-12 bg-success hover:bg-success/90"
                    onClick={() => updateKOTStatus(selectedKOT.id, "ready")}
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Mark as Ready
                  </Button>
                )}

                {selectedKOT.status === "ready" && (
                  <Button
                    className="w-full gradient-card h-12"
                    onClick={() => updateKOTStatus(selectedKOT.id, "served")}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Mark as Served
                  </Button>
                )}

                {selectedKOT.status !== "served" && (
                  <Button variant="outline" className="w-full h-11 text-red-500">
                    Cancel Order
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
