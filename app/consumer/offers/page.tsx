"use client";

import { useState } from "react";
import {
  Tag, Search, MapPin, Clock, TrendingUp, Gift, Zap,
  ChevronRight, Heart, Share2, Check, Filter, X
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface ConsumerOffer {
  id: string;
  merchantName: string;
  merchantLogo: string;
  title: string;
  description: string;
  discountLabel: string;
  type: "percentage" | "fixed" | "bogo" | "bundle" | "cashback" | "flash";
  originalPrice?: number;
  discountedPrice?: number;
  expiresAt: string;
  distance: string;
  category: string;
  clipped: boolean;
  redeemed: boolean;
  terms: string;
}

const categories = [
  { id: "all", label: "For You", icon: TrendingUp },
  { id: "nearby", label: "Nearby", icon: MapPin },
  { id: "food", label: "Food & Drink", icon: Gift },
  { id: "shopping", label: "Shopping", icon: Tag },
  { id: "flash", label: "Flash Sales", icon: Zap },
  { id: "ending", label: "Ending Soon", icon: Clock },
];

export default function ConsumerOffersPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState<string | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  
  const [offers, setOffers] = useState<ConsumerOffer[]>([
    {
      id: "off_1",
      merchantName: "Java Jungle Cafe",
      merchantLogo: "JJ",
      title: "Morning Brew Special",
      description: "Get 20% off all coffee drinks before 10am",
      discountLabel: "20% OFF",
      type: "percentage",
      expiresAt: "2h 30m",
      distance: "0.3 km",
      category: "food",
      clipped: false,
      redeemed: false,
      terms: "Valid until 10am daily. Cannot be combined with other offers.",
    },
    {
      id: "off_2",
      merchantName: "Urban Style Boutique",
      merchantLogo: "US",
      title: "Flash Sale - 50% Off",
      description: "All summer items at half price for the next 3 hours!",
      discountLabel: "50% OFF",
      type: "flash",
      originalPrice: 599,
      discountedPrice: 299,
      expiresAt: "3h",
      distance: "0.8 km",
      category: "shopping",
      clipped: true,
      redeemed: false,
      terms: "Select items only. While stocks last.",
    },
    {
      id: "off_3",
      merchantName: "Braai & Grill House",
      merchantLogo: "BG",
      title: "Buy 1 Get 1 Free",
      description: "Buy any main course and get another one free!",
      discountLabel: "BOGO",
      type: "bogo",
      expiresAt: "Today",
      distance: "1.2 km",
      category: "food",
      clipped: false,
      redeemed: false,
      terms: "Dine-in only. Equal or lesser value.",
    },
    {
      id: "off_4",
      merchantName: "TechZone Electronics",
      merchantLogo: "TZ",
      title: "R500 Off Smartphones",
      description: "Instant discount on all smartphones above R5000",
      discountLabel: "R500 OFF",
      type: "fixed",
      originalPrice: 6999,
      discountedPrice: 6499,
      expiresAt: "5 days",
      distance: "2.1 km",
      category: "shopping",
      clipped: false,
      redeemed: false,
      terms: "Minimum purchase R5000. Valid on selected brands.",
    },
    {
      id: "off_5",
      merchantName: "FreshMart Groceries",
      merchantLogo: "FM",
      title: "Double Cashback Weekend",
      description: "Earn 2X cashback on all purchases this weekend",
      discountLabel: "2X CASHBACK",
      type: "cashback",
      expiresAt: "2 days",
      distance: "0.5 km",
      category: "food",
      clipped: true,
      redeemed: false,
      terms: "Max cashback R200. Credited within 48 hours.",
    },
    {
      id: "off_6",
      merchantName: "Fitness First Gym",
      merchantLogo: "FF",
      title: "First Month Free",
      description: "Join today and get your first month absolutely free!",
      discountLabel: "FREE MONTH",
      type: "percentage",
      expiresAt: "14 days",
      distance: "1.5 km",
      category: "health",
      clipped: false,
      redeemed: false,
      terms: "New members only. 3-month minimum contract.",
    },
  ]);

  const clippedCount = offers.filter(o => o.clipped).length;
  const totalSavings = offers
    .filter(o => o.clipped)
    .reduce((sum, o) => {
      if (o.originalPrice && o.discountedPrice) {
        return sum + (o.originalPrice - o.discountedPrice);
      }
      return sum + 50; // Average savings estimate
    }, 0);

  const handleClipOffer = (offerId: string) => {
    setOffers(prev => prev.map(o => 
      o.id === offerId ? { ...o, clipped: !o.clipped } : o
    ));
    
    const offer = offers.find(o => o.id === offerId);
    if (offer && !offer.clipped) {
      setShowSuccessToast(offer.title);
      setTimeout(() => setShowSuccessToast(null), 2000);
    }
  };

  const filteredOffers = offers.filter(offer => {
    const matchesSearch = offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          offer.merchantName.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === "all") return matchesSearch;
    if (selectedCategory === "nearby") return matchesSearch && parseFloat(offer.distance) < 1;
    if (selectedCategory === "flash") return matchesSearch && offer.type === "flash";
    if (selectedCategory === "ending") return matchesSearch && offer.expiresAt.includes("h");
    return matchesSearch && offer.category === selectedCategory;
  });

  return (
    <PageLayout mode="consumer">
      <Header showLogo showNotification />

      <div className="py-3 px-3 space-y-3">
        {/* Savings Summary */}
        <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Your Clipped Offers</p>
              <p className="text-2xl font-bold text-primary">{clippedCount} offers</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Potential Savings</p>
              <p className="text-2xl font-bold text-success">{formatCurrency(totalSavings)}</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search offers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 bg-secondary border-0 text-sm"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8"
            onClick={() => setShowFilters(true)}
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-full whitespace-nowrap transition-all",
                  selectedCategory === category.id
                    ? "gradient-card text-white"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-2 gap-2">
          {filteredOffers.map((offer) => {
            const isSelected = selectedOffer === offer.id;
            
            return (
              <div
                key={offer.id}
                className={cn(
                  "bg-secondary rounded-xl overflow-hidden transition-all cursor-pointer",
                  isSelected && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedOffer(isSelected ? null : offer.id)}
              >
                {/* Offer Image/Badge */}
                <div className="relative h-24 bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">{offer.merchantLogo}</span>
                  </div>
                  
                  {/* Discount Badge */}
                  <div className="absolute top-2 left-2 bg-error text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {offer.discountLabel}
                  </div>
                  
                  {/* Flash Indicator */}
                  {offer.type === "flash" && (
                    <div className="absolute top-2 right-2 bg-warning/90 text-warning-foreground p-1 rounded-full">
                      <Zap className="w-3 h-3" />
                    </div>
                  )}
                  
                  {/* Clipped Indicator */}
                  {offer.clipped && (
                    <div className="absolute bottom-2 right-2 bg-success text-white p-1 rounded-full">
                      <Heart className="w-3 h-3 fill-current" />
                    </div>
                  )}
                </div>

                {/* Offer Content */}
                <div className="p-2.5">
                  <p className="text-[10px] text-muted-foreground">{offer.merchantName}</p>
                  <h3 className="font-semibold text-sm truncate">{offer.title}</h3>
                  
                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{offer.expiresAt}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5" />
                      <span>{offer.distance}</span>
                    </div>
                  </div>

                  {/* Price if available */}
                  {offer.originalPrice && offer.discountedPrice && (
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs line-through text-muted-foreground">
                        {formatCurrency(offer.originalPrice)}
                      </span>
                      <span className="text-sm font-bold text-primary">
                        {formatCurrency(offer.discountedPrice)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Expanded Details */}
                {isSelected && (
                  <div className="px-2.5 pb-2.5 pt-0 border-t border-border">
                    <p className="text-xs text-muted-foreground mt-2">{offer.description}</p>
                    
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className={cn(
                          "flex-1 h-8 text-xs",
                          offer.clipped ? "bg-success hover:bg-success/90" : "gradient-card"
                        )}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClipOffer(offer.id);
                        }}
                      >
                        {offer.clipped ? (
                          <>
                            <Check className="w-3 h-3 mr-1" />
                            Clipped
                          </>
                        ) : (
                          <>
                            <Heart className="w-3 h-3 mr-1" />
                            Clip Offer
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Share2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredOffers.length === 0 && (
          <div className="text-center py-12">
            <Tag className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="font-medium text-muted-foreground">No offers found</p>
            <p className="text-xs text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}

        {/* My Clipped Offers Link */}
        {clippedCount > 0 && (
          <Button
            variant="outline"
            className="w-full h-12 flex items-center justify-between"
            onClick={() => {}}
          >
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-error fill-error" />
              <span>View My Clipped Offers</span>
              <span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs">{clippedCount}</span>
            </div>
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Filter Offers</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Distance</label>
                <div className="grid grid-cols-3 gap-2">
                  {["< 1 km", "< 5 km", "Any"].map((dist) => (
                    <button
                      key={dist}
                      className="p-2 bg-secondary rounded-lg text-xs text-center hover:bg-tertiary transition-colors"
                    >
                      {dist}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Offer Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {["All Offers", "Percentage Off", "Fixed Amount", "BOGO", "Flash Sales", "Cashback"].map((type) => (
                    <button
                      key={type}
                      className="p-2 bg-secondary rounded-lg text-xs text-center hover:bg-tertiary transition-colors"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full gradient-card h-11" onClick={() => setShowFilters(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50">
          <Heart className="w-4 h-4 fill-current" />
          <span className="text-sm font-medium">"{showSuccessToast}" clipped!</span>
        </div>
      )}
    </PageLayout>
  );
}
