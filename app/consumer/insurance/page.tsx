"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  Car,
  Home,
  Heart,
  Smartphone,
  Shield,
  Users,
  ChevronRight,
  CheckCircle,
  Star,
  Search,
  SlidersHorizontal,
  Clock,
  Phone,
  FileText,
  Download,
  AlertTriangle,
  Plane,
  PawPrint,
  Briefcase,
  Activity,
  Building,
  HeartPulse,
  X,
  ArrowUpDown,
  Filter,
  CreditCard,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

// Types
interface Insurer {
  id: string;
  name: string;
  logo: string;
  rating: number;
  monthlyPremium: number;
  coverageAmount: number;
  features: string[];
  popular?: boolean;
  recommended?: boolean;
}

interface Category {
  id: string;
  icon: any;
  label: string;
  description: string;
  color: string;
  insurers: Insurer[];
  subCategories?: { id: string; label: string; insurers: Insurer[] }[];
}

// Insurance Categories with full data
const insuranceCategories: Category[] = [
  {
    id: "car",
    icon: Car,
    label: "Car Insurance",
    description: "Comprehensive, third party, theft",
    color: "#3B82F6",
    insurers: [
      { id: "c1", name: "Discovery Insure", logo: "D", rating: 4.8, monthlyPremium: 450, coverageAmount: 500000, features: ["Vitality drive rewards", "No claim bonus up to 50%", "24/7 roadside assistance"], popular: true },
      { id: "c2", name: "Outsurance", logo: "O", rating: 4.6, monthlyPremium: 380, coverageAmount: 450000, features: ["Fixed excess", "Free towing up to 50km", "Hail damage cover"] },
      { id: "c3", name: "MiWay", logo: "M", rating: 4.5, monthlyPremium: 320, coverageAmount: 400000, features: ["Low excess options", "Cash back bonus", "App-based claims"], popular: true },
      { id: "c4", name: "Old Mutual", logo: "OM", rating: 4.7, monthlyPremium: 420, coverageAmount: 480000, features: ["Green driving discount", "Tracker included", "Reward points"] },
      { id: "c5", name: "Hollard", logo: "H", rating: 4.4, monthlyPremium: 299, coverageAmount: 350000, features: ["Pay as you drive", "Quick claims process", "Flexible cover options"] },
      { id: "c6", name: "King Price", logo: "KP", rating: 4.3, monthlyPremium: 280, coverageAmount: 320000, features: ["Decreasing premium", "Royal service", "Multiple car discount"] },
      { id: "c7", name: "Budget Insurance", logo: "B", rating: 4.2, monthlyPremium: 250, coverageAmount: 300000, features: ["Budget-friendly", "Essential cover", "Quick setup"] },
      { id: "c8", name: "Auto & General", logo: "AG", rating: 4.4, monthlyPremium: 340, coverageAmount: 420000, features: ["Comprehensive cover", "Car hire included", "Windscreen cover"] },
      { id: "c9", name: "Santam", logo: "S", rating: 4.7, monthlyPremium: 480, coverageAmount: 550000, features: ["Insurance leader", "Quick settlement", "Extended cover"], recommended: true },
      { id: "c10", name: "Virseker", logo: "V", rating: 4.1, monthlyPremium: 270, coverageAmount: 280000, features: ["Afrikaans support", "Local expertise", "Community focus"] },
    ],
  },
  {
    id: "home",
    icon: Home,
    label: "Home Insurance",
    description: "Buildings + Contents cover",
    color: "#10B981",
    insurers: [
      { id: "h1", name: "Discovery Insure", logo: "D", rating: 4.7, monthlyPremium: 280, coverageAmount: 2000000, features: ["Home & contents", "Emergency assist", "No claim bonus"], popular: true },
      { id: "h2", name: "Outsurance", logo: "O", rating: 4.6, monthlyPremium: 250, coverageAmount: 1800000, features: ["Buildings cover", "Geyser cover", "Fixed excess"] },
      { id: "h3", name: "Hollard", logo: "H", rating: 4.5, monthlyPremium: 220, coverageAmount: 1500000, features: ["All-risk items", "Liability cover", "Quick claims"] },
      { id: "h4", name: "Santam", logo: "S", rating: 4.8, monthlyPremium: 320, coverageAmount: 2500000, features: ["Comprehensive cover", "Subsidence cover", "Alternative accommodation"], recommended: true },
      { id: "h5", name: "Old Mutual", logo: "OM", rating: 4.6, monthlyPremium: 270, coverageAmount: 1900000, features: ["Home loan linked", "Contents included", "Worldwide cover"] },
      { id: "h6", name: "King Price", logo: "KP", rating: 4.3, monthlyPremium: 200, coverageAmount: 1400000, features: ["Decreasing premium", "Building & contents", "Domestic workers"] },
      { id: "h7", name: "Budget Insurance", logo: "B", rating: 4.2, monthlyPremium: 180, coverageAmount: 1200000, features: ["Essential cover", "Affordable rates", "Quick setup"] },
      { id: "h8", name: "Virseker", logo: "V", rating: 4.1, monthlyPremium: 190, coverageAmount: 1300000, features: ["Local expertise", "Community focus", "Afrikaans support"] },
      { id: "h9", name: "SA Home Loans", logo: "SAH", rating: 4.4, monthlyPremium: 240, coverageAmount: 1700000, features: ["Home loan linked", "Flexible terms", "Online management"] },
      { id: "h10", name: "Auto & General", logo: "AG", rating: 4.3, monthlyPremium: 230, coverageAmount: 1600000, features: ["Building protection", "Contents cover", "Liability included"] },
    ],
  },
  {
    id: "life",
    icon: Heart,
    label: "Life Insurance",
    description: "Term, whole life, disability",
    color: "#EF4444",
    insurers: [
      { id: "l1", name: "Old Mutual", logo: "OM", rating: 4.8, monthlyPremium: 150, coverageAmount: 10000000, features: ["Up to R10M cover", "Disability included", "Accelerated death benefit"], popular: true },
      { id: "l2", name: "Discovery Life", logo: "D", rating: 4.9, monthlyPremium: 180, coverageAmount: 12000000, features: ["Vitality integration", "Payor benefit", "Global cover"], recommended: true },
      { id: "l3", name: "Sanlam", logo: "S", rating: 4.7, monthlyPremium: 130, coverageAmount: 8000000, features: ["Flexible terms", "Premium holiday", "Child cover"] },
      { id: "l4", name: "Liberty", logo: "L", rating: 4.6, monthlyPremium: 145, coverageAmount: 9000000, features: ["Living benefits", "Premium waiver", "Loyalty rewards"] },
      { id: "l5", name: "Momentum", logo: "M", rating: 4.7, monthlyPremium: 160, coverageAmount: 11000000, features: ["Health returns", "Flexible premiums", "Savings component"] },
      { id: "l6", name: "BrightRock", logo: "BR", rating: 4.5, monthlyPremium: 140, coverageAmount: 7500000, features: ["Needs-matched", "Flexible cover", "Life changes support"] },
      { id: "l7", name: "Allan Gray", logo: "AG", rating: 4.6, monthlyPremium: 170, coverageAmount: 10000000, features: ["Investment linked", "Long-term value", "Professional advice"] },
      { id: "l8", name: "1Life", logo: "1L", rating: 4.4, monthlyPremium: 120, coverageAmount: 6000000, features: ["No medical exams", "Quick approval", "Online application"], popular: true },
      { id: "l9", name: "Capitec Life", logo: "C", rating: 4.3, monthlyPremium: 100, coverageAmount: 5000000, features: ["Affordable rates", "Simple process", "Bank integration"] },
      { id: "l10", name: "Standard Bank Life", logo: "SB", rating: 4.5, monthlyPremium: 155, coverageAmount: 8500000, features: ["Bank integration", "Flexible terms", "Multi-product discount"] },
    ],
  },
  {
    id: "device",
    icon: Smartphone,
    label: "Device Insurance",
    description: "Phones, laptops, electronics",
    color: "#8B5CF6",
    insurers: [
      { id: "d1", name: "Loveit Coverit", logo: "L", rating: 4.3, monthlyPremium: 49, coverageAmount: 25000, features: ["All devices", "Accidental damage", "Theft cover"] },
      { id: "d2", name: "Vodacom Insurance", logo: "V", rating: 4.5, monthlyPremium: 69, coverageAmount: 30000, features: ["Network deals", "Quick replacement", "Screen repair"], popular: true },
      { id: "d3", name: "MTN Insurance", logo: "M", rating: 4.4, monthlyPremium: 65, coverageAmount: 28000, features: ["New devices", "Liquid damage", "Global cover"] },
      { id: "d4", name: "Cell C Insurance", logo: "C", rating: 4.2, monthlyPremium: 55, coverageAmount: 22000, features: ["Affordable", "Quick claims", "Network deals"] },
      { id: "d5", name: "FNB Insurance", logo: "FNB", rating: 4.5, monthlyPremium: 75, coverageAmount: 35000, features: ["eBucks rewards", "Quick claims", "Family cover"], recommended: true },
      { id: "d6", name: "Telkom Insurance", logo: "T", rating: 4.1, monthlyPremium: 50, coverageAmount: 20000, features: ["Budget option", "Quick setup", "Basic cover"] },
      { id: "d7", name: "Geeks Insurance", logo: "G", rating: 4.4, monthlyPremium: 60, coverageAmount: 27000, features: ["Tech focused", "Repair network", "Data recovery"] },
      { id: "d8", name: "RCS Insurance", logo: "RCS", rating: 4.2, monthlyPremium: 58, coverageAmount: 24000, features: ["Card linked", "Easy claims", "Multiple devices"] },
      { id: "d9", name: "Hollard Device", logo: "H", rating: 4.3, monthlyPremium: 52, coverageAmount: 23000, features: ["Comprehensive", "Quick repair", "Theft cover"] },
      { id: "d10", name: "King Price Tech", logo: "KP", rating: 4.0, monthlyPremium: 45, coverageAmount: 18000, features: ["Decreasing premium", "Multi-device", "Affordable"] },
    ],
  },
  {
    id: "funeral",
    icon: Users,
    label: "Funeral Cover",
    description: "Family & individual plans",
    color: "#6B7280",
    insurers: [
      { id: "f1", name: "Hollard Funeral", logo: "H", rating: 4.5, monthlyPremium: 45, coverageAmount: 50000, features: ["Up to R50,000", "Family cover", "Immediate cover"] },
      { id: "f2", name: "Old Mutual", logo: "OM", rating: 4.7, monthlyPremium: 55, coverageAmount: 100000, features: ["Up to R100,000", "Extended family", "Cash payout"], popular: true },
      { id: "f3", name: "Sanlam Funeral", logo: "S", rating: 4.6, monthlyPremium: 50, coverageAmount: 75000, features: ["Up to R75,000", "Grocery benefit", "Tombstone"] },
      { id: "f4", name: "Doves Funeral", logo: "DV", rating: 4.4, monthlyPremium: 40, coverageAmount: 40000, features: ["Up to R40,000", "Policy loan", "No waiting period"] },
      { id: "f5", name: "AVBOB", logo: "AV", rating: 4.5, monthlyPremium: 48, coverageAmount: 60000, features: ["Up to R60,000", "Funeral services", "Family plan"], recommended: true },
      { id: "f6", name: "Metropolitan", logo: "M", rating: 4.4, monthlyPremium: 52, coverageAmount: 70000, features: ["Family protection", "Cash benefit", "Quick payout"] },
      { id: "f7", name: "Momentum Funeral", logo: "MO", rating: 4.5, monthlyPremium: 58, coverageAmount: 80000, features: ["Multi-cover", "Accelerated benefit", "Family discount"] },
      { id: "f8", name: "1Life Funeral", logo: "1L", rating: 4.3, monthlyPremium: 35, coverageAmount: 35000, features: ["No medical exams", "Quick activation", "Affordable"] },
      { id: "f9", name: "African Bank", logo: "AB", rating: 4.2, monthlyPremium: 38, coverageAmount: 38000, features: ["Simple cover", "Family option", "No waiting"] },
      { id: "f10", name: "Capitec Funeral", logo: "C", rating: 4.3, monthlyPremium: 42, coverageAmount: 45000, features: ["Bank integration", "Easy claims", "Family cover"] },
    ],
  },
  {
    id: "health",
    icon: Shield,
    label: "Health Insurance",
    description: "Medical aid & gap cover",
    color: "#F59E0B",
    insurers: [
      { id: "md1", name: "Discovery Health", logo: "D", rating: 4.9, monthlyPremium: 2500, coverageAmount: 1000000, features: ["Full medical aid", "Vitality rewards", "Global cover"], popular: true, recommended: true },
      { id: "md2", name: "Momentum Health", logo: "M", rating: 4.7, monthlyPremium: 2200, coverageAmount: 900000, features: ["Health returns", "Savings option", "Family plans"] },
      { id: "md3", name: "Bonitas", logo: "B", rating: 4.6, monthlyPremium: 1800, coverageAmount: 750000, features: ["Affordable options", "Day-to-day cover", "Network options"], popular: true },
      { id: "md4", name: "Fedhealth", logo: "F", rating: 4.5, monthlyPremium: 1900, coverageAmount: 800000, features: ["Flexibility", "Savings boost", "Family rates"] },
      { id: "md5", name: "Medihelp", logo: "MH", rating: 4.5, monthlyPremium: 1700, coverageAmount: 700000, features: ["Multiple plans", "Good value", "Student option"] },
      { id: "mi1", name: "KeyHealth", logo: "KH", rating: 4.4, monthlyPremium: 899, coverageAmount: 300000, features: ["Budget friendly", "Essential cover", "GP network"] },
      { id: "mi2", name: "Ambledown", logo: "A", rating: 4.3, monthlyPremium: 750, coverageAmount: 250000, features: ["Low cost", "Hospital plan", "Basic cover"] },
      { id: "mi3", name: "Fedhealth MyFed", logo: "F", rating: 4.4, monthlyPremium: 950, coverageAmount: 350000, features: ["Young adult plan", "Affordable", "Essential benefits"] },
      { id: "gc1", name: "Discovery Gap", logo: "D", rating: 4.8, monthlyPremium: 350, coverageAmount: 300000, features: ["300% cover", "Co-payments", "MRI/CT scans"] },
      { id: "gc2", name: "Sanlam Gap", logo: "S", rating: 4.6, monthlyPremium: 299, coverageAmount: 250000, features: ["400% cover", "Hospital cash", "Dental included"] },
    ],
    subCategories: [
      {
        id: "medical-aid",
        label: "Medical Aid Plans",
        insurers: [
          { id: "ma1", name: "Discovery Health", logo: "D", rating: 4.9, monthlyPremium: 2500, coverageAmount: 1000000, features: ["Comprehensive cover", "Vitality integration", "Global emergency"], popular: true, recommended: true },
          { id: "ma2", name: "Momentum Health", logo: "M", rating: 4.7, monthlyPremium: 2200, coverageAmount: 900000, features: ["Health returns", "Savings option", "Specialist cover"] },
          { id: "ma3", name: "Bonitas", logo: "B", rating: 4.6, monthlyPremium: 1800, coverageAmount: 750000, features: ["Affordable rates", "Day-to-day benefits", "Network plans"], popular: true },
          { id: "ma4", name: "Fedhealth", logo: "F", rating: 4.5, monthlyPremium: 1900, coverageAmount: 800000, features: ["Flexible plans", "Savings boost", "Family discounts"] },
          { id: "ma5", name: "Medihelp", logo: "MH", rating: 4.5, monthlyPremium: 1700, coverageAmount: 700000, features: ["Multiple options", "Good value", "Student rates"] },
          { id: "ma6", name: "Bestmed", logo: "BM", rating: 4.4, monthlyPremium: 1600, coverageAmount: 650000, features: ["Competitive rates", "Good network", "Preventive care"] },
          { id: "ma7", name: "Sizwe Medical", logo: "SZ", rating: 4.3, monthlyPremium: 1500, coverageAmount: 600000, features: ["Affordable", "Basic cover", "Local network"] },
          { id: "ma8", name: "Profmed", logo: "P", rating: 4.6, monthlyPremium: 2100, coverageAmount: 850000, features: ["Professionals", "High benefits", "Executive plans"] },
          { id: "ma9", name: "Resolution Health", logo: "RH", rating: 4.4, monthlyPremium: 1650, coverageAmount: 680000, features: ["Modern plans", "Tech-enabled", "Flexible"] },
          { id: "ma10", name: "Spectramed", logo: "SP", rating: 4.2, monthlyPremium: 1450, coverageAmount: 550000, features: ["Budget option", "Essential care", "Simple plans"] },
        ],
      },
      {
        id: "medical-insurance",
        label: "Medical Insurance",
        insurers: [
          { id: "mi1", name: "KeyHealth", logo: "KH", rating: 4.4, monthlyPremium: 899, coverageAmount: 300000, features: ["Budget friendly", "GP network", "Hospital cover"], popular: true },
          { id: "mi2", name: "Ambledown", logo: "A", rating: 4.3, monthlyPremium: 750, coverageAmount: 250000, features: ["Low cost option", "Basic hospital", "Emergency cover"] },
          { id: "mi3", name: "Fedhealth MyFed", logo: "F", rating: 4.4, monthlyPremium: 950, coverageAmount: 350000, features: ["Young adult plan", "Essential benefits", "Affordable"] },
          { id: "mi4", name: "Affinity Health", logo: "AH", rating: 4.2, monthlyPremium: 699, coverageAmount: 200000, features: ["Ultra affordable", "Hospital plan", "Basic cover"], popular: true },
          { id: "mi5", name: "Health4Me", logo: "H4M", rating: 4.3, monthlyPremium: 850, coverageAmount: 280000, features: ["Good value", "GP visits", "Basic dental"] },
          { id: "mi6", name: "OnePlan", logo: "OP", rating: 4.1, monthlyPremium: 620, coverageAmount: 180000, features: ["Cheapest option", "Emergency only", "Basic cover"] },
          { id: "mi7", name: "Clientele Health", logo: "CL", rating: 4.2, monthlyPremium: 780, coverageAmount: 230000, features: ["Simple plans", "Cash payouts", "Easy claims"] },
          { id: "mi8", name: "Momentum Multiply", logo: "MO", rating: 4.4, monthlyPremium: 920, coverageAmount: 320000, features: ["Rewards program", "Wellness bonus", "Family cover"] },
          { id: "mi9", name: "Unity Health", logo: "UH", rating: 4.0, monthlyPremium: 650, coverageAmount: 190000, features: ["Community focused", "Basic benefits", "Affordable"] },
          { id: "mi10", name: "Surecover", logo: "SC", rating: 4.1, monthlyPremium: 700, coverageAmount: 210000, features: ["No frills", "Essential cover", "Quick setup"] },
        ],
      },
      {
        id: "gap-cover",
        label: "Gap Cover",
        insurers: [
          { id: "gc1", name: "Discovery Gap", logo: "D", rating: 4.8, monthlyPremium: 350, coverageAmount: 300000, features: ["300% cover", "Co-payment cover", "MRI/CT scans"], popular: true, recommended: true },
          { id: "gc2", name: "Sanlam Gap", logo: "S", rating: 4.6, monthlyPremium: 299, coverageAmount: 250000, features: ["400% cover", "Hospital cash", "Dental included"] },
          { id: "gc3", name: "Stratum Gap", logo: "ST", rating: 4.5, monthlyPremium: 280, coverageAmount: 220000, features: ["500% cover", "No waiting period", "Family discount"] },
          { id: "gc4", name: "Momentum Gap", logo: "M", rating: 4.6, monthlyPremium: 320, coverageAmount: 280000, features: ["Comprehensive", "Health returns", "Quick payout"] },
          { id: "gc5", name: "Turnberry Gap", logo: "TB", rating: 4.4, monthlyPremium: 270, coverageAmount: 200000, features: ["Good value", "Flexible options", "Family plan"] },
          { id: "gc6", name: "Sirius Gap", logo: "SX", rating: 4.5, monthlyPremium: 310, coverageAmount: 260000, features: ["High cover", "Quick claims", "Online portal"] },
          { id: "gc7", name: "Afrocentric Gap", logo: "AF", rating: 4.3, monthlyPremium: 260, coverageAmount: 190000, features: ["Affordable", "Good support", "Family rates"] },
          { id: "gc8", name: "Liberty Gap", logo: "L", rating: 4.5, monthlyPremium: 330, coverageAmount: 270000, features: ["Trust coverage", "Comprehensive", "Loyalty rewards"] },
          { id: "gc9", name: "Camaf Gap", logo: "CA", rating: 4.4, monthlyPremium: 290, coverageAmount: 240000, features: ["Professional plan", "High limits", "Quick service"] },
          { id: "gc10", name: "Zestlife Gap", logo: "ZL", rating: 4.2, monthlyPremium: 250, coverageAmount: 180000, features: ["Budget option", "Basic gap", "Easy claims"] },
        ],
      },
    ],
  },
  {
    id: "pet",
    icon: PawPrint,
    label: "Pet Insurance",
    description: "Dogs, cats & exotic pets",
    color: "#EC4899",
    insurers: [
      { id: "p1", name: "OnePlan Pet", logo: "OP", rating: 4.4, monthlyPremium: 180, coverageAmount: 50000, features: ["Dogs & cats", "Accident cover", "Vet network"], popular: true },
      { id: "p2", name: "MediPet", logo: "MP", rating: 4.5, monthlyPremium: 220, coverageAmount: 60000, features: ["Comprehensive", "Illness cover", "Dental included"], recommended: true },
      { id: "p3", name: "PawPaw Insurance", logo: "PP", rating: 4.3, monthlyPremium: 160, coverageAmount: 45000, features: ["Affordable", "Quick claims", "Multi-pet discount"] },
      { id: "p4", name: " dotsure.co.za", logo: "DS", rating: 4.2, monthlyPremium: 150, coverageAmount: 40000, features: ["Online only", "Budget option", "Quick setup"] },
      { id: "p5", name: "Hollard Pet", logo: "H", rating: 4.4, monthlyPremium: 200, coverageAmount: 55000, features: ["Trusted insurer", "Wellness cover", "Third party"] },
      { id: "p6", name: "Kgabo Pet", logo: "KG", rating: 4.3, monthlyPremium: 170, coverageAmount: 48000, features: ["Local option", "Quick payouts", "Family pets"] },
      { id: "p7", name: "Budget Pet", logo: "BP", rating: 4.0, monthlyPremium: 120, coverageAmount: 30000, features: ["Cheapest", "Basic cover", "Emergency only"] },
      { id: "p8", name: "Telesure Pet", logo: "TS", rating: 4.2, monthlyPremium: 175, coverageAmount: 46000, features: ["24/7 helpline", "Multi-cover", "Online claims"] },
      { id: "p9", name: "Virseker Pet", logo: "V", rating: 4.1, monthlyPremium: 140, coverageAmount: 35000, features: ["Afrikaans support", "Local vet", "Community"] },
      { id: "p10", name: "First for Women Pet", logo: "FFW", rating: 4.3, monthlyPremium: 165, coverageAmount: 44000, features: ["Women focused", "Pet wellness", "Quick claims"] },
    ],
  },
  {
    id: "business",
    icon: Briefcase,
    label: "Business Insurance",
    description: "SME & corporate solutions",
    color: "#0EA5E9",
    insurers: [
      { id: "b1", name: "Santam Business", logo: "S", rating: 4.8, monthlyPremium: 850, coverageAmount: 5000000, features: ["Comprehensive", "Liability cover", "Stock cover"], recommended: true },
      { id: "b2", name: "Hollard Business", logo: "H", rating: 4.6, monthlyPremium: 720, coverageAmount: 4000000, features: ["SME focused", "Flexible cover", "Quick claims"] },
      { id: "b3", name: "Old Mutual Business", logo: "OM", rating: 4.5, monthlyPremium: 680, coverageAmount: 3500000, features: ["Multi-cover", "Key person", "Professional"] },
      { id: "b4", name: "Outsurance Business", logo: "O", rating: 4.6, monthlyPremium: 750, coverageAmount: 4200000, features: ["Fixed excess", "Equipment cover", "Interruption"] },
      { id: "b5", name: "Discovery Business", logo: "D", rating: 4.7, monthlyPremium: 900, coverageAmount: 6000000, features: ["Premium cover", "Vitality rewards", "Global"], popular: true },
      { id: "b6", name: "AIG South Africa", logo: "AIG", rating: 4.5, monthlyPremium: 800, coverageAmount: 4500000, features: ["International", "Large cover", "Specialist"] },
      { id: "b7", name: "Chubb Business", logo: "CH", rating: 4.6, monthlyPremium: 880, coverageAmount: 5500000, features: ["High-value", "Executive cover", "Premium service"] },
      { id: "b8", name: "Mutual & Federal", logo: "MF", rating: 4.4, monthlyPremium: 620, coverageAmount: 3000000, features: ["Established", "Good rates", "Local expertise"] },
      { id: "b9", name: "Auto & General Business", logo: "AG", rating: 4.3, monthlyPremium: 580, coverageAmount: 2800000, features: ["SME friendly", "Quick setup", "Affordable"] },
      { id: "b10", name: "Guardrisk", logo: "GR", rating: 4.5, monthlyPremium: 700, coverageAmount: 3800000, features: ["Alternative risk", "Customized", "Flexible"] },
    ],
  },
  {
    id: "travel",
    icon: Plane,
    label: "Travel Insurance",
    description: "Local & international trips",
    color: "#14B8A6",
    insurers: [
      { id: "t1", name: "Travel Insurance Consultants", logo: "TIC", rating: 4.6, monthlyPremium: 85, coverageAmount: 500000, features: ["International", "Medical cover", "Luggage"], popular: true },
      { id: "t2", name: "Hollard Travel", logo: "H", rating: 4.5, monthlyPremium: 75, coverageAmount: 450000, features: ["Schengen approved", "Quick issue", "24/7 assist"] },
      { id: "t3", name: "Old Mutual Travel", logo: "OM", rating: 4.4, monthlyPremium: 70, coverageAmount: 400000, features: ["Annual options", "Family cover", "Multi-trip"] },
      { id: "t4", name: "Outsurance Travel", logo: "O", rating: 4.5, monthlyPremium: 80, coverageAmount: 480000, features: ["Single & multi", "Cancellation", "Medical emergency"] },
      { id: "t5", name: "Santam Travel", logo: "S", rating: 4.6, monthlyPremium: 90, coverageAmount: 550000, features: ["Comprehensive", "Global assist", "Business travel"], recommended: true },
      { id: "t6", name: "Compass Insurance", logo: "CO", rating: 4.3, monthlyPremium: 65, coverageAmount: 350000, features: ["Budget option", "Basic cover", "Quick purchase"] },
      { id: "t7", name: "Travel Guru", logo: "TG", rating: 4.4, monthlyPremium: 78, coverageAmount: 420000, features: ["Online focused", "Instant cover", "Easy claims"] },
      { id: "t8", name: "1Cover Travel", logo: "1C", rating: 4.2, monthlyPremium: 60, coverageAmount: 320000, features: ["Affordable", "Digital first", "Quick setup"] },
      { id: "t9", name: "Indwe Travel", logo: "IW", rating: 4.3, monthlyPremium: 72, coverageAmount: 380000, features: ["Local broker", "Personalized", "Good service"] },
      { id: "t10", name: "AIG Travel", logo: "AIG", rating: 4.5, monthlyPremium: 95, coverageAmount: 600000, features: ["Global coverage", "Premium service", "High limits"] },
    ],
  },
  {
    id: "gap-cover",
    icon: Activity,
    label: "Gap Cover",
    description: "Medical shortfall protection",
    color: "#F97316",
    insurers: [
      { id: "g1", name: "Discovery Gap", logo: "D", rating: 4.8, monthlyPremium: 350, coverageAmount: 300000, features: ["300% NHRPL", "Co-payment cover", "MRI/CT scans"], popular: true, recommended: true },
      { id: "g2", name: "Sanlam Gap", logo: "S", rating: 4.6, monthlyPremium: 299, coverageAmount: 250000, features: ["400% cover", "Hospital cash", "Dental shortfall"] },
      { id: "g3", name: "Stratum Gap", logo: "ST", rating: 4.5, monthlyPremium: 280, coverageAmount: 220000, features: ["500% cover", "No waiting period", "Family discount"] },
      { id: "g4", name: "Momentum Gap", logo: "M", rating: 4.6, monthlyPremium: 320, coverageAmount: 280000, features: ["Comprehensive", "Health returns", "Quick payout"] },
      { id: "g5", name: "Turnberry Gap", logo: "TB", rating: 4.4, monthlyPremium: 270, coverageAmount: 200000, features: ["Good value", "Flexible options", "Family plan"] },
      { id: "g6", name: "Sirius Gap", logo: "SX", rating: 4.5, monthlyPremium: 310, coverageAmount: 260000, features: ["High limits", "Quick claims", "Online portal"] },
      { id: "g7", name: "Afrocentric Gap", logo: "AF", rating: 4.3, monthlyPremium: 260, coverageAmount: 190000, features: ["Affordable", "Good support", "Family rates"] },
      { id: "g8", name: "Liberty Gap", logo: "L", rating: 4.5, monthlyPremium: 330, coverageAmount: 270000, features: ["Trust coverage", "Comprehensive", "Loyalty rewards"] },
      { id: "g9", name: "Camaf Gap", logo: "CA", rating: 4.4, monthlyPremium: 290, coverageAmount: 240000, features: ["Professional plan", "High limits", "Quick service"] },
      { id: "g10", name: "Zestlife Gap", logo: "ZL", rating: 4.2, monthlyPremium: 250, coverageAmount: 180000, features: ["Budget option", "Basic gap", "Easy claims"] },
    ],
  },
];

