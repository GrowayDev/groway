"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Plane,
  Bus,
  Train,
  Search,
  Calendar,
  Users,
  MapPin,
  ChevronRight,
  Clock,
  ArrowLeftRight,
  Building2,
  CreditCard,
  History,
  Sofa,
  Coffee,
  Wifi,
  Utensils,
  ShowerHead,
  ArrowRight,
  Plus,
  Minus,
  Check,
  Star,
  Ticket,
  TrainTrack,
  X,
  Crown,
  Sparkles,
  CircleDollarSign,
  Timer,
  Route,
  ChevronDown,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { useToast } from "@/hooks/use-toast";

// ==================== CONSTANTS ====================

const BRAND_PRIMARY = "#34ae7c";
const BRAND_SECONDARY = "#3db571";

// South African Airports
const SA_AIRPORTS = [
  { code: "JNB", name: "O.R. Tambo International", city: "Johannesburg" },
  { code: "CPT", name: "Cape Town International", city: "Cape Town" },
  { code: "DUR", name: "King Shaka International", city: "Durban" },
  { code: "PLZ", name: "Port Elizabeth Airport", city: "Port Elizabeth" },
  { code: "ELS", name: "East London Airport", city: "East London" },
  { code: "GRJ", name: "George Airport", city: "George" },
  { code: "BFN", name: "Bram Fischer International", city: "Bloemfontein" },
  { code: "HLA", name: "Lanseria International", city: "Lanseria" },
];

// Bus Terminals
const BUS_TERMINALS = {
  johannesburg: [
    { id: "jhb-park", name: "Park Station", city: "Johannesburg" },
    { id: "pta-station", name: "Pretoria Station", city: "Pretoria" },
  ],
  capeTown: [
    { id: "cpt-station", name: "Cape Town Station", city: "Cape Town" },
    { id: "bellville", name: "Bellville Terminal", city: "Bellville" },
  ],
  durban: [
    { id: "dbn-station", name: "Durban Station", city: "Durban" },
    { id: "pmb-station", name: "Pietermaritzburg Station", city: "Pietermaritzburg" },
  ],
  portElizabeth: [{ id: "pe-station", name: "PE Station", city: "Port Elizabeth" }],
  bloemfontein: [{ id: "bfm-station", name: "Bloemfontein Station", city: "Bloemfontein" }],
  eastLondon: [{ id: "el-station", name: "East London Station", city: "East London" }],
};

const BUS_COMPANIES = [
  { id: "greyhound", name: "Greyhound", logo: "🚌" },
  { id: "intercape", name: "Intercape", logo: "🚍" },
  { id: "translux", name: "Translux", logo: "🚎" },
  { id: "eldo", name: "Eldo Coaches", logo: "🚐" },
  { id: "citiliner", name: "Citiliner", logo: "🚎" },
];

// Gautrain Stations
const GAUTRAIN_STATIONS = [
  { id: "ortambo", name: "OR Tambo", zone: 3 },
  { id: "rhodesfield", name: "Rhodesfield", zone: 2 },
  { id: "marlboro", name: "Marlboro", zone: 2 },
  { id: "sandton", name: "Sandton", zone: 1 },
  { id: "rosebank", name: "Rosebank", zone: 1 },
  { id: "park", name: "Park Station", zone: 1 },
  { id: "pretoria", name: "Pretoria", zone: 3 },
  { id: "hatfield", name: "Hatfield", zone: 3 },
  { id: "centurion", name: "Centurion", zone: 2 },
  { id: "midrand", name: "Midrand", zone: 2 },
];

// Metrorail Lines - Cape Town
const METRORAIL_CAPETOWN_LINES = [
  {
    id: "southern",
    name: "Southern Line",
    color: "#3b82f6",
    stations: ["Cape Town", "Woodstock", "Observatory", "Mowbray", "Rondebosch", "Newlands", "Claremont", "Wynberg", "Ottery", "Southfield", "Heathfield", "Retreat", "Steenberg", "Lakeside", "False Bay", "Muizenberg", "St James", "Kalk Bay", "Fish Hoek", "Simon's Town"],
  },
  {
    id: "northern",
    name: "Northern Line",
    color: "#ef4444",
    stations: ["Cape Town", "Woodstock", "Salt River", "Koeberg", "Century City", "Monte Vista", "Goodwood", "Elsies River", "Parow", "Tygerberg", "Bellville", "Brackenfell", "Kraaifontein", "Wellington", "Paarl", "Stellenbosch"],
  },
  {
    id: "central",
    name: "Central Line",
    color: "#22c55e",
    stations: ["Cape Town", "Woodstock", "Salt River", "Langa", "Bonteheuwel", "Nyanga", "Gugulethu", "Khayelitsha", "Chris Hani", "Kapteinsklip", "Mandalay", "Mitchell's Plain", "Heathfield", "Retreat"],
  },
  {
    id: "capeflats",
    name: "Cape Flats Line",
    color: "#f59e0b",
    stations: ["Cape Town", "Woodstock", "Salt River", "Athlone", "Crawford", "Lansdowne", "Wynberg", "Ottery", "Southfield", "Heathfield", "Retreat"],
  },
];

