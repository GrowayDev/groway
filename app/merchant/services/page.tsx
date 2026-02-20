"use client";

import { useState } from "react";
import {
  Package, Clock, Users, Percent, Plus, ChevronRight,
  Edit, Trash2, Check, X, Star, Gift
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Service {
  id: string;
  name: string;
  category: string;
  duration: number;
  price: number;
  description: string;
  staff: string[];
  active: boolean;
}

interface ServicePackage {
  id: string;
  name: string;
  description: string;
  services: { name: string; quantity: number }[];
  originalPrice: number;
  packagePrice: number;
  validityDays: number;
  totalSessions: number;
  active: boolean;
  sold: number;
}

const mockServices: Service[] = [
  { id: "1", name: "Deep Tissue Massage", category: "Massage", duration: 60, price: 450, description: "Intensive massage targeting deep muscle layers", staff: ["Jane Smith", "Tom Wilson"], active: true },
  { id: "2", name: "Sports Massage", category: "Massage", duration: 60, price: 400, description: "Pre/post workout massage for athletes", staff: ["Tom Wilson"], active: true },
  { id: "3", name: "Hot Stone Massage", category: "Massage", duration: 90, price: 650, description: "Relaxing massage with heated stones", staff: ["Jane Smith"], active: true },
  { id: "4", name: "Facial Treatment", category: "Beauty", duration: 60, price: 550, description: "Deep cleansing and nourishing facial", staff: ["Sarah Lee"], active: true },
  { id: "5", name: "Haircut & Styling", category: "Hair", duration: 45, price: 280, description: "Professional cut and style", staff: ["Mike Johnson"], active: true },
  { id: "6", name: "Manicure & Pedicure", category: "Nails", duration: 90, price: 380, description: "Complete nail care treatment", staff: ["Sarah Lee"], active: true },
  { id: "7", name: "Beard Trim", category: "Hair", duration: 20, price: 120, description: "Professional beard shaping", staff: ["Mike Johnson"], active: true },
];

const mockPackages: ServicePackage[] = [
  {
    id: "1",
    name: "Relaxation Package",
    description: "Complete relaxation experience",
    services: [
      { name: "Hot Stone Massage", quantity: 2 },
      { name: "Facial Treatment", quantity: 1 },
    ],
    originalPrice: 1850,
    packagePrice: 1499,
    validityDays: 60,
    totalSessions: 3,
    active: true,
    sold: 24,
  },
  {
    id: "2",
    name: "Monthly Wellness",
    description: "Regular wellness routine",
    services: [
      { name: "Deep Tissue Massage", quantity: 4 },
    ],
    originalPrice: 1800,
    packagePrice: 1499,
    validityDays: 30,
    totalSessions: 4,
    active: true,
    sold: 56,
  },
  {
    id: "3",
    name: "Beauty Bundle",
    description: "Complete beauty package",
    services: [
      { name: "Facial Treatment", quantity: 2 },
      { name: "Manicure & Pedicure", quantity: 2 },
    ],
    originalPrice: 1860,
    packagePrice: 1499,
    validityDays: 45,
    totalSessions: 4,
    active: true,
    sold: 38,
  },
];

const categories = ["All", "Massage", "Beauty", "Hair", "Nails"];

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [packages, setPackages] = useState<ServicePackage[]>(mockPackages);
  const [selectedTab, setSelectedTab] = useState<"services" | "packages">("services");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<Service | ServicePackage | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredServices = selectedCategory === "All"
    ? services
    : services.filter((s) => s.category === selectedCategory);

  const totalServices = services.filter((s) => s.active).length;
  const totalPackages = packages.filter((p) => p.active).length;

  return (
    <PageLayout mode="merchant">
      <Header showBack title="Services & Packages" rightContent={
        <button onClick={() => setShowAddModal(true)}>
          <Plus className="w-5 h-5" />
        </button>
      } />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{totalServices}</p>
            <p className="text-xs text-muted-foreground">Active Services</p>
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{totalPackages}</p>
            <p className="text-xs text-muted-foreground">Packages</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-secondary rounded-xl">
          <button
            onClick={() => setSelectedTab("services")}
            className={cn(
              "flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all",
              selectedTab === "services" ? "bg-background shadow-sm" : "text-muted-foreground"
            )}
          >
            Services
          </button>
          <button
            onClick={() => setSelectedTab("packages")}
            className={cn(
              "flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all",
              selectedTab === "packages" ? "bg-background shadow-sm" : "text-muted-foreground"
            )}
          >
            Packages
          </button>
        </div>

        {/* Services Tab */}
        {selectedTab === "services" && (
          <div className="space-y-3">
            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                    selectedCategory === category ? "gradient-card text-white" : "bg-secondary"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Services List */}
            <div className="space-y-2">
              {filteredServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedItem(service)}
                  className="w-full bg-secondary rounded-xl p-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm">{service.name}</p>
                        {!service.active && (
                          <span className="text-[10px] bg-muted/20 text-muted-foreground px-1.5 py-0.5 rounded">
                            Inactive
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{service.category} • {service.duration} min</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(service.price)}</p>
                      <p className="text-[10px] text-muted-foreground">{service.staff.length} staff</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Packages Tab */}
        {selectedTab === "packages" && (
          <div className="space-y-3">
            {/* Package Stats */}
            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Package Revenue</span>
                <Gift className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold">{formatCurrency(packages.reduce((sum, p) => sum + p.sold * p.packagePrice, 0))}</p>
              <p className="text-xs opacity-80">{packages.reduce((sum, p) => sum + p.sold, 0)} packages sold</p>
            </div>

            {/* Package List */}
            <div className="space-y-3">
              {packages.map((pkg) => {
                const savings = pkg.originalPrice - pkg.packagePrice;
                const savingsPercent = Math.round((savings / pkg.originalPrice) * 100);
                
                return (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedItem(pkg)}
                    className="w-full bg-secondary rounded-xl p-4 text-left"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">{pkg.name}</p>
                        <p className="text-xs text-muted-foreground">{pkg.description}</p>
                      </div>
                      <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded">
                        Save {savingsPercent}%
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {pkg.services.map((s, idx) => (
                        <span key={idx} className="text-[10px] bg-tertiary px-2 py-0.5 rounded">
                          {s.quantity}x {s.name}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-muted-foreground line-through">{formatCurrency(pkg.originalPrice)}</span>
                        <span className="text-lg font-bold ml-2">{formatCurrency(pkg.packagePrice)}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">{pkg.validityDays} days validity</p>
                        <p className="text-xs text-success">{pkg.sold} sold</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      {selectedItem && "duration" in selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{selectedItem.name}</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedItem(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className="bg-secondary rounded-xl p-4 text-center">
                <p className="text-3xl font-bold">{formatCurrency(selectedItem.price)}</p>
                <p className="text-sm text-muted-foreground">{selectedItem.duration} minutes</p>
              </div>

              <div className="bg-secondary rounded-xl p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span>{selectedItem.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span>{selectedItem.duration} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className={selectedItem.active ? "text-success" : "text-muted-foreground"}>
                    {selectedItem.active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium mb-2">Assigned Staff</p>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.staff.map((name) => (
                    <span key={name} className="text-xs bg-tertiary px-2 py-1 rounded-full">
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="h-11">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" className="h-11">
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Package Detail Modal */}
      {selectedItem && "totalSessions" in selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{selectedItem.name}</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedItem(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white text-center">
                <p className="text-3xl font-bold">{formatCurrency(selectedItem.packagePrice)}</p>
                <p className="text-sm opacity-80 line-through">{formatCurrency(selectedItem.originalPrice)}</p>
                <p className="text-xs mt-1 opacity-80">{selectedItem.totalSessions} sessions • {selectedItem.validityDays} days</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium">Included Services</p>
                {selectedItem.services.map((s, idx) => (
                  <div key={idx} className="bg-secondary rounded-xl p-3 flex items-center justify-between">
                    <span>{s.name}</span>
                    <span className="font-bold">{s.quantity}x</span>
                  </div>
                ))}
              </div>

              <div className="bg-secondary rounded-xl p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Sold</span>
                  <span className="font-bold">{selectedItem.sold}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-bold">{formatCurrency(selectedItem.sold * selectedItem.packagePrice)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="h-11">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" className="h-11">
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Add New Service</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Service Name</label>
                <Input placeholder="e.g., Deep Tissue Massage" className="h-10" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Duration (min)</label>
                  <Input type="number" placeholder="60" className="h-10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Price (R)</label>
                  <Input type="number" placeholder="450" className="h-10" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">Category</label>
                <select className="w-full h-10 bg-secondary rounded-xl px-3 text-sm">
                  <option>Massage</option>
                  <option>Beauty</option>
                  <option>Hair</option>
                  <option>Nails</option>
                </select>
              </div>

              <Button className="w-full gradient-card h-11" onClick={() => setShowAddModal(false)}>
                Add Service
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