// Active Policies Data
const activePolicies = [
  { 
    id: "p1",
    type: "Car Insurance", 
    provider: "Discovery Insure", 
    policyNumber: "DI-2024-78543",
    premium: 450, 
    coverage: 500000,
    startDate: "2024-01-15",
    endDate: "2025-01-14",
    status: "Active", 
    icon: Car,
    color: "#3B82F6"
  },
  { 
    id: "p2",
    type: "Device Insurance", 
    provider: "Vodacom Insurance", 
    policyNumber: "VI-2024-34521",
    premium: 99, 
    coverage: 30000,
    startDate: "2024-03-01",
    endDate: "2025-02-28",
    status: "Active", 
    icon: Smartphone,
    color: "#8B5CF6"
  },
  { 
    id: "p3",
    type: "Funeral Cover", 
    provider: "Old Mutual", 
    policyNumber: "OM-2024-12847",
    premium: 55, 
    coverage: 100000,
    startDate: "2023-06-01",
    endDate: "2024-05-31",
    status: "Active", 
    icon: Users,
    color: "#6B7280"
  },
];

// Sort options
type SortOption = "lowest-premium" | "highest-coverage" | "best-rating";

// Quote Form Steps
const quoteFormSteps = [
  { id: 1, title: "Personal Details" },
  { id: 2, title: "Coverage Needs" },
  { id: 3, title: "Review & Submit" },
];

