"use client";

import { useState } from "react";
import {
  Store, Utensils, ShoppingBag, Sparkles, Building,
  ChevronRight, ChevronLeft, Check, ArrowRight
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { industryTemplates, BusinessType, getBusinessTypeColor } from "@/contexts/VerticalContext";
import { cn } from "@/lib/utils";

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
}

const steps: OnboardingStep[] = [
  { id: 1, title: "Business Type", description: "What type of business do you run?" },
  { id: 2, title: "Industry", description: "Select your specific industry" },
  { id: 3, title: "Features", description: "Choose features to enable" },
  { id: 4, title: "Setup", description: "Configure your workspace" },
];

const businessTypes: { type: BusinessType; icon: React.ElementType; name: string; description: string }[] = [
  { type: "retail", icon: Store, name: "Retail", description: "Clothing, electronics, general stores" },
  { type: "restaurant", icon: Utensils, name: "Restaurant", description: "Restaurants, cafes, takeaways" },
  { type: "grocery", icon: ShoppingBag, name: "Grocery", description: "Supermarkets, fresh produce, butcheries" },
  { type: "services", icon: Sparkles, name: "Services", description: "Salons, spas, professional services" },
];

const getBusinessTypeIcon = (type: BusinessType): string => {
  const icons: Record<BusinessType, string> = {
    retail: "🏪",
    restaurant: "🍽️",
    grocery: "🛒",
    services: "💆",
    mixed: "🏢",
  };
  return icons[type];
};

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedBusinessType, setSelectedBusinessType] = useState<BusinessType | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>({});
  const [completed, setCompleted] = useState(false);

  const filteredTemplates = industryTemplates.filter((t) => t.businessType === selectedBusinessType);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      saveConfiguration();
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const saveConfiguration = () => {
    const template = industryTemplates.find((t) => t.id === selectedTemplate);
    const config = {
      merchantId: "demo_merchant",
      businessName: "My Business",
      businessType: selectedBusinessType || "retail",
      subVertical: selectedTemplate || "",
      features: { ...template?.features, ...selectedFeatures },
      onboardingCompleted: true,
    };
    localStorage.setItem("groway_vertical_config", JSON.stringify(config));
  };

  const toggleFeature = (featureName: string) => {
    setSelectedFeatures((prev) => ({
      ...prev,
      [featureName]: !prev[featureName],
    }));
  };

  if (completed) {
    return (
      <PageLayout mode="merchant">
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold mb-2">You're All Set!</h1>
            <p className="text-muted-foreground mb-6">
              Your business has been configured. You can change these settings anytime from the More menu.
            </p>
            <Button className="w-full gradient-card h-12" onClick={() => window.location.href = "/merchant"}>
              Go to Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout mode="merchant" hideNav>
      <Header title="Setup Your Business" />

      <div className="py-4 px-4 space-y-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                  currentStep >= step.id
                    ? "gradient-card text-white"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-8 h-0.5 mx-1",
                    currentStep > step.id ? "bg-primary" : "bg-secondary"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Current Step Title */}
        <div className="text-center">
          <h2 className="text-xl font-bold">{steps[currentStep - 1].title}</h2>
          <p className="text-sm text-muted-foreground">{steps[currentStep - 1].description}</p>
        </div>

        {/* Step 1: Business Type */}
        {currentStep === 1 && (
          <div className="space-y-3">
            {businessTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.type}
                  onClick={() => {
                    setSelectedBusinessType(type.type);
                    setSelectedTemplate(null);
                  }}
                  className={cn(
                    "w-full p-4 rounded-xl flex items-center gap-4 transition-all",
                    selectedBusinessType === type.type
                      ? "bg-primary/20 border-2 border-primary"
                      : "bg-secondary border-2 border-transparent"
                  )}
                >
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center",
                    getBusinessTypeColor(type.type)
                  )}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold">{type.name}</p>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center",
                    selectedBusinessType === type.type ? "bg-primary" : "bg-tertiary"
                  )}>
                    {selectedBusinessType === type.type && <Check className="w-4 h-4 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: Industry Template */}
        {currentStep === 2 && (
          <div className="space-y-3">
            {filteredTemplates.length > 0 ? (
              filteredTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={cn(
                    "w-full p-4 rounded-xl flex items-center gap-4 transition-all",
                    selectedTemplate === template.id
                      ? "bg-primary/20 border-2 border-primary"
                      : "bg-secondary border-2 border-transparent"
                  )}
                >
                  <div className="w-14 h-14 rounded-xl bg-tertiary flex items-center justify-center text-2xl">
                    {template.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold">{template.name}</p>
                    <p className="text-sm text-muted-foreground">{template.description}</p>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center",
                    selectedTemplate === template.id ? "bg-primary" : "bg-tertiary"
                  )}>
                    {selectedTemplate === template.id && <Check className="w-4 h-4 text-white" />}
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Please select a business type first</p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Features */}
        {currentStep === 3 && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground text-center mb-4">
              Enable additional features for your business
            </p>
            {[
              { id: "table_management", name: "Table Management", icon: "🪑", desc: "Track tables and sections" },
              { id: "kitchen_orders", name: "Kitchen Orders (KOT)", icon: "👨‍🍳", desc: "Send orders to kitchen" },
              { id: "appointment_booking", name: "Appointment Booking", icon: "📅", desc: "Accept online bookings" },
              { id: "staff_scheduling", name: "Staff Scheduling", icon: "👥", desc: "Manage staff shifts" },
              { id: "weight_based_billing", name: "Weight-Based Billing", icon: "⚖️", desc: "Sell by weight" },
              { id: "expiry_tracking", name: "Expiry Tracking", icon: "📊", desc: "Track product freshness" },
              { id: "loyalty_program", name: "Loyalty Program", icon: "⭐", desc: "Reward customers" },
              { id: "split_billing", name: "Split Billing", icon: "💳", desc: "Split payments" },
            ].map((feature) => {
              const template = industryTemplates.find((t) => t.id === selectedTemplate);
              const isEnabled = template?.features[feature.id] || selectedFeatures[feature.id];
              
              return (
                <button
                  key={feature.id}
                  onClick={() => toggleFeature(feature.id)}
                  className={cn(
                    "w-full p-3 rounded-xl flex items-center gap-3 transition-all",
                    isEnabled ? "bg-primary/20" : "bg-secondary"
                  )}
                >
                  <span className="text-xl">{feature.icon}</span>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-sm">{feature.name}</p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                  <div className={cn(
                    "w-10 h-6 rounded-full transition-all relative",
                    isEnabled ? "bg-primary" : "bg-tertiary"
                  )}>
                    <div className={cn(
                      "w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all",
                      isEnabled ? "right-0.5" : "left-0.5"
                    )} />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 4: Setup Confirmation */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="bg-secondary rounded-xl p-4">
              <h3 className="font-semibold mb-3">Configuration Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Business Type</span>
                  <span className="font-medium flex items-center gap-2">
                    {getBusinessTypeIcon(selectedBusinessType || "retail")}
                    {selectedBusinessType?.charAt(0).toUpperCase()}{selectedBusinessType?.slice(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Industry</span>
                  <span className="font-medium">
                    {industryTemplates.find((t) => t.id === selectedTemplate)?.name || "General"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Features</span>
                  <span className="font-medium">
                    {Object.values({ 
                      ...industryTemplates.find((t) => t.id === selectedTemplate)?.features, 
                      ...selectedFeatures 
                    }).filter(Boolean).length} enabled
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-tertiary rounded-xl p-4">
              <p className="text-xs text-muted-foreground">
                You can change these settings anytime from Settings → Business Profile
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 pt-4">
          {currentStep > 1 && (
            <Button variant="outline" className="flex-1 h-12" onClick={handleBack}>
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          )}
          <Button
            className={cn("h-12 gradient-card", currentStep === 1 ? "w-full" : "flex-1")}
            onClick={handleNext}
            disabled={
              (currentStep === 1 && !selectedBusinessType) ||
              (currentStep === 2 && !selectedTemplate)
            }
          >
            {currentStep === 4 ? "Complete Setup" : "Continue"}
            {currentStep !== 4 && <ChevronRight className="w-4 h-4 ml-1" />}
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