// Metrorail Lines - Johannesburg
const METRORAIL_JHB_LINES = [
  {
    id: "north",
    name: "North Corridor",
    color: "#8b5cf6",
    stations: ["Johannesburg Park", "Braamfontein", "Booysens", "Crown", "Rosedene", "Klipriviersberg", "Kibler Park", "Randhart", "Meyerton", "Vereeniging"],
  },
  {
    id: "south",
    name: "South Corridor",
    color: "#ec4899",
    stations: ["Johannesburg Park", "Germiston", "Katlehong", "Kwathema", "Springs", "Nigel", "Duduza", "Tsakane"],
  },
  {
    id: "east",
    name: "East Corridor",
    color: "#14b8a6",
    stations: ["Johannesburg Park", "Germiston", "Boksburg", "Benoni", "Daveyton", "Springs"],
  },
  {
    id: "west",
    name: "West Corridor",
    color: "#f97316",
    stations: ["Johannesburg Park", "Orlando", "Dobsonville", "Pimville", "Nancefield", "Midway", "Lenasia", "Lawley", "Midrand"],
  },
];

// Airport Lounges
const AIRPORT_LOUNGES = [
  {
    id: "jnb-bidair",
    name: "BidAir Premier Lounge",
    airport: "JNB",
    terminal: "International Departures",
    price: 450,
    amenities: ["WiFi", "Food", "Drinks", "Shower", "Spa"],
    rating: 4.5,
    available: true,
  },
  {
    id: "jnb-saa",
    name: "SAA Business Class Lounge",
    airport: "JNB",
    terminal: "Domestic Departures",
    price: 350,
    amenities: ["WiFi", "Food", "Drinks", "Shower"],
    rating: 4.3,
    available: true,
  },
  {
    id: "cpt-bidair",
    name: "BidAir Premier Lounge",
    airport: "CPT",
    terminal: "International Departures",
    price: 420,
    amenities: ["WiFi", "Food", "Drinks", "Shower"],
    rating: 4.4,
    available: true,
  },
  {
    id: "cpt-slow",
    name: "Slow Lounge",
    airport: "CPT",
    terminal: "Domestic Departures",
    price: 380,
    amenities: ["WiFi", "Food", "Drinks", "Workstations"],
    rating: 4.6,
    available: false,
  },
  {
    id: "dur-bidair",
    name: "BidAir Premier Lounge",
    airport: "DUR",
    terminal: "Departures",
    price: 380,
    amenities: ["WiFi", "Food", "Drinks"],
    rating: 4.2,
    available: true,
  },
];

// Flight Booking History
const FLIGHT_BOOKING_HISTORY = [
  {
    id: "FLT001",
    airline: "FlySafair",
    from: "JNB",
    to: "CPT",
    date: "2024-01-15",
    departureTime: "06:30",
    arrivalTime: "08:30",
    passengers: 1,
    class: "Economy",
    price: 1299,
    status: "completed",
  },
  {
    id: "FLT002",
    airline: "Lift",
    from: "CPT",
    to: "JNB",
    date: "2024-02-20",
    departureTime: "14:00",
    arrivalTime: "16:00",
    passengers: 2,
    class: "Business",
    price: 4598,
    status: "completed",
  },
  {
    id: "FLT003",
    airline: "SAA",
    from: "JNB",
    to: "DUR",
    date: "2024-12-28",
    departureTime: "10:00",
    arrivalTime: "11:05",
    passengers: 1,
    class: "Economy",
    price: 899,
    status: "upcoming",
  },
];

const travelTabs = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "bus", label: "Bus", icon: Bus },
  { id: "train", label: "Train", icon: Train },
];

const trainSubTabs = [
  { id: "gautrain", label: "Gautrain", icon: TrainTrack },
  { id: "metrorail", label: "Metrorail", icon: Route },
];

const classOptions = [
  { id: "economy", label: "Economy", price: 1 },
  { id: "premium", label: "Premium Economy", price: 1.5 },
  { id: "business", label: "Business Class", price: 2.5 },
];

const seatPreferences = [
  { id: "window", label: "Window" },
  { id: "aisle", label: "Aisle" },
  { id: "middle", label: "Middle" },
  { id: "any", label: "Any" },
];

// ==================== MAIN COMPONENT ====================

