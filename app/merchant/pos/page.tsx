"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search, Plus, Minus, Trash2, User, CreditCard, Smartphone, Banknote, QrCode,
  Check, ChevronRight, X, Phone, MessageCircle, Scan, Camera, Scale,
  UtensilsCrossed, ShoppingBag, Scissors, Package, Clock, Star, Tag,
  DollarSign, Wallet, ArrowRight, ShoppingCart, MapPin, Home, ShoppingBasket
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  restaurantMenuItems, groceryProducts, salonServices, retailProducts,
  MenuItem, GroceryProduct, SalonService, RetailProduct,
  getCategoriesByBusinessType
} from "@/lib/mock-data";
import { useVerticalConfig, BusinessType } from "@/contexts/VerticalContext";
import { MenuModifierModal } from "@/components/pos/menu-modifier-modal";
import { WeightEntryModal } from "@/components/pos/weight-entry-modal";
import { ServiceSelectionModal } from "@/components/pos/service-selection-modal";
import { VariantSelectionModal } from "@/components/pos/variant-selection-modal";
import { cn } from "@/lib/utils";

// Unified cart item type
interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  totalPrice: number;
  type: "menu" | "grocery" | "service" | "retail" | "generic";
  metadata?: {
    weight?: number;
    modifiers?: Record<string, string[]>;
    staffId?: string;
    duration?: number;
    variantId?: string;
    variantName?: string;
    notes?: string;
  };
}

type Step = "select_type" | "restaurant_mode" | "cart" | "payment" | "customer" | "qr_payment" | "receipt" | "success";
type ModalType = "modifier" | "weight" | "service" | "variant" | null;
type RestaurantDiningMode = "takeaway" | "eat_in" | null;

