"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  Search,
  Calendar,
  MapPin,
  Clock,
  Ticket,
  Star,
  ChevronRight,
  Filter,
  Heart,
  Share2
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const categories = [
  { id: "all", label: "All" },
  { id: "movies", label: "Movies" },
  { id: "concerts", label: "Concerts" },
  { id: "sports", label: "Sports" },
  { id: "theatre", label: "Theatre" },
  { id: "festivals", label: "Festivals" },
];

const events = [
  {
    id: "1",
    title: "Captain America: Brave New World",
    type: "movies",
    venue: "Ster-Kinekor Sandton City",
    date: "2026-02-20",
    time: "19:30",
    price: 120,
    rating: 4.5,
    image: "🎬",
    available: true,
  },
  {
    id: "2",
    title: "Kabza De Small Live",
    type: "concerts",
    venue: "Sun Arena, Pretoria",
    date: "2026-02-22",
    time: "20:00",
    price: 450,
    rating: 4.8,
    image: "🎵",
    available: true,
  },
  {
    id: "3",
    title: "Kaizer Chiefs vs Orlando Pirates",
    type: "sports",
    venue: "FNB Stadium",
    date: "2026-02-24",
    time: "15:00",
    price: 200,
    rating: 4.9,
    image: "⚽",
    available: true,
  },
  {
    id: "4",
    title: "Lion King Musical",
    type: "theatre",
    venue: "Teatro, Montecasino",
    date: "2026-02-25",
    time: "19:00",
    price: 550,
    rating: 4.7,
    image: "🦁",
    available: true,
  },
  {
    id: "5",
    title: "Ultra South Africa",
    type: "festivals",
    venue: "Nasrec Expo Centre",
    date: "2026-03-01",
    time: "14:00",
    price: 895,
    rating: 4.6,
    image: "🎉",
    available: true,
  },
  {
    id: "6",
    title: "Springboks vs All Blacks",
    type: "sports",
    venue: "Ellis Park",
    date: "2026-03-08",
    time: "17:00",
    price: 750,
    rating: 5.0,
    image: "🏉",
    available: true,
  },
];

const cinemas = [
  { name: "Ster-Kinekor Sandton City", location: "Sandton" },
  { name: "Nu Metro Montecasino", location: "Fourways" },
  { name: "Ster-Kinekor Gateway", location: "Durban" },
  { name: "Nu Metro Canal Walk", location: "Cape Town" },
];

export default function EventsPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "all" || event.type === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleBook = (event: any) => {
    setSelectedEvent(event);
    setShowBooking(true);
  };

  const confirmBooking = () => {
    toast({ 
      title: "Booking confirmed!", 
      description: `${ticketCount} ticket(s) for ${selectedEvent?.title}` 
    });
    setShowBooking(false);
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Events & Movies" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search events, movies, venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Categories */}
        <Tabs defaultValue="all" className="w-full mb-4">
          <TabsList className="w-full justify-start overflow-x-auto">
            {categories.map((cat) => (
              <TabsTrigger 
                key={cat.id} 
                value={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Events List */}
        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#34ae7c]/20 to-[#3db571]/20 flex items-center justify-center text-4xl">
                    {event.image}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <Badge variant="secondary" className="text-xs mb-1">
                          {event.type}
                        </Badge>
                        <h3 className="font-semibold text-sm">{event.title}</h3>
                      </div>
                      <button className="p-1">
                        <Heart className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      {event.venue}
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(event.date).toLocaleDateString("en-ZA", { month: "short", day: "numeric" })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        {event.rating}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <p className="font-bold text-[#34ae7c]">{formatCurrency(event.price)}</p>
                      <Button 
                        size="sm" 
                        onClick={() => handleBook(event)}
                        className="bg-[#34ae7c] hover:bg-[#34ae7c]/90"
                      >
                        <Ticket className="w-3 h-3 mr-1" />
                        Book
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Nearby Cinemas */}
        {selectedCategory === "all" && (
          <Card className="mt-6">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Nearby Cinemas</h3>
              <div className="space-y-3">
                {cinemas.map((cinema, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{cinema.name}</p>
                      <p className="text-xs text-muted-foreground">{cinema.location}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Ticket className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-muted-foreground">No events found</p>
          </div>
        )}
      </main>

      {/* Booking Dialog */}
      <Dialog open={showBooking} onOpenChange={setShowBooking}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Book Tickets</DialogTitle>
            <DialogDescription>{selectedEvent?.title}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-secondary rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{selectedEvent?.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{selectedEvent?.time}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{selectedEvent?.venue}</span>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Number of Tickets</label>
              <div className="flex items-center gap-4 mt-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                >
                  -
                </Button>
                <span className="text-xl font-bold">{ticketCount}</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setTicketCount(Math.min(10, ticketCount + 1))}
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-[#34ae7c]/10 rounded-xl">
              <span className="font-medium">Total</span>
              <span className="text-xl font-bold text-[#34ae7c]">
                {formatCurrency((selectedEvent?.price || 0) * ticketCount)}
              </span>
            </div>

            <Button onClick={confirmBooking} className="w-full bg-[#34ae7c]">
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