export default function InsurancePage() {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [showQuotes, setShowQuotes] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInsurer, setSelectedInsurer] = useState<Insurer | null>(null);
  const [showQuoteDetails, setShowQuoteDetails] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("lowest-premium");
  const [showFilters, setShowFilters] = useState(false);
  const [quoteFormStep, setQuoteFormStep] = useState(1);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [compareList, setCompareList] = useState<Insurer[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  // Filter states
  const [filterMaxPremium, setFilterMaxPremium] = useState<number>(1000);
  const [filterMinRating, setFilterMinRating] = useState<number>(0);
  const [filterMinCoverage, setFilterMinCoverage] = useState<number>(0);

  // Quote form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    idNumber: "",
    coverageAmount: "",
    startDate: "",
    notes: "",
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Get current insurers based on category and subcategory
  const getCurrentInsurers = useMemo(() => {
    if (!selectedCategory) return [];
    
    const category = insuranceCategories.find(c => c.id === selectedCategory);
    if (!category) return [];

    if (selectedSubCategory && category.subCategories) {
      const subCat = category.subCategories.find(s => s.id === selectedSubCategory);
      return subCat?.insurers || [];
    }
    
    return category.insurers;
  }, [selectedCategory, selectedSubCategory]);

  // Filtered and sorted insurers
  const filteredInsurers = useMemo(() => {
    let insurers = getCurrentInsurers;

    // Apply filters
    insurers = insurers.filter(insurer => {
      if (insurer.monthlyPremium > filterMaxPremium) return false;
      if (insurer.rating < filterMinRating) return false;
      if (insurer.coverageAmount < filterMinCoverage) return false;
      return true;
    });

    // Apply sorting
    switch (sortBy) {
      case "lowest-premium":
        return [...insurers].sort((a, b) => a.monthlyPremium - b.monthlyPremium);
      case "highest-coverage":
        return [...insurers].sort((a, b) => b.coverageAmount - a.coverageAmount);
      case "best-rating":
        return [...insurers].sort((a, b) => b.rating - a.rating);
      default:
        return insurers;
    }
  }, [getCurrentInsurers, sortBy, filterMaxPremium, filterMinRating, filterMinCoverage]);

  // Filtered categories by search
  const filteredCategories = useMemo(() => {
    if (!searchQuery) return insuranceCategories;
    return insuranceCategories.filter(cat => 
      cat.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleGetQuote = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedSubCategory(null);
    setShowQuotes(true);
  };

  const handleViewQuote = (insurer: Insurer) => {
    setSelectedInsurer(insurer);
    setShowQuoteDetails(true);
  };

  const handleAddToCompare = (insurer: Insurer) => {
    if (compareList.find(i => i.id === insurer.id)) {
      setCompareList(compareList.filter(i => i.id !== insurer.id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, insurer]);
    } else {
      toast({
        title: "Compare limit reached",
        description: "You can compare up to 3 insurers at a time",
        variant: "destructive",
      });
    }
  };

  const handleStartQuoteForm = () => {
    setShowQuoteDetails(false);
    setShowQuoteForm(true);
    setQuoteFormStep(1);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      idNumber: "",
      coverageAmount: selectedInsurer?.coverageAmount.toString() || "",
      startDate: "",
      notes: "",
    });
  };

  const handleSubmitQuote = () => {
    toast({
      title: "Quote Request Submitted!",
      description: "We'll contact you within 24 hours with your personalized quote.",
    });
    setShowQuoteForm(false);
    setShowQuoteDetails(false);
    setShowQuotes(false);
  };

  const handleFileClaim = () => {
    toast({
      title: "Claim Initiated",
      description: "Your claim has been started. A consultant will contact you shortly.",
    });
  };

  const handleDownloadCertificate = (policyId: string) => {
    toast({
      title: "Downloading Certificate",
      description: "Your insurance certificate is being prepared for download.",
    });
  };

  const handleEmergencyContact = () => {
    toast({
      title: "Emergency Hotline",
      description: "24/7 Emergency Line: 0860 123 456",
    });
  };

  const isInCompareList = (insurer: Insurer) => compareList.find(i => i.id === insurer.id);

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Insurance Marketplace" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Introduction Banner */}
        <Card className="mb-6 bg-gradient-to-r from-[#34ae7c] to-[#3db571] border-none text-white">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Compare & Save</h2>
                <p className="text-sm text-white/90">Get quotes from 50+ insurers in minutes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search insurance types..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* My Policies Section */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#34ae7c]" />
                My Policies
              </CardTitle>
              <Badge variant="secondary" className="bg-[#34ae7c]/10 text-[#34ae7c]">
                {activePolicies.length} Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {activePolicies.length > 0 ? (
              <div className="space-y-3 max-h-72 overflow-y-auto">
                {activePolicies.map((policy) => {
                  const Icon = policy.icon;
                  return (
                    <div key={policy.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${policy.color}20` }}>
                        <Icon className="w-5 h-5" style={{ color: policy.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{policy.type}</p>
                        <p className="text-xs text-muted-foreground">{policy.provider}</p>
                        <p className="text-xs text-muted-foreground">{policy.policyNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm text-[#34ae7c]">{formatCurrency(policy.premium)}</p>
                        <p className="text-xs text-muted-foreground">per month</p>
                        <Badge variant="outline" className="text-xs border-green-500 text-green-600 bg-green-50">
                          {policy.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No active policies yet</p>
                <p className="text-xs text-muted-foreground">Get a quote to get started</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              <button 
                onClick={handleFileClaim}
                className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-sm">File a Claim</p>
                  <p className="text-xs text-muted-foreground">Report and track your claims</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
              <button 
                onClick={() => handleDownloadCertificate('all')}
                className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Download className="w-5 h-5 text-blue-500" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-sm">Download Certificate</p>
                  <p className="text-xs text-muted-foreground">Get your policy documents</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
              <button 
                onClick={handleEmergencyContact}
                className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#34ae7c]/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#34ae7c]" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-sm">Emergency Contact</p>
                  <p className="text-xs text-muted-foreground">24/7 emergency assistance</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Insurance Categories */}
        <h2 className="font-semibold mb-3">Insurance Categories</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {filteredCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id} 
                className="cursor-pointer hover:border-[#34ae7c] transition-all hover:shadow-md"
                onClick={() => handleGetQuote(category.id)}
              >
                <CardContent className="p-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>
                  <h3 className="font-semibold text-sm">{category.label}</h3>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-1">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{category.insurers.length} insurers</span>
                    <span className="text-xs font-semibold text-[#34ae7c]">
                      from R{Math.min(...category.insurers.map(i => i.monthlyPremium))}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Partners */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Trusted Partners</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {["Discovery", "Old Mutual", "Sanlam", "Hollard", "Outsurance", "Liberty", "MiWay", "King Price", "Santam", "Momentum"].map((partner) => (
                <Badge key={partner} variant="secondary" className="px-3 py-1.5">
                  {partner}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Quotes Sheet/Dialog */}
      <Sheet open={showQuotes} onOpenChange={setShowQuotes}>
        <SheetContent side="bottom" className="h-[90vh] px-0">
          <SheetHeader className="px-4 pb-4">
            <SheetTitle className="flex items-center gap-2">
              {insuranceCategories.find(c => c.id === selectedCategory)?.label} Quotes
            </SheetTitle>
          </SheetHeader>

          <div className="flex flex-col h-full overflow-hidden">
            {/* Sub-category tabs for Health Insurance */}
            {selectedCategory === "health" && (
              <div className="px-4 pb-3">
                <Tabs value={selectedSubCategory || "all"} onValueChange={(v) => setSelectedSubCategory(v === "all" ? null : v)}>
                  <TabsList className="grid w-full grid-cols-4 h-9">
                    <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                    <TabsTrigger value="medical-aid" className="text-xs">Medical Aid</TabsTrigger>
                    <TabsTrigger value="medical-insurance" className="text-xs">Insurance</TabsTrigger>
                    <TabsTrigger value="gap-cover" className="text-xs">Gap Cover</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            )}

            {/* Sort & Filter Controls */}
            <div className="px-4 pb-3 flex gap-2 items-center">
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                <SelectTrigger className="w-[180px] h-9">
                  <ArrowUpDown className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lowest-premium">Lowest Premium</SelectItem>
                  <SelectItem value="highest-coverage">Highest Coverage</SelectItem>
                  <SelectItem value="best-rating">Best Rating</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                size="sm" 
                className="h-9"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-1" />
                Filters
              </Button>

              {compareList.length > 0 && (
                <Button 
                  size="sm" 
                  className="h-9 ml-auto bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                  onClick={() => setShowCompare(true)}
                >
                  Compare ({compareList.length})
                </Button>
              )}
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="px-4 pb-4 bg-secondary/30 p-3 rounded-lg mx-4 mb-3">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label className="text-xs">Max Premium</Label>
                    <Input
                      type="number"
                      value={filterMaxPremium}
                      onChange={(e) => setFilterMaxPremium(Number(e.target.value))}
                      className="h-8 mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Min Rating</Label>
                    <Select value={filterMinRating.toString()} onValueChange={(v) => setFilterMinRating(Number(v))}>
                      <SelectTrigger className="h-8 mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Any</SelectItem>
                        <SelectItem value="4">4+ Stars</SelectItem>
                        <SelectItem value="4.5">4.5+ Stars</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">Min Coverage</Label>
                    <Input
                      type="number"
                      value={filterMinCoverage}
                      onChange={(e) => setFilterMinCoverage(Number(e.target.value))}
                      className="h-8 mt-1"
                    />
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="mt-2 w-full"
                  onClick={() => {
                    setFilterMaxPremium(1000);
                    setFilterMinRating(0);
                    setFilterMinCoverage(0);
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            )}

            {/* Quotes List */}
            <ScrollArea className="flex-1 px-4">
              <div className="space-y-3 pb-4">
                {filteredInsurers.length > 0 ? (
                  filteredInsurers.map((insurer) => (
                    <Card 
                      key={insurer.id} 
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        isInCompareList(insurer) ? 'border-[#34ae7c] ring-2 ring-[#34ae7c]/20' : ''
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#34ae7c] to-[#3db571] flex items-center justify-center text-white font-bold text-sm shadow-sm">
                              {insurer.logo}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-semibold">{insurer.name}</p>
                                {insurer.popular && (
                                  <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-700">Popular</Badge>
                                )}
                                {insurer.recommended && (
                                  <Badge variant="secondary" className="text-xs bg-[#34ae7c]/10 text-[#34ae7c]">Recommended</Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-1 mt-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`w-3 h-3 ${i < Math.floor(insurer.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
                                  />
                                ))}
                                <span className="text-xs text-muted-foreground ml-1">{insurer.rating}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-[#34ae7c]">{formatCurrency(insurer.monthlyPremium)}</p>
                            <p className="text-xs text-muted-foreground">per month</p>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-xs text-muted-foreground mb-1">Coverage up to</p>
                          <p className="font-semibold text-sm">{formatCurrency(insurer.coverageAmount)}</p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {insurer.features.map((feature, j) => (
                            <span key={j} className="text-xs px-2 py-1 rounded-full bg-secondary">
                              {feature}
                            </span>
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCompare(insurer);
                            }}
                          >
                            {isInCompareList(insurer) ? (
                              <>
                                <CheckCircle className="w-4 h-4 mr-1 text-[#34ae7c]" />
                                Added
                              </>
                            ) : (
                              <>
                                <SlidersHorizontal className="w-4 h-4 mr-1" />
                                Compare
                              </>
                            )}
                          </Button>
                          <Button 
                            className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                            size="sm"
                            onClick={() => handleViewQuote(insurer)}
                          >
                            Get Quote
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No insurers match your filters</p>
                    <Button 
                      variant="link" 
                      className="text-[#34ae7c]"
                      onClick={() => {
                        setFilterMaxPremium(1000);
                        setFilterMinRating(0);
                        setFilterMinCoverage(0);
                      }}
                    >
                      Reset filters
                    </Button>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </SheetContent>
      </Sheet>

      {/* Quote Details Dialog */}
      <Dialog open={showQuoteDetails} onOpenChange={setShowQuoteDetails}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedInsurer?.name} Quote</DialogTitle>
            <DialogDescription>
              Detailed quote information
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-[#34ae7c]/10 to-[#3db571]/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Monthly Premium</span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(selectedInsurer?.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
                    />
                  ))}
                  <span className="text-sm ml-1">{selectedInsurer?.rating}</span>
                </div>
              </div>
              <p className="text-3xl font-bold text-[#34ae7c]">{formatCurrency(selectedInsurer?.monthlyPremium || 0)}</p>
              <p className="text-sm text-muted-foreground mt-1">Coverage up to {formatCurrency(selectedInsurer?.coverageAmount || 0)}</p>
            </div>

            <div className="space-y-2">
              <p className="font-medium">What's included:</p>
              {selectedInsurer?.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#34ae7c]" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="bg-secondary rounded-lg p-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Coverage starts immediately after payment</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  if (selectedInsurer) handleAddToCompare(selectedInsurer);
                }}
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Compare
              </Button>
              <Button 
                className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                onClick={handleStartQuoteForm}
              >
                Get Quote
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Quote Form Dialog */}
      <Dialog open={showQuoteForm} onOpenChange={setShowQuoteForm}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Get Your Quote</DialogTitle>
            <DialogDescription>
              Step {quoteFormStep} of 3 - {quoteFormSteps[quoteFormStep - 1].title}
            </DialogDescription>
          </DialogHeader>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-4">
            {quoteFormSteps.map((step) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step.id <= quoteFormStep ? 'bg-[#34ae7c] text-white' : 'bg-secondary text-muted-foreground'
                }`}>
                  {step.id}
                </div>
                {step.id < 3 && (
                  <div className={`w-12 h-1 ${step.id < quoteFormStep ? 'bg-[#34ae7c]' : 'bg-secondary'}`} />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {quoteFormStep === 1 && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="083 123 4567"
                  />
                </div>
                <div>
                  <Label htmlFor="idNumber">ID Number</Label>
                  <Input
                    id="idNumber"
                    value={formData.idNumber}
                    onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                    placeholder="1234567890123"
                  />
                </div>
              </>
            )}

            {quoteFormStep === 2 && (
              <>
                <div>
                  <Label>Coverage Amount</Label>
                  <RadioGroup value={formData.coverageAmount} onValueChange={(v) => setFormData({ ...formData, coverageAmount: v })}>
                    <div className="grid gap-3 mt-2">
                      <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-secondary/50">
                        <RadioGroupItem value="100000" id="c1" />
                        <Label htmlFor="c1" className="flex-1 cursor-pointer">R100,000 - Basic Coverage</Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-secondary/50">
                        <RadioGroupItem value="250000" id="c2" />
                        <Label htmlFor="c2" className="flex-1 cursor-pointer">R250,000 - Standard Coverage</Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-secondary/50 border-[#34ae7c] bg-[#34ae7c]/5">
                        <RadioGroupItem value="500000" id="c3" />
                        <Label htmlFor="c3" className="flex-1 cursor-pointer">R500,000 - Comprehensive</Label>
                        <Badge className="bg-[#34ae7c]">Recommended</Badge>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-secondary/50">
                        <RadioGroupItem value="1000000" id="c4" />
                        <Label htmlFor="c4" className="flex-1 cursor-pointer">R1,000,000 - Premium Coverage</Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
                <div>
                  <Label htmlFor="startDate">Coverage Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
              </>
            )}

            {quoteFormStep === 3 && (
              <>
                <div className="bg-secondary rounded-lg p-4 space-y-2">
                  <h4 className="font-medium">Quote Summary</h4>
                  <div className="text-sm space-y-1">
                    <p><span className="text-muted-foreground">Provider:</span> {selectedInsurer?.name}</p>
                    <p><span className="text-muted-foreground">Monthly Premium:</span> {formatCurrency(selectedInsurer?.monthlyPremium || 0)}</p>
                    <p><span className="text-muted-foreground">Coverage:</span> {formatCurrency(selectedInsurer?.coverageAmount || 0)}</p>
                    <p><span className="text-muted-foreground">Name:</span> {formData.firstName} {formData.lastName}</p>
                    <p><span className="text-muted-foreground">Email:</span> {formData.email}</p>
                    <p><span className="text-muted-foreground">Phone:</span> {formData.phone}</p>
                  </div>
                </div>
                <div>
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any special requirements or questions..."
                    rows={3}
                  />
                </div>
                <div className="flex items-start space-x-2 p-3 bg-yellow-50 rounded-lg">
                  <Checkbox id="terms" />
                  <div className="text-xs">
                    <Label htmlFor="terms" className="cursor-pointer">
                      I agree to the terms and conditions and consent to being contacted about this quote
                    </Label>
                  </div>
                </div>
              </>
            )}
          </div>

          <DialogFooter className="flex gap-2 sm:gap-2">
            {quoteFormStep > 1 && (
              <Button variant="outline" onClick={() => setQuoteFormStep(quoteFormStep - 1)}>
                Back
              </Button>
            )}
            {quoteFormStep < 3 ? (
              <Button 
                className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                onClick={() => setQuoteFormStep(quoteFormStep + 1)}
              >
                Continue
              </Button>
            ) : (
              <Button 
                className="flex-1 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                onClick={handleSubmitQuote}
              >
                Submit Quote Request
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Compare Dialog */}
      <Dialog open={showCompare} onOpenChange={setShowCompare}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Compare Quotes</DialogTitle>
            <DialogDescription>
              Compare up to 3 insurers side by side
            </DialogDescription>
          </DialogHeader>

          {compareList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {compareList.map((insurer) => (
                <Card key={insurer.id} className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => handleAddToCompare(insurer)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <CardContent className="p-4 pt-8">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#34ae7c] to-[#3db571] flex items-center justify-center text-white font-bold mb-3">
                      {insurer.logo}
                    </div>
                    <h4 className="font-semibold mb-1">{insurer.name}</h4>
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < Math.floor(insurer.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
                        />
                      ))}
                      <span className="text-xs ml-1">{insurer.rating}</span>
                    </div>

                    <Separator className="my-3" />

                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="text-muted-foreground text-xs">Monthly Premium</p>
                        <p className="font-bold text-lg text-[#34ae7c]">{formatCurrency(insurer.monthlyPremium)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Coverage Amount</p>
                        <p className="font-medium">{formatCurrency(insurer.coverageAmount)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs mb-1">Key Features</p>
                        <div className="space-y-1">
                          {insurer.features.map((feature, i) => (
                            <div key={i} className="flex items-start gap-1.5">
                              <CheckCircle className="w-3.5 h-3.5 text-[#34ae7c] mt-0.5" />
                              <span className="text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full mt-4 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                      size="sm"
                      onClick={() => {
                        setShowCompare(false);
                        handleViewQuote(insurer);
                      }}
                    >
                      Get Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <SlidersHorizontal className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No insurers selected for comparison</p>
              <p className="text-sm text-muted-foreground">Select up to 3 insurers to compare</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