function TravelPageContent() {
  const searchParams = useSearchParams();
  const { toast } = useToast();

  // Tab states
  const [activeTab, setActiveTab] = useState(searchParams.get("type") || "flights");
  const [trainSubTab, setTrainSubTab] = useState("gautrain");

  // Flight states
  const [flightType, setFlightType] = useState<"oneway" | "roundtrip">("oneway");
  const [fromAirport, setFromAirport] = useState("");
  const [toAirport, setToAirport] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [flightPassengers, setFlightPassengers] = useState(1);
  const [flightClass, setFlightClass] = useState("economy");
  const [showFlightResults, setShowFlightResults] = useState(false);
  const [showPassengerForm, setShowPassengerForm] = useState(false);
  const [showLoungeDialog, setShowLoungeDialog] = useState(false);
  const [showBookingHistory, setShowBookingHistory] = useState(false);
  const [passengerDetails, setPassengerDetails] = useState<Array<{
    name: string;
    surname: string;
    idPassport: string;
    seatPreference: string;
  }>>([{ name: "", surname: "", idPassport: "", seatPreference: "any" }]);
  const [selectedFlight, setSelectedFlight] = useState<any>(null);

  // Bus states
  const [busFromTerminal, setBusFromTerminal] = useState("");
  const [busToTerminal, setBusToTerminal] = useState("");
  const [busDate, setBusDate] = useState("");
  const [busPassengers, setBusPassengers] = useState(1);
  const [selectedBusCompany, setSelectedBusCompany] = useState("");
  const [showBusResults, setShowBusResults] = useState(false);

  // Gautrain states
  const [gautrainFrom, setGautrainFrom] = useState("");
  const [gautrainTo, setGautrainTo] = useState("");
  const [goldCardBalance, setGoldCardBalance] = useState(245.50);
  const [showTopUpDialog, setShowTopUpDialog] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState(100);
  const [showGautrainSchedule, setShowGautrainSchedule] = useState(false);
  const [showMonthlyPassDialog, setShowMonthlyPassDialog] = useState(false);

  // Metrorail states
  const [metrorailCity, setMetrorailCity] = useState<"capetown" | "johannesburg">("capetown");
  const [selectedLine, setSelectedLine] = useState("");
  const [metrorailTicketType, setMetrorailTicketType] = useState<"single" | "weekly" | "monthly">("single");
  const [showMetrorailSchedule, setShowMetrorailSchedule] = useState(false);

  // Lounge booking
  const [selectedLounge, setSelectedLounge] = useState<any>(null);

  // Mock flight search results
  const flightResults = useMemo(() => {
    if (!fromAirport || !toAirport || !departureDate) return [];
    const airlines = ["FlySafair", "Lift", "SAA", "Mango"];
    return airlines.map((airline, i) => ({
      id: `FL${i + 1}`,
      airline,
      departure: `${String(6 + i * 2).padStart(2, "0")}:00`,
      arrival: `${String(8 + i * 2).padStart(2, "0")}:00`,
      duration: "2h 00m",
      stops: i === 2 ? 1 : 0,
      price: Math.floor((899 + i * 150) * (classOptions.find(c => c.id === flightClass)?.price || 1)),
      available: i !== 3,
    }));
  }, [fromAirport, toAirport, departureDate, flightClass]);

  // Mock bus search results
  const busResults = useMemo(() => {
    if (!busFromTerminal || !busToTerminal || !busDate) return [];
    return BUS_COMPANIES.slice(0, 4).map((company, i) => ({
      id: `BUS${i + 1}`,
      company: company.name,
      logo: company.logo,
      departure: `${String(6 + i * 3).padStart(2, "0")}:${i % 2 === 0 ? "00" : "30"}`,
      arrival: `${String(6 + 18 + i * 3).padStart(2, "0")}:${i % 2 === 0 ? "00" : "30"}`,
      duration: "18h 00m",
      price: 450 + i * 80,
      seatsAvailable: 15 - i * 3,
      amenities: ["WiFi", "Air Conditioning", "USB Charging"],
    }));
  }, [busFromTerminal, busToTerminal, busDate]);

  // Calculate Gautrain fare
  const calculateGautrainFare = (from: string, to: string) => {
    const fromStation = GAUTRAIN_STATIONS.find(s => s.id === from);
    const toStation = GAUTRAIN_STATIONS.find(s => s.id === to);
    if (!fromStation || !toStation) return 0;
    const zoneDiff = Math.abs(fromStation.zone - toStation.zone);
    return 30 + zoneDiff * 25;
  };

  // Handle flight search
  const handleFlightSearch = () => {
    if (!fromAirport || !toAirport || !departureDate) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    if (fromAirport === toAirport) {
      toast({
        title: "Invalid route",
        description: "Origin and destination cannot be the same",
        variant: "destructive",
      });
      return;
    }
    setShowFlightResults(true);
  };

  // Handle bus search
  const handleBusSearch = () => {
    if (!busFromTerminal || !busToTerminal || !busDate) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    setShowBusResults(true);
  };

  // Handle passenger details change
  const handlePassengerChange = (index: number, field: string, value: string) => {
    const updated = [...passengerDetails];
    updated[index] = { ...updated[index], [field]: value };
    setPassengerDetails(updated);
  };

  // Add passenger
  const addPassenger = () => {
    if (passengerDetails.length < 6) {
      setPassengerDetails([...passengerDetails, { name: "", surname: "", idPassport: "", seatPreference: "any" }]);
    }
  };

  // Remove passenger
  const removePassenger = (index: number) => {
    if (passengerDetails.length > 1) {
      setPassengerDetails(passengerDetails.filter((_, i) => i !== index));
    }
  };

  // Handle lounge booking
  const handleLoungeBook = (lounge: any) => {
    setSelectedLounge(lounge);
    toast({
      title: "Lounge Booked",
      description: `${lounge.name} at ${SA_AIRPORTS.find(a => a.code === lounge.airport)?.name} booked successfully`,
    });
    setShowLoungeDialog(false);
  };

  // Handle Gold Card top-up
  const handleTopUp = () => {
    setGoldCardBalance(prev => prev + topUpAmount);
    toast({
      title: "Top-up Successful",
      description: `R${topUpAmount} added to your Gold Card`,
    });
    setShowTopUpDialog(false);
  };

  // Get amenity icon
  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi": return <Wifi className="w-4 h-4" />;
      case "food": return <Utensils className="w-4 h-4" />;
      case "drinks": return <Coffee className="w-4 h-4" />;
      case "shower": return <ShowerHead className="w-4 h-4" />;
      case "spa": return <Sparkles className="w-4 h-4" />;
      case "workstations": return <Building2 className="w-4 h-4" />;
      default: return <Check className="w-4 h-4" />;
    }
  };

  // Render flights section
  const renderFlights = () => (
    <div className="space-y-4">
      {/* Flight Type Toggle */}
      <div className="flex gap-2 p-1 bg-secondary rounded-lg">
        <button
          onClick={() => setFlightType("oneway")}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
            flightType === "oneway" ? "bg-[#34ae7c] text-white" : "text-muted-foreground"
          }`}
        >
          One-way
        </button>
        <button
          onClick={() => setFlightType("roundtrip")}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
            flightType === "roundtrip" ? "bg-[#34ae7c] text-white" : "text-muted-foreground"
          }`}
        >
          Round-trip
        </button>
      </div>

      {/* Search Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Search Flights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* From Airport */}
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">From</label>
            <Select value={fromAirport} onValueChange={setFromAirport}>
              <SelectTrigger>
                <SelectValue placeholder="Select airport" />
              </SelectTrigger>
              <SelectContent>
                {SA_AIRPORTS.map((airport) => (
                  <SelectItem key={airport.code} value={airport.code}>
                    {airport.code} - {airport.city} ({airport.name})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => {
                const temp = fromAirport;
                setFromAirport(toAirport);
                setToAirport(temp);
              }}
            >
              <ArrowLeftRight className="w-4 h-4" />
            </Button>
          </div>

          {/* To Airport */}
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">To</label>
            <Select value={toAirport} onValueChange={setToAirport}>
              <SelectTrigger>
                <SelectValue placeholder="Select airport" />
              </SelectTrigger>
              <SelectContent>
                {SA_AIRPORTS.map((airport) => (
                  <SelectItem key={airport.code} value={airport.code}>
                    {airport.code} - {airport.city} ({airport.name})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Dates */}
          <div className={flightType === "roundtrip" ? "grid grid-cols-2 gap-3" : ""}>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Departure</label>
              <Input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </div>
            {flightType === "roundtrip" && (
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Return</label>
                <Input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Passengers and Class */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Passengers</label>
              <Select value={flightPassengers.toString()} onValueChange={(v) => setFlightPassengers(parseInt(v))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <SelectItem key={n} value={n.toString()}>
                      {n} {n === 1 ? "passenger" : "passengers"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Class</label>
              <Select value={flightClass} onValueChange={setFlightClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {classOptions.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={handleFlightSearch}
            className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
          >
            <Search className="w-4 h-4 mr-2" />
            Search Flights
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2">
        <Button
          variant="outline"
          className="flex flex-col h-auto py-3"
          onClick={() => setShowBookingHistory(true)}
        >
          <History className="w-5 h-5 mb-1 text-[#34ae7c]" />
          <span className="text-xs">History</span>
        </Button>
        <Button
          variant="outline"
          className="flex flex-col h-auto py-3"
          onClick={() => setShowLoungeDialog(true)}
        >
          <Sofa className="w-5 h-5 mb-1 text-[#34ae7c]" />
          <span className="text-xs">Lounge</span>
        </Button>
        <Button
          variant="outline"
          className="flex flex-col h-auto py-3"
          onClick={() => setShowPassengerForm(true)}
        >
          <Users className="w-5 h-5 mb-1 text-[#34ae7c]" />
          <span className="text-xs">Passengers</span>
        </Button>
      </div>

      {/* Popular Routes */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Popular Routes</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="max-h-64">
            <div className="divide-y">
              {[
                { from: "JNB", to: "CPT", duration: "2h 00m", price: 899 },
                { from: "JNB", to: "DUR", duration: "1h 05m", price: 649 },
                { from: "CPT", to: "DUR", duration: "2h 10m", price: 799 },
                { from: "JNB", to: "PLZ", duration: "1h 45m", price: 949 },
                { from: "JNB", to: "ELS", duration: "1h 30m", price: 899 },
                { from: "CPT", to: "GRJ", duration: "1h 10m", price: 749 },
              ].map((route, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setFromAirport(route.from);
                    setToAirport(route.to);
                  }}
                  className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{route.from} → {route.to}</p>
                    <p className="text-xs text-muted-foreground">
                      {SA_AIRPORTS.find(a => a.code === route.from)?.city} to {SA_AIRPORTS.find(a => a.code === route.to)?.city}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{route.duration}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">from</p>
                    <p className="font-bold text-[#34ae7c]">R{route.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );

  // Render bus section
  const renderBus = () => {
    const allTerminals = Object.values(BUS_TERMINALS).flat();
    
    return (
      <div className="space-y-4">
        {/* Search Card */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Search Bus Tickets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* From Terminal */}
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">From</label>
              <Select value={busFromTerminal} onValueChange={setBusFromTerminal}>
                <SelectTrigger>
                  <SelectValue placeholder="Select terminal" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(BUS_TERMINALS).map(([city, terminals]) => (
                    <div key={city}>
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase">
                        {city.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                      {terminals.map((terminal) => (
                        <SelectItem key={terminal.id} value={terminal.id}>
                          {terminal.name}, {terminal.city}
                        </SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => {
                  const temp = busFromTerminal;
                  setBusFromTerminal(busToTerminal);
                  setBusToTerminal(temp);
                }}
              >
                <ArrowLeftRight className="w-4 h-4" />
              </Button>
            </div>

            {/* To Terminal */}
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">To</label>
              <Select value={busToTerminal} onValueChange={setBusToTerminal}>
                <SelectTrigger>
                  <SelectValue placeholder="Select terminal" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(BUS_TERMINALS).map(([city, terminals]) => (
                    <div key={city}>
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase">
                        {city.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                      {terminals.map((terminal) => (
                        <SelectItem key={terminal.id} value={terminal.id}>
                          {terminal.name}, {terminal.city}
                        </SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date and Passengers */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Date</label>
                <Input
                  type="date"
                  value={busDate}
                  onChange={(e) => setBusDate(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Passengers</label>
                <Select value={busPassengers.toString()} onValueChange={(v) => setBusPassengers(parseInt(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4].map((n) => (
                      <SelectItem key={n} value={n.toString()}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              onClick={handleBusSearch}
              className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
            >
              <Search className="w-4 h-4 mr-2" />
              Search Buses
            </Button>
          </CardContent>
        </Card>

        {/* Bus Companies */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Partner Bus Companies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-2">
              {BUS_COMPANIES.map((company) => (
                <button
                  key={company.id}
                  onClick={() => setSelectedBusCompany(company.id)}
                  className={`flex flex-col items-center p-2 rounded-lg transition-all ${
                    selectedBusCompany === company.id
                      ? "bg-[#34ae7c] text-white"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  <span className="text-2xl">{company.logo}</span>
                  <span className="text-[10px] mt-1 text-center">{company.name}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Routes */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Popular Bus Routes</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="max-h-80">
              <div className="divide-y">
                {[
                  { from: "Park Station, JHB", to: "Cape Town Station", duration: "18h 00m", price: 450, company: "Greyhound", time: "06:00" },
                  { from: "Park Station, JHB", to: "Durban Station", duration: "6h 30m", price: 280, company: "Intercape", time: "08:00" },
                  { from: "Cape Town Station", to: "PE Station", duration: "10h 00m", price: 380, company: "Translux", time: "20:00" },
                  { from: "Pretoria Station", to: "Cape Town Station", duration: "17h 30m", price: 420, company: "Eldo Coaches", time: "18:00" },
                  { from: "Johannesburg", to: "Bloemfontein", duration: "5h 00m", price: 250, company: "Citiliner", time: "07:00" },
                  { from: "Durban Station", to: "East London Station", duration: "8h 30m", price: 350, company: "Greyhound", time: "22:00" },
                ].map((route, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">{route.company}</Badge>
                        <span className="text-xs text-muted-foreground">{route.time}</span>
                      </div>
                      <p className="font-medium text-sm mt-1">{route.from}</p>
                      <p className="text-xs text-muted-foreground">→ {route.to}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{route.duration}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">from</p>
                      <p className="font-bold text-[#34ae7c]">R{route.price}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground ml-2" />
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render Gautrain section
  const renderGautrain = () => (
    <div className="space-y-4">
      {/* Gold Card Balance */}
      <Card className="bg-gradient-to-r from-[#34ae7c] to-[#3db571]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Gold Card Balance</p>
              <p className="text-white text-2xl font-bold">R{goldCardBalance.toFixed(2)}</p>
            </div>
            <Button
              variant="secondary"
              onClick={() => setShowTopUpDialog(true)}
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            >
              <Plus className="w-4 h-4 mr-1" />
              Top Up
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Plan Your Journey</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* From Station */}
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">From</label>
            <Select value={gautrainFrom} onValueChange={setGautrainFrom}>
              <SelectTrigger>
                <SelectValue placeholder="Select station" />
              </SelectTrigger>
              <SelectContent>
                {GAUTRAIN_STATIONS.map((station) => (
                  <SelectItem key={station.id} value={station.id}>
                    {station.name} (Zone {station.zone})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Swap */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => {
                const temp = gautrainFrom;
                setGautrainFrom(gautrainTo);
                setGautrainTo(temp);
              }}
            >
              <ArrowLeftRight className="w-4 h-4" />
            </Button>
          </div>

          {/* To Station */}
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">To</label>
            <Select value={gautrainTo} onValueChange={setGautrainTo}>
              <SelectTrigger>
                <SelectValue placeholder="Select station" />
              </SelectTrigger>
              <SelectContent>
                {GAUTRAIN_STATIONS.map((station) => (
                  <SelectItem key={station.id} value={station.id}>
                    {station.name} (Zone {station.zone})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Fare Display */}
          {gautrainFrom && gautrainTo && (
            <div className="p-3 bg-secondary rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Estimated Fare</span>
                <span className="font-bold text-[#34ae7c]">R{calculateGautrainFare(gautrainFrom, gautrainTo)}.00</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-muted-foreground">Journey Time</span>
                <span className="text-sm">~{Math.abs(
                  GAUTRAIN_STATIONS.findIndex(s => s.id === gautrainFrom) -
                  GAUTRAIN_STATIONS.findIndex(s => s.id === gautrainTo)
                ) * 8} min</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => setShowGautrainSchedule(true)}>
              <Clock className="w-4 h-4 mr-2" />
              Schedule
            </Button>
            <Button variant="outline" onClick={() => setShowMonthlyPassDialog(true)}>
              <Ticket className="w-4 h-4 mr-2" />
              Monthly Pass
            </Button>
          </div>

          <Button
            disabled={!gautrainFrom || !gautrainTo || gautrainFrom === gautrainTo}
            className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
          >
            Buy Ticket - R{calculateGautrainFare(gautrainFrom, gautrainTo)}.00
          </Button>
        </CardContent>
      </Card>

      {/* Route Map */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Gautrain Route Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {/* North-South Line */}
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-xs font-semibold text-muted-foreground mb-2">Airport & North-South Line</p>
              <div className="flex flex-wrap gap-1">
                {["OR Tambo", "Rhodesfield", "Marlboro", "Sandton", "Rosebank", "Park Station", "Pretoria", "Hatfield"].map((station, i, arr) => (
                  <span key={station} className="flex items-center text-xs">
                    <span className={`px-2 py-1 rounded ${gautrainFrom === GAUTRAIN_STATIONS.find(s => s.name === station)?.id ? "bg-[#34ae7c] text-white" : "bg-background"}`}>
                      {station}
                    </span>
                    {i < arr.length - 1 && <ArrowRight className="w-3 h-3 mx-1 text-[#34ae7c]" />}
                  </span>
                ))}
              </div>
            </div>

            {/* East-West Line */}
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-xs font-semibold text-muted-foreground mb-2">East-West Line</p>
              <div className="flex flex-wrap gap-1">
                {["Pretoria", "Centurion", "Midrand", "Marlboro", "Sandton"].map((station, i, arr) => (
                  <span key={station} className="flex items-center text-xs">
                    <span className={`px-2 py-1 rounded ${gautrainFrom === GAUTRAIN_STATIONS.find(s => s.name === station)?.id ? "bg-[#3db571] text-white" : "bg-background"}`}>
                      {station}
                    </span>
                    {i < arr.length - 1 && <ArrowRight className="w-3 h-3 mx-1 text-[#3db571]" />}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Zone Pricing */}
          <div className="mt-4 p-3 bg-background rounded-lg">
            <p className="text-xs font-semibold mb-2">Zone Pricing</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center p-2 bg-secondary rounded">
                <p className="font-medium">Zone 1</p>
                <p className="text-muted-foreground">R30</p>
              </div>
              <div className="text-center p-2 bg-secondary rounded">
                <p className="font-medium">Zone 2</p>
                <p className="text-muted-foreground">R55</p>
              </div>
              <div className="text-center p-2 bg-secondary rounded">
                <p className="font-medium">Zone 3</p>
                <p className="text-muted-foreground">R80</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Render Metrorail section
  const renderMetrorail = () => {
    const currentLines = metrorailCity === "capetown" ? METRORAIL_CAPETOWN_LINES : METRORAIL_JHB_LINES;
    
    return (
      <div className="space-y-4">
        {/* City Toggle */}
        <div className="flex gap-2 p-1 bg-secondary rounded-lg">
          <button
            onClick={() => setMetrorailCity("capetown")}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
              metrorailCity === "capetown" ? "bg-[#34ae7c] text-white" : "text-muted-foreground"
            }`}
          >
            Cape Town
          </button>
          <button
            onClick={() => setMetrorailCity("johannesburg")}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
              metrorailCity === "johannesburg" ? "bg-[#34ae7c] text-white" : "text-muted-foreground"
            }`}
          >
            Johannesburg
          </button>
        </div>

        {/* Ticket Type */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Select Ticket Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "single", label: "Single", price: "R12-25", icon: Ticket },
                { id: "weekly", label: "Weekly", price: "R65-120", icon: Calendar },
                { id: "monthly", label: "Monthly", price: "R195-350", icon: CreditCard },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setMetrorailTicketType(type.id as any)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    metrorailTicketType === type.id
                      ? "border-[#34ae7c] bg-[#34ae7c]/10"
                      : "border-border bg-secondary"
                  }`}
                >
                  <type.icon className={`w-5 h-5 mx-auto mb-1 ${metrorailTicketType === type.id ? "text-[#34ae7c]" : "text-muted-foreground"}`} />
                  <p className="text-sm font-medium">{type.label}</p>
                  <p className="text-xs text-muted-foreground">{type.price}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lines */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Train Lines</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setShowMetrorailSchedule(true)}>
                <Clock className="w-4 h-4 mr-1" />
                Schedule
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="max-h-96">
              <div className="divide-y">
                {currentLines.map((line) => (
                  <div key={line.id} className="p-4">
                    <button
                      onClick={() => setSelectedLine(selectedLine === line.id ? "" : line.id)}
                      className="w-full flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: line.color }}
                        />
                        <span className="font-medium text-sm">{line.name}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${selectedLine === line.id ? "rotate-180" : ""}`} />
                    </button>
                    
                    {selectedLine === line.id && (
                      <div className="mt-3 space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {line.stations.slice(0, 8).map((station, i) => (
                            <span key={station} className="flex items-center text-xs">
                              <span className="px-2 py-1 bg-secondary rounded">{station}</span>
                              {i < Math.min(line.stations.length - 1, 7) && (
                                <ArrowRight className="w-3 h-3 mx-0.5 text-muted-foreground" />
                              )}
                            </span>
                          ))}
                          {line.stations.length > 8 && (
                            <span className="text-xs text-muted-foreground px-2 py-1">
                              +{line.stations.length - 8} more
                            </span>
                          )}
                        </div>
                        
                        {/* Line Schedule */}
                        <div className="mt-2 p-2 bg-background rounded text-xs">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">First train:</span>
                            <span>05:30</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Last train:</span>
                            <span>20:30</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Frequency:</span>
                            <span>Every 15-30 min</span>
                          </div>
                        </div>

                        <Button size="sm" className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90 mt-2">
                          Buy Ticket for {line.name}
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Pricing Info */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Pricing Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-secondary rounded">
                <span>Single Trip (Zone 1-2)</span>
                <span className="font-medium">R12.00</span>
              </div>
              <div className="flex justify-between p-2 bg-secondary rounded">
                <span>Single Trip (Zone 3-4)</span>
                <span className="font-medium">R18.00</span>
              </div>
              <div className="flex justify-between p-2 bg-secondary rounded">
                <span>Single Trip (Zone 5+)</span>
                <span className="font-medium">R25.00</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between p-2 bg-secondary rounded">
                <span>Weekly Pass</span>
                <span className="font-medium">R65.00 - R120.00</span>
              </div>
              <div className="flex justify-between p-2 bg-secondary rounded">
                <span>Monthly Pass</span>
                <span className="font-medium">R195.00 - R350.00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render train section
  const renderTrain = () => (
    <div className="space-y-4">
      {/* Train Sub-tabs */}
      <Tabs value={trainSubTab} onValueChange={setTrainSubTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="gautrain" className="flex items-center gap-2">
            <TrainTrack className="w-4 h-4" />
            Gautrain
          </TabsTrigger>
          <TabsTrigger value="metrorail" className="flex items-center gap-2">
            <Route className="w-4 h-4" />
            Metrorail
          </TabsTrigger>
        </TabsList>
        <TabsContent value="gautrain" className="mt-4">
          {renderGautrain()}
        </TabsContent>
        <TabsContent value="metrorail" className="mt-4">
          {renderMetrorail()}
        </TabsContent>
      </Tabs>
    </div>
  );

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Travel & Tickets" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Tab Selector */}
        <div className="flex gap-2 mb-6">
          {travelTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-[#34ae7c] text-white"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        {activeTab === "flights" && renderFlights()}
        {activeTab === "bus" && renderBus()}
        {activeTab === "train" && renderTrain()}
      </main>

      {/* Flight Results Dialog */}
      <Dialog open={showFlightResults} onOpenChange={setShowFlightResults}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Available Flights</DialogTitle>
            <DialogDescription>
              {fromAirport} → {toAirport} • {departureDate}
              {flightType === "roundtrip" && ` • Return: ${returnDate}`}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-3 pb-4">
              {flightResults.map((flight) => (
                <Card
                  key={flight.id}
                  className={`cursor-pointer transition-all ${
                    selectedFlight?.id === flight.id ? "border-[#34ae7c]" : ""
                  } ${!flight.available ? "opacity-50" : ""}`}
                  onClick={() => flight.available && setSelectedFlight(flight)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">{flight.airline}</p>
                      <div className="text-right">
                        <p className="font-bold text-[#34ae7c]">R{flight.price}</p>
                        <p className="text-xs text-muted-foreground">per person</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <p className="font-medium">{flight.departure}</p>
                        <p className="text-xs text-muted-foreground">{fromAirport}</p>
                      </div>
                      <div className="flex-1 border-t border-dashed relative">
                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
                          {flight.duration}
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">{flight.arrival}</p>
                        <p className="text-xs text-muted-foreground">{toAirport}</p>
                      </div>
                    </div>
                    {flight.stops > 0 && (
                      <p className="text-xs text-orange-500 mt-2">{flight.stops} stop(s)</p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-muted-foreground">
                        {flightClass.charAt(0).toUpperCase() + flightClass.slice(1)} Class
                      </span>
                      {flight.available ? (
                        <Button size="sm" className="bg-[#34ae7c] hover:bg-[#34ae7c]/90">
                          Select
                        </Button>
                      ) : (
                        <Badge variant="destructive">Sold Out</Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
          {selectedFlight && (
            <div className="border-t pt-4">
              <Button
                className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                onClick={() => {
                  setShowFlightResults(false);
                  setShowPassengerForm(true);
                }}
              >
                Continue - R{selectedFlight.price * flightPassengers} total
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Passenger Details Dialog */}
      <Dialog open={showPassengerForm} onOpenChange={setShowPassengerForm}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Passenger Details</DialogTitle>
            <DialogDescription>
              Enter details for {flightPassengers} passenger(s)
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-4 pb-4">
              {passengerDetails.slice(0, flightPassengers).map((passenger, index) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">Passenger {index + 1}</CardTitle>
                      {passengerDetails.length > 1 && index > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removePassenger(index)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs">First Name</Label>
                        <Input
                          placeholder="Name"
                          value={passenger.name}
                          onChange={(e) => handlePassengerChange(index, "name", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Surname</Label>
                        <Input
                          placeholder="Surname"
                          value={passenger.surname}
                          onChange={(e) => handlePassengerChange(index, "surname", e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">ID/Passport Number</Label>
                      <Input
                        placeholder="ID or Passport"
                        value={passenger.idPassport}
                        onChange={(e) => handlePassengerChange(index, "idPassport", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Seat Preference</Label>
                      <Select
                        value={passenger.seatPreference}
                        onValueChange={(v) => handlePassengerChange(index, "seatPreference", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {seatPreferences.map((seat) => (
                            <SelectItem key={seat.id} value={seat.id}>
                              {seat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {passengerDetails.length < flightPassengers && (
                <Button variant="outline" onClick={addPassenger} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Passenger
                </Button>
              )}
            </div>
          </ScrollArea>
          <div className="border-t pt-4">
            <Button
              className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
              onClick={() => {
                toast({
                  title: "Booking Confirmed",
                  description: "Your flight has been booked successfully!",
                });
                setShowPassengerForm(false);
                setSelectedFlight(null);
              }}
            >
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Airport Lounge Dialog */}
      <Dialog open={showLoungeDialog} onOpenChange={setShowLoungeDialog}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Airport Lounges</DialogTitle>
            <DialogDescription>
              Book a lounge at major South African airports
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-3 pb-4">
              {AIRPORT_LOUNGES.map((lounge) => (
                <Card key={lounge.id} className={!lounge.available ? "opacity-50" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">{lounge.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {SA_AIRPORTS.find(a => a.code === lounge.airport)?.name} - {lounge.terminal}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        <span className="text-sm">{lounge.rating}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {lounge.amenities.map((amenity) => (
                        <Badge key={amenity} variant="outline" className="text-xs">
                          {getAmenityIcon(amenity)}
                          <span className="ml-1">{amenity}</span>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-[#34ae7c]">R{lounge.price}</p>
                        <p className="text-xs text-muted-foreground">per person</p>
                      </div>
                      {lounge.available ? (
                        <Button
                          size="sm"
                          className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                          onClick={() => handleLoungeBook(lounge)}
                        >
                          Book Now
                        </Button>
                      ) : (
                        <Badge variant="destructive">Unavailable</Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Booking History Dialog */}
      <Dialog open={showBookingHistory} onOpenChange={setShowBookingHistory}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Flight Booking History</DialogTitle>
            <DialogDescription>
              View your past and upcoming flights
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-3 pb-4">
              {FLIGHT_BOOKING_HISTORY.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Plane className="w-4 h-4 text-[#34ae7c]" />
                        <span className="font-semibold">{booking.airline}</span>
                      </div>
                      <Badge
                        variant={booking.status === "upcoming" ? "default" : "secondary"}
                        className={booking.status === "upcoming" ? "bg-[#34ae7c]" : ""}
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm mb-2">
                      <div className="text-center">
                        <p className="font-medium">{booking.departureTime}</p>
                        <p className="text-xs text-muted-foreground">{booking.from}</p>
                      </div>
                      <div className="flex-1 border-t border-dashed" />
                      <div className="text-center">
                        <p className="font-medium">{booking.arrivalTime}</p>
                        <p className="text-xs text-muted-foreground">{booking.to}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{booking.date}</span>
                      <span>{booking.passengers} pax • {booking.class}</span>
                      <span className="font-medium text-foreground">R{booking.price}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Bus Results Dialog */}
      <Dialog open={showBusResults} onOpenChange={setShowBusResults}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Available Buses</DialogTitle>
            <DialogDescription>
              {busFromTerminal} → {busToTerminal} • {busDate}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-3 pb-4">
              {busResults.map((bus) => (
                <Card key={bus.id} className="cursor-pointer hover:border-[#34ae7c] transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{bus.logo}</span>
                        <p className="font-semibold">{bus.company}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#34ae7c]">R{bus.price}</p>
                        <p className="text-xs text-muted-foreground">{bus.seatsAvailable} seats left</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm mb-2">
                      <div className="text-center">
                        <p className="font-medium">{bus.departure}</p>
                      </div>
                      <div className="flex-1 border-t border-dashed relative">
                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
                          {bus.duration}
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">{bus.arrival}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      {bus.amenities.map((amenity) => (
                        <Badge key={amenity} variant="outline" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                    <Button size="sm" className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90">
                      Select
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Gold Card Top-up Dialog */}
      <Dialog open={showTopUpDialog} onOpenChange={setShowTopUpDialog}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Top Up Gold Card</DialogTitle>
            <DialogDescription>
              Add funds to your Gautrain Gold Card
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-sm mb-2 block">Quick Amount</Label>
              <div className="grid grid-cols-4 gap-2">
                {[50, 100, 200, 500].map((amount) => (
                  <Button
                    key={amount}
                    variant={topUpAmount === amount ? "default" : "outline"}
                    className={topUpAmount === amount ? "bg-[#34ae7c] hover:bg-[#34ae7c]/90" : ""}
                    onClick={() => setTopUpAmount(amount)}
                  >
                    R{amount}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-sm mb-2 block">Custom Amount</Label>
              <Input
                type="number"
                value={topUpAmount}
                onChange={(e) => setTopUpAmount(parseInt(e.target.value) || 0)}
                placeholder="Enter amount"
              />
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <div className="flex justify-between text-sm">
                <span>Current Balance</span>
                <span>R{goldCardBalance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-medium">
                <span>After Top-up</span>
                <span className="text-[#34ae7c]">R{(goldCardBalance + topUpAmount).toFixed(2)}</span>
              </div>
            </div>
            <Button
              className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
              onClick={handleTopUp}
              disabled={topUpAmount <= 0}
            >
              Top Up R{topUpAmount}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Gautrain Schedule Dialog */}
      <Dialog open={showGautrainSchedule} onOpenChange={setShowGautrainSchedule}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Gautrain Schedule</DialogTitle>
            <DialogDescription>
              Operating hours and train frequency
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1">
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Operating Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">05:30 - 21:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">06:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday & Holidays</span>
                    <span className="font-medium">07:00 - 19:00</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Train Frequency</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Peak Hours (6-9am, 4-6pm)</span>
                    <span className="font-medium">Every 10 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Off-Peak</span>
                    <span className="font-medium">Every 20 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Weekends</span>
                    <span className="font-medium">Every 30 min</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Airport Service</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <p className="text-muted-foreground">
                    The Airport Service runs between OR Tambo International Airport and Sandton, 
                    with connections to Pretoria and Rosebank.
                  </p>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Monthly Pass Dialog */}
      <Dialog open={showMonthlyPassDialog} onOpenChange={setShowMonthlyPassDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Gautrain Monthly Pass</DialogTitle>
            <DialogDescription>
              Save with unlimited monthly travel
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {[
              { zone: "Zone 1 Only", price: 550, routes: "Sandton - Rosebank - Park Station" },
              { zone: "Zone 1-2", price: 750, routes: "Includes Midrand, Centurion" },
              { zone: "All Zones", price: 950, routes: "Unlimited access to all stations" },
              { zone: "Airport + All Zones", price: 1450, routes: "Includes OR Tambo Airport" },
            ].map((pass, i) => (
              <Card key={i} className="cursor-pointer hover:border-[#34ae7c] transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold">{pass.zone}</p>
                      <p className="text-xs text-muted-foreground">{pass.routes}</p>
                    </div>
                    <p className="font-bold text-[#34ae7c]">R{pass.price}</p>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Purchase
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Metrorail Schedule Dialog */}
      <Dialog open={showMetrorailSchedule} onOpenChange={setShowMetrorailSchedule}>
        <DialogContent className="sm:max-w-md max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Metrorail Schedule</DialogTitle>
            <DialogDescription>
              {metrorailCity === "capetown" ? "Cape Town" : "Johannesburg"} train schedules
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1">
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Operating Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>First Train</span>
                    <span className="font-medium">05:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Train</span>
                    <span className="font-medium">20:30</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Peak Hour Schedule</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <p>During peak hours (6-8am and 4-6pm), trains run more frequently on all lines.</p>
                  <p className="mt-2">Please arrive at least 5 minutes before departure.</p>
                </CardContent>
              </Card>

              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <p className="text-sm text-yellow-500 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Check live updates for any service disruptions
                </p>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}

// Loading component for Suspense fallback
function TravelPageLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="animate-pulse text-primary">Loading...</div>
    </div>
  );
}

// Main export wrapped in Suspense for useSearchParams
export default function TravelPage() {
  return (
    <Suspense fallback={<TravelPageLoading />}>
      <TravelPageContent />
    </Suspense>
  );
}
