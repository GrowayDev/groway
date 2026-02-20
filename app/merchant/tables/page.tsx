"use client";

import { useState } from "react";
import {
  Users, Clock, Plus, MoreHorizontal, Check, X,
  Edit, Trash2, ChevronRight, Circle, AlertTriangle
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Table statuses
type TableStatus = "available" | "occupied" | "reserved" | "cleaning";

interface Table {
  id: string;
  number: string;
  name: string;
  capacity: number;
  section: string;
  status: TableStatus;
  currentGuests: number;
  orderId: string | null;
  serverName: string | null;
  occupiedSince: string | null;
  totalBill: number;
}

const sections = [
  { id: "indoor", name: "Indoor", icon: "🏠" },
  { id: "outdoor", name: "Outdoor", icon: "🌿" },
  { id: "vip", name: "VIP", icon: "⭐" },
  { id: "bar", name: "Bar", icon: "🍺" },
];

const mockTables: Table[] = [
  { id: "1", number: "T1", name: "Table 1", capacity: 4, section: "indoor", status: "available", currentGuests: 0, orderId: null, serverName: null, occupiedSince: null, totalBill: 0 },
  { id: "2", number: "T2", name: "Table 2", capacity: 2, section: "indoor", status: "occupied", currentGuests: 2, orderId: "ORD001", serverName: "Thabo M", occupiedSince: "12:30", totalBill: 450 },
  { id: "3", number: "T3", name: "Window Seat", capacity: 4, section: "indoor", status: "occupied", currentGuests: 4, orderId: "ORD002", serverName: "Lerato D", occupiedSince: "11:45", totalBill: 1250 },
  { id: "4", number: "T4", name: "Table 4", capacity: 6, section: "outdoor", status: "reserved", currentGuests: 0, orderId: null, serverName: null, occupiedSince: null, totalBill: 0 },
  { id: "5", number: "V1", name: "VIP Booth", capacity: 8, section: "vip", status: "occupied", currentGuests: 6, orderId: "ORD003", serverName: "Sipho Z", occupiedSince: "10:00", totalBill: 3200 },
  { id: "6", number: "B1", name: "Bar 1", capacity: 2, section: "bar", status: "available", currentGuests: 0, orderId: null, serverName: null, occupiedSince: null, totalBill: 0 },
  { id: "7", number: "T5", name: "Table 5", capacity: 4, section: "indoor", status: "cleaning", currentGuests: 0, orderId: null, serverName: null, occupiedSince: null, totalBill: 0 },
  { id: "8", number: "T6", name: "Patio 1", capacity: 4, section: "outdoor", status: "available", currentGuests: 0, orderId: null, serverName: null, occupiedSince: null, totalBill: 0 },
];

const getStatusColor = (status: TableStatus): string => {
  switch (status) {
    case "available": return "bg-success/20 text-success border-success";
    case "occupied": return "bg-primary/20 text-primary border-primary";
    case "reserved": return "bg-warning/20 text-warning border-warning";
    case "cleaning": return "bg-muted/20 text-muted-foreground border-muted-foreground";
    default: return "bg-secondary";
  }
};

const getStatusBgColor = (status: TableStatus): string => {
  switch (status) {
    case "available": return "bg-success";
    case "occupied": return "bg-primary";
    case "reserved": return "bg-warning";
    case "cleaning": return "bg-muted";
    default: return "bg-secondary";
  }
};

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>(mockTables);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [newTable, setNewTable] = useState({ number: "", capacity: 4, section: "indoor", name: "" });

  const filteredTables = selectedSection
    ? tables.filter((t) => t.section === selectedSection)
    : tables;

  const stats = {
    total: tables.length,
    available: tables.filter((t) => t.status === "available").length,
    occupied: tables.filter((t) => t.status === "occupied").length,
    reserved: tables.filter((t) => t.status === "reserved").length,
  };

  const handleTableClick = (table: Table) => {
    setSelectedTable(table);
    if (table.status === "available") {
      setShowOrderModal(true);
    }
  };

  const handleAddTable = () => {
    if (newTable.number) {
      const table: Table = {
        id: `table_${Date.now()}`,
        number: newTable.number,
        name: newTable.name || `Table ${newTable.number}`,
        capacity: newTable.capacity,
        section: newTable.section,
        status: "available",
        currentGuests: 0,
        orderId: null,
        serverName: null,
        occupiedSince: null,
        totalBill: 0,
      };
      setTables([...tables, table]);
      setNewTable({ number: "", capacity: 4, section: "indoor", name: "" });
      setShowAddModal(false);
    }
  };

  const handleSeatGuests = (tableId: string, guests: number) => {
    setTables(tables.map((t) =>
      t.id === tableId
        ? { ...t, status: "occupied" as TableStatus, currentGuests: guests, occupiedSince: new Date().toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" }) }
        : t
    ));
    setShowOrderModal(false);
    setSelectedTable(null);
  };

  const handleClearTable = (tableId: string) => {
    setTables(tables.map((t) =>
      t.id === tableId
        ? { ...t, status: "cleaning" as TableStatus, currentGuests: 0, orderId: null, serverName: null, occupiedSince: null, totalBill: 0 }
        : t
    ));
    setSelectedTable(null);
  };

  const handleMarkClean = (tableId: string) => {
    setTables(tables.map((t) =>
      t.id === tableId
        ? { ...t, status: "available" as TableStatus }
        : t
    ));
    setSelectedTable(null);
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Table Management" rightContent={
        <button onClick={() => setShowAddModal(true)}>
          <Plus className="w-5 h-5" />
        </button>
      } />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-secondary rounded-xl p-2 text-center">
            <p className="text-lg font-bold">{stats.total}</p>
            <p className="text-[10px] text-muted-foreground">Total</p>
          </div>
          <div className="bg-success/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-success">{stats.available}</p>
            <p className="text-[10px] text-muted-foreground">Available</p>
          </div>
          <div className="bg-primary/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-primary">{stats.occupied}</p>
            <p className="text-[10px] text-muted-foreground">Occupied</p>
          </div>
          <div className="bg-warning/20 rounded-xl p-2 text-center">
            <p className="text-lg font-bold text-warning">{stats.reserved}</p>
            <p className="text-[10px] text-muted-foreground">Reserved</p>
          </div>
        </div>

        {/* Section Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedSection(null)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
              !selectedSection ? "gradient-card text-white" : "bg-secondary"
            )}
          >
            All Sections
          </button>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setSelectedSection(section.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                selectedSection === section.id ? "gradient-card text-white" : "bg-secondary"
              )}
            >
              {section.icon} {section.name}
            </button>
          ))}
        </div>

        {/* Floor Plan Grid */}
        <div className="grid grid-cols-3 gap-3">
          {filteredTables.map((table) => (
            <button
              key={table.id}
              onClick={() => handleTableClick(table)}
              className={cn(
                "aspect-square rounded-xl p-3 flex flex-col items-center justify-center relative transition-all",
                "border-2",
                getStatusColor(table.status)
              )}
            >
              {/* Status indicator */}
              <div className={cn(
                "absolute top-2 right-2 w-2 h-2 rounded-full",
                getStatusBgColor(table.status)
              )} />

              {/* Table number */}
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-1",
                getStatusBgColor(table.status),
                table.status === "occupied" || table.status === "reserved" ? "text-white" : ""
              )}>
                {table.number}
              </div>

              <p className="text-xs font-medium">{table.name}</p>

              {table.status === "occupied" && (
                <>
                  <div className="flex items-center gap-1 mt-1">
                    <Users className="w-3 h-3" />
                    <span className="text-[10px]">{table.currentGuests}/{table.capacity}</span>
                  </div>
                  <p className="text-[10px] mt-1 font-medium">{formatCurrency(table.totalBill)}</p>
                </>
              )}

              {table.status === "available" && (
                <p className="text-[10px] text-muted-foreground mt-1">
                  Seats {table.capacity}
                </p>
              )}

              {table.status === "reserved" && (
                <p className="text-[10px] mt-1">Reserved</p>
              )}

              {table.status === "cleaning" && (
                <p className="text-[10px] mt-1">Cleaning</p>
              )}
            </button>
          ))}
        </div>

        {/* Active Orders */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Active Orders</h3>
          {tables.filter((t) => t.status === "occupied").map((table) => (
            <div key={table.id} className="bg-secondary rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-bold",
                    "bg-primary text-white"
                  )}>
                    {table.number}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{table.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{table.currentGuests} guests</span>
                      <span>•</span>
                      <span>{table.serverName}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">{formatCurrency(table.totalBill)}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{table.occupiedSince}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Table Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add New Table</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Table Number</label>
                  <Input
                    value={newTable.number}
                    onChange={(e) => setNewTable({ ...newTable, number: e.target.value })}
                    placeholder="T7"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Capacity</label>
                  <Input
                    type="number"
                    value={newTable.capacity}
                    onChange={(e) => setNewTable({ ...newTable, capacity: parseInt(e.target.value) || 1 })}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Name (optional)</label>
                <Input
                  value={newTable.name}
                  onChange={(e) => setNewTable({ ...newTable, name: e.target.value })}
                  placeholder="Window Seat"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Section</label>
                <div className="grid grid-cols-4 gap-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setNewTable({ ...newTable, section: section.id })}
                      className={cn(
                        "p-2 rounded-lg text-xs text-center transition-all",
                        newTable.section === section.id ? "bg-primary text-white" : "bg-secondary"
                      )}
                    >
                      {section.icon}
                      <p className="mt-0.5">{section.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full gradient-card h-11" onClick={handleAddTable} disabled={!newTable.number}>
                Add Table
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Order Modal */}
      {showOrderModal && selectedTable && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Seat Guests - {selectedTable.name}</h3>
              <Button variant="ghost" size="icon" onClick={() => { setShowOrderModal(false); setSelectedTable(null); }}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">How many guests?</p>
              <div className="flex justify-center gap-2">
                {[2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleSeatGuests(selectedTable.id, num)}
                    className={cn(
                      "w-10 h-10 rounded-full font-bold transition-all",
                      num <= selectedTable.capacity ? "bg-primary text-white" : "bg-secondary text-muted-foreground"
                    )}
                    disabled={num > selectedTable.capacity}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <p className="text-xs text-center text-muted-foreground">
                Max capacity: {selectedTable.capacity}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Table Detail Modal */}
      {selectedTable && !showOrderModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{selectedTable.name}</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelectedTable(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className={cn(
                "p-4 rounded-xl text-center",
                getStatusColor(selectedTable.status)
              )}>
                <div className={cn(
                  "w-16 h-16 rounded-full mx-auto flex items-center justify-center font-bold text-2xl mb-2",
                  getStatusBgColor(selectedTable.status),
                  selectedTable.status !== "available" ? "text-white" : ""
                )}>
                  {selectedTable.number}
                </div>
                <p className="font-medium capitalize">{selectedTable.status}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Section: {sections.find((s) => s.id === selectedTable.section)?.name}
                </p>
              </div>

              {selectedTable.status === "occupied" && (
                <>
                  <div className="bg-secondary rounded-xl p-3 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Guests</span>
                      <span className="font-medium">{selectedTable.currentGuests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Server</span>
                      <span className="font-medium">{selectedTable.serverName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Bill</span>
                      <span className="font-bold">{formatCurrency(selectedTable.totalBill)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Since</span>
                      <span>{selectedTable.occupiedSince}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-11">
                      View Order
                    </Button>
                    <Button className="h-11 gradient-card">
                      Add Items
                    </Button>
                  </div>

                  <Button variant="outline" className="w-full h-11 text-red-500" onClick={() => handleClearTable(selectedTable.id)}>
                    Clear Table
                  </Button>
                </>
              )}

              {selectedTable.status === "cleaning" && (
                <Button className="w-full gradient-card h-11" onClick={() => handleMarkClean(selectedTable.id)}>
                  <Check className="w-4 h-4 mr-2" />
                  Mark as Clean
                </Button>
              )}

              {selectedTable.status === "available" && (
                <Button className="w-full gradient-card h-11" onClick={() => setShowOrderModal(true)}>
                  Seat Guests
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