export default function VerticalPOSPage() {
  const { config, setBusinessType } = useVerticalConfig();
  
  // ALWAYS start with select_type step when navigating to POS
  const [step, setStep] = useState<Step>("select_type");
  const [sessionBusinessType, setSessionBusinessType] = useState<BusinessType | null>(null);
  const [restaurantDiningMode, setRestaurantDiningMode] = useState<RestaurantDiningMode>(null);
  const [tableNumber, setTableNumber] = useState<string>("");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<{name: string; phone: string} | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [receiptMethod, setReceiptMethod] = useState<"whatsapp" | "sms" | "none">("none");
  const [customerPhoneForReceipt, setCustomerPhoneForReceipt] = useState("");

  // Modal state
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | GroceryProduct | SalonService | RetailProduct | null>(null);

  // Use session business type for this POS session
  const businessType = sessionBusinessType;

  // Handle business type selection
  const handleBusinessTypeSelect = (type: BusinessType) => {
    setSessionBusinessType(type);
    setBusinessType(type); // Also persist to context
    
    // For restaurant, go to dining mode selection first
    if (type === "restaurant") {
      setStep("restaurant_mode");
    } else {
      setStep("cart");
    }
    
    // Reset cart when changing business type
    setCart([]);
    setSelectedCategory("All");
  };

  // Handle restaurant dining mode selection
  const handleRestaurantModeSelect = (mode: RestaurantDiningMode) => {
    setRestaurantDiningMode(mode);
    if (mode === "takeaway") {
      setTableNumber("");
    }
    setStep("cart");
  };

  // Get products based on business type
  const products = useMemo(() => {
    if (!businessType) return [];
    switch (businessType) {
      case "restaurant":
        return restaurantMenuItems.filter(item => item.available);
      case "grocery":
        return groceryProducts.filter(item => item.inStock);
      case "services":
        return salonServices.filter(item => item.available);
      case "retail":
      default:
        return retailProducts.filter(item => item.inStock);
    }
  }, [businessType]);

  const categories = useMemo(() => businessType ? getCategoriesByBusinessType(businessType) : [], [businessType]);

  const filteredProducts = useMemo(() => {
    return products.filter((product: any) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           (product.description?.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesBarcode = 'barcode' in product && product.barcode?.includes(searchQuery);
      return matchesCategory && (matchesSearch || matchesBarcode);
    });
  }, [products, selectedCategory, searchQuery]);

  // Handle product click based on business type
  const handleProductClick = (product: any) => {
    if (!businessType) return;
    switch (businessType) {
      case "restaurant":
        if ('modifiers' in product && product.modifiers && product.modifiers.length > 0) {
          setSelectedItem(product);
          setModalType("modifier");
        } else {
          addToCartDirect(product);
        }
        break;
      case "grocery":
        if ('requiresWeighing' in product && product.requiresWeighing) {
          setSelectedItem(product);
          setModalType("weight");
        } else {
          addToCartDirect(product);
        }
        break;
      case "services":
        setSelectedItem(product);
        setModalType("service");
        break;
      case "retail":
        if ('variants' in product && product.variants && product.variants.length > 0) {
          setSelectedItem(product);
          setModalType("variant");
        } else {
          addToCartDirect(product);
        }
        break;
      default:
        addToCartDirect(product);
    }
  };

  // Direct add to cart
  const addToCartDirect = (product: any) => {
    const price = 'price' in product ? product.price : 
                  'pricePerUnit' in product ? product.pricePerUnit : 
                  'pricePerKg' in product ? product.pricePerKg : 0;

    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex >= 0) {
      updateQuantity(product.id, 1);
    } else {
      setCart([...cart, {
        id: product.id,
        name: product.name,
        quantity: 1,
        price: price,
        totalPrice: price,
        type: (businessType || "retail") as any
      }]);
    }
  };

  // Add with modifiers (restaurant)
  const addWithModifiers = (item: MenuItem, modifiers: Record<string, string[]>) => {
    let total = item.price;
    item.modifiers?.forEach(mod => {
      const selected = modifiers[mod.id] || [];
      selected.forEach(optId => {
        const option = mod.options.find(o => o.id === optId);
        if (option) total += option.price;
      });
    });

    const cartItem: CartItem = {
      id: `${item.id}_${Date.now()}`,
      name: item.name,
      quantity: 1,
      price: total,
      totalPrice: total,
      type: "menu",
      metadata: { modifiers }
    };
    setCart([...cart, cartItem]);
    closeModal();
  };

  // Add with weight (grocery)
  const addWithWeight = (product: GroceryProduct, weight: number, totalPrice: number) => {
    const cartItem: CartItem = {
      id: `${product.id}_${Date.now()}`,
      name: `${product.name} (${weight.toFixed(2)}kg)`,
      quantity: 1,
      price: totalPrice,
      totalPrice: totalPrice,
      type: "grocery",
      metadata: { weight }
    };
    setCart([...cart, cartItem]);
    closeModal();
  };

  // Add service (salon/spa)
  const addService = (service: SalonService, staffId: string, duration: number, price: number) => {
    const cartItem: CartItem = {
      id: `${service.id}_${Date.now()}`,
      name: service.name,
      quantity: 1,
      price: price,
      totalPrice: price,
      type: "service",
      metadata: { staffId, duration }
    };
    setCart([...cart, cartItem]);
    closeModal();
  };

  // Add with variant (retail)
  const addWithVariant = (product: RetailProduct, variantId: string, quantity: number, totalPrice: number) => {
    const variant = product.variants?.find(v => v.id === variantId);
    const cartItem: CartItem = {
      id: `${product.id}_${variantId}_${Date.now()}`,
      name: `${product.name}${variant ? ` - ${variant.value}` : ''}`,
      quantity: quantity,
      price: product.price,
      totalPrice: totalPrice,
      type: "retail",
      metadata: { variantId, variantName: variant?.value }
    };
    setCart([...cart, cartItem]);
    closeModal();
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedItem(null);
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === itemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta), totalPrice: (item.quantity + delta) * item.price }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const vat = subtotal * 0.15;
  const total = subtotal + vat;

  // Get business type specific UI config
  const getBusinessUI = () => {
    switch (businessType) {
      case "restaurant":
        return {
          icon: UtensilsCrossed,
          color: "text-orange-500",
          bgColor: "bg-orange-500/20",
          title: "Restaurant POS",
          emptyIcon: UtensilsCrossed,
          emptyText: "Select menu items to start an order"
        };
      case "grocery":
        return {
          icon: Scale,
          color: "text-green-500",
          bgColor: "bg-green-500/20",
          title: "Grocery POS",
          emptyIcon: ShoppingBag,
          emptyText: "Scan or select products"
        };
      case "services":
        return {
          icon: Scissors,
          color: "text-purple-500",
          bgColor: "bg-purple-500/20",
          title: "Services POS",
          emptyIcon: Scissors,
          emptyText: "Select services to book"
        };
      case "retail":
      default:
        return {
          icon: Package,
          color: "text-blue-500",
          bgColor: "bg-blue-500/20",
          title: "Retail POS",
          emptyIcon: Package,
          emptyText: "Scan or select products"
        };
    }
  };

  const uiConfig = getBusinessUI();

  // Handle payment flow
  const handlePayment = () => {
    if (selectedPayment === "qr") {
      setStep("qr_payment");
    } else {
      setStep("receipt");
    }
  };

  const handleCompletePayment = () => {
    setStep("success");
  };

  const handleNewSale = () => {
    // Go back to business type selection for new sale
    setStep("select_type");
    setCart([]);
    setSelectedPayment(null);
    setSelectedCustomer(null);
    setReceiptMethod("none");
    setCustomerPhoneForReceipt("");
    setSessionBusinessType(null);
    setRestaurantDiningMode(null);
    setTableNumber("");
  };

  // Product card renderer
  const renderProductCard = (product: any) => {
    const inCart = cart.some(item => item.id.startsWith(product.id));
    
    if (businessType === "restaurant") {
      return (
        <button
          key={product.id}
          onClick={() => handleProductClick(product)}
          className={cn(
            "relative bg-secondary rounded-xl p-3 text-left transition-all active:scale-95",
            inCart && "ring-2 ring-primary"
          )}
        >
          <div className="flex items-start justify-between mb-1">
            <span className="text-xs bg-orange-500/20 text-orange-600 px-1.5 py-0.5 rounded">
              {product.category}
            </span>
            {product.popular && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
          </div>
          <p className="font-medium text-sm truncate">{product.name}</p>
          <p className="text-xs text-muted-foreground truncate">{product.description}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-primary font-bold">R{product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />{product.preparationTime}m
            </div>
          </div>
          {inCart && (
            <div className="absolute top-1 right-1 w-5 h-5 rounded-full gradient-card flex items-center justify-center text-white text-xs font-bold">
              <Check className="w-3 h-3" />
            </div>
          )}
        </button>
      );
    }

    if (businessType === "grocery") {
      const priceDisplay = product.requiresWeighing 
        ? `R${product.pricePerKg.toFixed(2)}/kg`
        : `R${product.pricePerUnit.toFixed(2)}`;
      
      return (
        <button
          key={product.id}
          onClick={() => handleProductClick(product)}
          className={cn(
            "relative bg-secondary rounded-xl p-3 text-left transition-all active:scale-95",
            inCart && "ring-2 ring-primary"
          )}
        >
          <div className="flex items-start justify-between mb-1">
            <span className="text-xs bg-green-500/20 text-green-600 px-1.5 py-0.5 rounded">
              {product.category}
            </span>
            {product.requiresWeighing && <Scale className="w-3 h-3 text-green-500" />}
          </div>
          <p className="font-medium text-sm truncate">{product.name}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-primary font-bold text-sm">{priceDisplay}</p>
            <span className="text-xs text-muted-foreground">{product.currentStock} in stock</span>
          </div>
          {inCart && (
            <div className="absolute top-1 right-1 w-5 h-5 rounded-full gradient-card flex items-center justify-center text-white text-xs font-bold">
              <Check className="w-3 h-3" />
            </div>
          )}
        </button>
      );
    }

    if (businessType === "services") {
      return (
        <button
          key={product.id}
          onClick={() => handleProductClick(product)}
          className={cn(
            "relative bg-secondary rounded-xl p-3 text-left transition-all active:scale-95",
            inCart && "ring-2 ring-primary"
          )}
        >
          <div className="flex items-start justify-between mb-1">
            <span className="text-xs bg-purple-500/20 text-purple-600 px-1.5 py-0.5 rounded">
              {product.category}
            </span>
            {product.popular && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
          </div>
          <p className="font-medium text-sm truncate">{product.name}</p>
          <p className="text-xs text-muted-foreground truncate">{product.description}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-primary font-bold">
              {product.priceRange ? `R${product.priceRange.min}-R${product.priceRange.max}` : `R${product.price.toFixed(2)}`}
            </p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />{product.duration}m
            </div>
          </div>
          {inCart && (
            <div className="absolute top-1 right-1 w-5 h-5 rounded-full gradient-card flex items-center justify-center text-white text-xs font-bold">
              <Check className="w-3 h-3" />
            </div>
          )}
        </button>
      );
    }

    // Retail
    return (
      <button
        key={product.id}
        onClick={() => handleProductClick(product)}
        className={cn(
          "relative bg-secondary rounded-xl p-3 text-left transition-all active:scale-95",
          inCart && "ring-2 ring-primary"
        )}
      >
        {product.originalPrice && (
          <div className="absolute top-1 left-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </div>
        )}
        <div className="flex items-start justify-between mb-1">
          <span className="text-xs bg-blue-500/20 text-blue-600 px-1.5 py-0.5 rounded">
            {product.category}
          </span>
          {product.variants && <Tag className="w-3 h-3 text-muted-foreground" />}
        </div>
        <p className="font-medium text-sm truncate mt-1">{product.name}</p>
        <p className="text-xs text-muted-foreground truncate">{product.brand}</p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <p className="text-primary font-bold">R{product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-xs text-muted-foreground line-through">R{product.originalPrice.toFixed(2)}</p>
            )}
          </div>
          <span className="text-xs text-muted-foreground">{product.stock} left</span>
        </div>
        {inCart && (
          <div className="absolute top-1 right-1 w-5 h-5 rounded-full gradient-card flex items-center justify-center text-white text-xs font-bold">
            <Check className="w-3 h-3" />
          </div>
        )}
      </button>
    );
  };

  // Business Type Selection Screen
  if (step === "select_type") {
    return (
      <PageLayout mode="merchant">
        <Header title="Start New Sale" />
        <div className="flex flex-col items-center justify-center py-8 px-4">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Start New Sale</h2>
            <p className="text-muted-foreground text-center max-w-xs">
              Select your business type to proceed
            </p>
          </div>

          <div className="w-full max-w-md space-y-3">
            <button
              onClick={() => handleBusinessTypeSelect("restaurant")}
              className="w-full p-4 rounded-2xl border-2 border-border bg-gradient-to-br from-orange-500/10 to-orange-600/5 hover:border-orange-500/50 transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center">
                <span className="text-2xl">🍽️</span>
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Restaurant</h3>
                <p className="text-sm text-muted-foreground">Restaurants, cafes, takeaways</p>
              </div>
              <ArrowRight className="w-5 h-5 text-orange-500" />
            </button>

            <button
              onClick={() => handleBusinessTypeSelect("grocery")}
              className="w-full p-4 rounded-2xl border-2 border-border bg-gradient-to-br from-green-500/10 to-green-600/5 hover:border-green-500/50 transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center">
                <span className="text-2xl">🛒</span>
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Grocery / Supermarket</h3>
                <p className="text-sm text-muted-foreground">Supermarkets, produce, butcheries</p>
              </div>
              <ArrowRight className="w-5 h-5 text-green-500" />
            </button>

            <button
              onClick={() => handleBusinessTypeSelect("services")}
              className="w-full p-4 rounded-2xl border-2 border-border bg-gradient-to-br from-purple-500/10 to-purple-600/5 hover:border-purple-500/50 transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center">
                <span className="text-2xl">💆</span>
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Services</h3>
                <p className="text-sm text-muted-foreground">Salons, spas, professional services</p>
              </div>
              <ArrowRight className="w-5 h-5 text-purple-500" />
            </button>

            <button
              onClick={() => handleBusinessTypeSelect("retail")}
              className="w-full p-4 rounded-2xl border-2 border-border bg-gradient-to-br from-blue-500/10 to-blue-600/5 hover:border-blue-500/50 transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center">
                <span className="text-2xl">🏪</span>
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Retail</h3>
                <p className="text-sm text-muted-foreground">Clothing, electronics, general retail</p>
              </div>
              <ArrowRight className="w-5 h-5 text-blue-500" />
            </button>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Restaurant Dining Mode Selection Screen
  if (step === "restaurant_mode") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("select_type")} title="Restaurant Order" />
        <div className="flex flex-col items-center justify-center py-8 px-4">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4">
              <UtensilsCrossed className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Select Order Type</h2>
            <p className="text-muted-foreground text-center max-w-xs">
              Choose whether this is for dine-in or takeaway
            </p>
          </div>

          <div className="w-full max-w-md space-y-3">
            {/* Eat-In Option */}
            <button
              onClick={() => handleRestaurantModeSelect("eat_in")}
              className="w-full p-5 rounded-2xl border-2 border-border bg-gradient-to-br from-emerald-500/10 to-teal-600/5 hover:border-emerald-500/50 transition-all flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                <Home className="w-8 h-8 text-emerald-500" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-lg">Eat In</h3>
                <p className="text-sm text-muted-foreground">Customer will dine at the restaurant</p>
              </div>
              <ArrowRight className="w-5 h-5 text-emerald-500" />
            </button>

            {/* Takeaway Option */}
            <button
              onClick={() => handleRestaurantModeSelect("takeaway")}
              className="w-full p-5 rounded-2xl border-2 border-border bg-gradient-to-br from-amber-500/10 to-orange-600/5 hover:border-amber-500/50 transition-all flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center">
                <ShoppingBasket className="w-8 h-8 text-amber-500" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-lg">Takeaway</h3>
                <p className="text-sm text-muted-foreground">Customer will collect and take away</p>
              </div>
              <ArrowRight className="w-5 h-5 text-amber-500" />
            </button>
          </div>

          {/* Info Card */}
          <div className="w-full max-w-md mt-6 p-4 bg-secondary rounded-xl">
            <p className="text-sm text-muted-foreground text-center">
              <MapPin className="w-4 h-4 inline-block mr-1" />
              Table numbers can be assigned after selecting "Eat In"
            </p>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Success Screen
  if (step === "success") {
    return (
      <PageLayout mode="merchant">
        <Header showBack title="Payment Complete" />
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="w-20 h-20 rounded-full gradient-card flex items-center justify-center mb-6 pulse-glow">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Payment Received!</h2>
          <p className="text-muted-foreground text-center mb-6">
            {formatCurrency(total)} via {selectedPayment === "qr" ? "QR Payment" : selectedPayment}
          </p>

          <div className="w-full max-w-sm bg-secondary rounded-2xl p-4 space-y-3">
            {/* Restaurant Order Type */}
            {businessType === "restaurant" && restaurantDiningMode && (
              <div className="flex items-center gap-2 pb-2 border-b border-border">
                {restaurantDiningMode === "eat_in" ? (
                  <>
                    <Home className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">Eat In {tableNumber && `- Table ${tableNumber}`}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBasket className="w-4 h-4 text-amber-500" />
                    <span className="text-sm">Takeaway</span>
                  </>
                )}
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Items</span>
              <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </div>
            {selectedCustomer && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Customer</span>
                <span>{selectedCustomer.name}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">VAT (15%)</span>
              <span>{formatCurrency(vat)}</span>
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-primary">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm mt-6 space-y-3">
            <Button className="w-full gradient-card h-14 text-lg font-semibold" onClick={handleNewSale}>
              <Plus className="w-5 h-5 mr-2" />
              New Sale
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Receipt Screen
  if (step === "receipt") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("payment")} title="Send Receipt" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-secondary rounded-2xl p-4 text-center">
            <p className="text-muted-foreground mb-1">Amount Paid</p>
            <p className="text-3xl font-bold text-primary">{formatCurrency(total)}</p>
          </div>

          <h3 className="font-semibold">Send E-Receipt</h3>
          
          <div className="space-y-3">
            <button
              onClick={() => setReceiptMethod("whatsapp")}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all active:scale-[0.98]",
                receiptMethod === "whatsapp" ? "border-primary bg-primary/10" : "border-border bg-secondary"
              )}
            >
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-green-500" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">WhatsApp</p>
                <p className="text-sm text-muted-foreground">Send receipt via WhatsApp</p>
              </div>
              {receiptMethod === "whatsapp" && <Check className="w-5 h-5 text-primary" />}
            </button>

            <button
              onClick={() => setReceiptMethod("sms")}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all active:scale-[0.98]",
                receiptMethod === "sms" ? "border-primary bg-primary/10" : "border-border bg-secondary"
              )}
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Phone className="w-6 h-6 text-blue-500" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">SMS</p>
                <p className="text-sm text-muted-foreground">Send receipt via SMS</p>
              </div>
              {receiptMethod === "sms" && <Check className="w-5 h-5 text-primary" />}
            </button>

            <button
              onClick={() => setReceiptMethod("none")}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all active:scale-[0.98]",
                receiptMethod === "none" ? "border-primary bg-primary/10" : "border-border bg-secondary"
              )}
            >
              <div className="w-12 h-12 rounded-full bg-muted/20 flex items-center justify-center">
                <X className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">No Receipt</p>
                <p className="text-sm text-muted-foreground">Skip sending receipt</p>
              </div>
              {receiptMethod === "none" && <Check className="w-5 h-5 text-primary" />}
            </button>
          </div>

          {(receiptMethod === "whatsapp" || receiptMethod === "sms") && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Customer Phone Number</label>
              <div className="flex gap-2">
                <div className="flex items-center px-4 bg-secondary rounded-xl border border-border">
                  <span className="text-muted-foreground">+27</span>
                </div>
                <Input
                  value={customerPhoneForReceipt}
                  onChange={(e) => setCustomerPhoneForReceipt(e.target.value.replace(/\D/g, "").slice(0, 9))}
                  placeholder="82 123 4567"
                  className="flex-1 h-12"
                />
              </div>
            </div>
          )}

          <Button
            className="w-full gradient-card h-14"
            onClick={handleCompletePayment}
            disabled={(receiptMethod === "whatsapp" || receiptMethod === "sms") && customerPhoneForReceipt.length < 9}
          >
            {receiptMethod === "none" ? "Complete" : `Send via ${receiptMethod === "whatsapp" ? "WhatsApp" : "SMS"}`}
          </Button>
        </div>
      </PageLayout>
    );
  }

  // QR Payment Screen
  if (step === "qr_payment") {
    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("payment")} title="QR Payment" />
        <div className="py-4 px-4 space-y-4">
          <div className="bg-secondary rounded-2xl p-4 text-center">
            <p className="text-muted-foreground mb-1">Amount to Pay</p>
            <p className="text-3xl font-bold text-primary">{formatCurrency(total)}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 flex flex-col items-center">
            <p className="text-black text-sm mb-4 font-medium">Scan this QR code to pay</p>
            <div className="w-48 h-48 bg-black rounded-xl flex items-center justify-center">
              <div className="w-44 h-44 bg-white rounded-lg p-2">
                <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-0.5">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} className={cn("rounded-sm", Math.random() > 0.4 ? "bg-black" : "bg-white")} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-black text-xs mt-4 text-center">Scan with any SA banking app or Groway Wallet</p>
          </div>

          <Button className="w-full gradient-card h-14" onClick={() => setStep("receipt")}>
            Payment Received
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Payment Selection Screen
  if (step === "payment") {
    const paymentMethods = [
      { id: "cash", icon: Banknote, label: "Cash", color: "bg-green-500/20", iconColor: "text-green-500" },
      { id: "card", icon: CreditCard, label: "Card", color: "bg-blue-500/20", iconColor: "text-blue-500" },
      { id: "wallet", icon: Smartphone, label: "Groway Wallet", color: "bg-primary/20", iconColor: "text-primary" },
      { id: "qr", icon: QrCode, label: "QR Payment", color: "bg-purple-500/20", iconColor: "text-purple-500" },
    ];

    return (
      <PageLayout mode="merchant">
        <Header showBack onBack={() => setStep("cart")} title="Accept Payment" />
        <div className="py-4 px-4 space-y-4">
          {/* Prominent Total Display */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-white text-center">
            <p className="text-white/80 text-sm mb-1">Amount Due</p>
            <p className="text-4xl font-bold">{formatCurrency(total)}</p>
          </div>

          {/* Restaurant Order Type Indicator */}
          {businessType === "restaurant" && restaurantDiningMode && (
            <div className="bg-secondary rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {restaurantDiningMode === "eat_in" ? (
                  <>
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Home className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Eat In Order</p>
                      {tableNumber && <p className="text-xs text-muted-foreground">Table {tableNumber}</p>}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <ShoppingBasket className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Takeaway Order</p>
                      <p className="text-xs text-muted-foreground">For collection</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          <div className="bg-secondary rounded-2xl p-4">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatCurrency(item.totalPrice)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-3 pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">VAT (15%)</span>
                <span>{formatCurrency(vat)}</span>
              </div>
            </div>
          </div>

          <button 
            className="w-full flex items-center gap-4 p-4 bg-secondary rounded-xl hover:bg-tertiary transition-colors active:scale-[0.98]"
            onClick={() => {/* Could open customer selection */}}
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              {selectedCustomer ? (
                <span className="font-bold text-primary">{selectedCustomer.name.charAt(0)}</span>
              ) : (
                <User className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium">{selectedCustomer?.name || "Add Customer"}</p>
              <p className="text-sm text-muted-foreground">
                {selectedCustomer ? selectedCustomer.phone : "Link loyalty account for rewards"}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <div>
            <h3 className="font-semibold mb-3">Select Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={cn(
                      "flex items-center gap-3 p-4 rounded-xl border-2 transition-all active:scale-95",
                      selectedPayment === method.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-secondary hover:bg-tertiary"
                    )}
                  >
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", method.color)}>
                      <Icon className={cn("w-5 h-5", method.iconColor)} />
                    </div>
                    <span className="font-medium text-sm">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prominent Pay Button */}
          <Button
            className="w-full h-16 text-xl font-bold gradient-card"
            disabled={!selectedPayment}
            onClick={handlePayment}
          >
            <DollarSign className="w-6 h-6 mr-2" />
            Accept Payment - {formatCurrency(total)}
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Main Cart Screen
  return (
    <PageLayout mode="merchant" hideNav>
      <Header 
        title={uiConfig.title}
        showBack
        onBack={() => {
          if (businessType === "restaurant") {
            setStep("restaurant_mode");
          } else {
            setStep("select_type");
          }
        }}
        rightContent={
          <div className="flex items-center gap-2">
            <button 
              className={cn("px-3 py-1.5 rounded-full text-xs font-medium", uiConfig.bgColor)}
              onClick={() => setStep("select_type")}
            >
              Change Type
            </button>
            <button 
              className={cn("w-10 h-10 rounded-full flex items-center justify-center", uiConfig.bgColor)}
              onClick={() => setShowScanner(true)}
            >
              <Scan className={cn("w-5 h-5", uiConfig.color)} />
            </button>
          </div>
        }
      />

      <div className="flex flex-col h-[calc(100vh-60px)]">
        {/* Restaurant Dining Mode Indicator */}
        {businessType === "restaurant" && restaurantDiningMode && (
          <div className="px-3 py-2 border-b border-border bg-secondary/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {restaurantDiningMode === "eat_in" ? (
                  <>
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Home className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Eat In</p>
                      {tableNumber ? (
                        <p className="text-xs text-muted-foreground">Table {tableNumber}</p>
                      ) : (
                        <button 
                          className="text-xs text-primary font-medium"
                          onClick={() => {/* Show table selector */}}
                        >
                          + Add Table
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <ShoppingBasket className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Takeaway</p>
                      <p className="text-xs text-muted-foreground">For collection</p>
                    </div>
                  </>
                )}
              </div>
              {/* Table Number Selector for Eat-In */}
              {restaurantDiningMode === "eat_in" && (
                <div className="flex items-center gap-2">
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="h-8 px-2 bg-secondary rounded-lg border border-border text-sm"
                  >
                    <option value="">Select Table</option>
                    {[...Array(20)].map((_, i) => (
                      <option key={i + 1} value={String(i + 1)}>Table {i + 1}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Top: Search + Categories */}
        <div className="p-3 space-y-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search or scan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 bg-secondary border-0 text-sm"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                  selectedCategory === category
                    ? "gradient-card text-white"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Middle: Products Grid */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="grid grid-cols-2 gap-2">
            {filteredProducts.map(renderProductCard)}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <uiConfig.emptyIcon className={cn("w-12 h-12 mx-auto mb-2", uiConfig.color)} />
              <p className="text-muted-foreground">{uiConfig.emptyText}</p>
            </div>
          )}
        </div>

        {/* Bottom: Cart Summary with Prominent Pay Button */}
        {cart.length > 0 && (
          <div className="border-t border-border bg-background p-3 space-y-3">
            {/* Cart Items Preview */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {cart.map((item) => (
                <div key={item.id} className="flex-shrink-0 bg-secondary rounded-lg p-2 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-tertiary flex items-center justify-center active:scale-90"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-semibold text-sm w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-tertiary flex items-center justify-center active:scale-90"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="text-xs font-medium truncate max-w-[60px]">{item.name}</span>
                  <button onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="w-3 h-3 text-muted-foreground" />
                  </button>
                </div>
              ))}
            </div>

            {/* Total & Prominent Pay Button */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{cart.length} items</p>
                <p className="text-xl font-bold text-primary">{formatCurrency(total)}</p>
              </div>
              <Button
                className="h-14 px-8 text-lg font-bold gradient-card"
                onClick={() => setStep("payment")}
              >
                <Wallet className="w-5 h-5 mr-2" />
                Accept Payment
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col">
          <div className="p-4 flex items-center justify-between">
            <h3 className="text-white font-semibold">Scan Barcode</h3>
            <Button variant="ghost" size="icon" className="text-white" onClick={() => setShowScanner(false)}>
              <X className="w-6 h-6" />
            </Button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center px-8">
            <div className="w-64 h-48 border-2 border-white/50 rounded-2xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary animate-pulse"></div>
              <Camera className="w-12 h-12 text-white/50" />
            </div>
            <p className="text-white/70 text-sm mt-6 text-center">Point camera at product barcode</p>
          </div>
          <div className="p-4 space-y-2">
            <Button 
              className="w-full gradient-card h-12"
              onClick={() => {
                if (filteredProducts.length > 0) {
                  const randomProduct = filteredProducts[Math.floor(Math.random() * filteredProducts.length)];
                  handleProductClick(randomProduct);
                }
                setShowScanner(false);
              }}
            >
              Simulate Scan
            </Button>
            <Button variant="outline" className="w-full h-12 text-white border-white/30" onClick={() => setShowScanner(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Modals */}
      {modalType === "modifier" && selectedItem && 'modifiers' in selectedItem && (
        <MenuModifierModal
          item={selectedItem as MenuItem}
          onAdd={addWithModifiers}
          onClose={closeModal}
        />
      )}

      {modalType === "weight" && selectedItem && 'requiresWeighing' in selectedItem && (
        <WeightEntryModal
          product={selectedItem as GroceryProduct}
          onAdd={addWithWeight}
          onClose={closeModal}
        />
      )}

      {modalType === "service" && selectedItem && 'duration' in selectedItem && (
        <ServiceSelectionModal
          service={selectedItem as SalonService}
          onAdd={addService}
          onClose={closeModal}
        />
      )}

      {modalType === "variant" && selectedItem && 'variants' in selectedItem && (
        <VariantSelectionModal
          product={selectedItem as RetailProduct}
          onAdd={addWithVariant}
          onClose={closeModal}
        />
      )}
    </PageLayout>
  );
}
