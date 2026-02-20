"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  Search,
  Plus,
  User,
  Phone,
  Banknote,
  Star,
  MoreHorizontal,
  Edit,
  Trash2,
  Send,
  CheckCircle
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const beneficiaryTypes = [
  { id: "person", label: "Person", icon: User },
  { id: "bank", label: "Bank Account", icon: Banknote },
];

const banks = [
  "FNB", "Standard Bank", "Absa", "Capitec", "Nedbank", "Discovery Bank", "TymeBank", "Bank Zero", "African Bank"
];

const initialBeneficiaries = [
  { id: "1", name: "Mom (Sarah Molefe)", type: "person", phone: "+27 82 123 4567", favorite: true },
  { id: "2", name: "Dad (John Molefe)", type: "person", phone: "+27 83 987 6543", favorite: true },
  { id: "3", name: "Sister (Lerato Molefe)", type: "person", phone: "+27 84 555 1234", favorite: false },
  { id: "4", name: "FNB Cheque Account", type: "bank", bank: "FNB", accountNumber: "6284****5678", favorite: false },
  { id: "5", name: "Capitec Savings", type: "bank", bank: "Capitec", accountNumber: "1234****9012", favorite: false },
  { id: "6", name: "Thabo Ndaba", type: "person", phone: "+27 81 222 3456", favorite: false },
];

export default function BeneficiariesPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [beneficiaries, setBeneficiaries] = useState(initialBeneficiaries);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addType, setAddType] = useState<"person" | "bank">("person");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bank, setBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<any>(null);
  const [showActions, setShowActions] = useState(false);

  const filteredBeneficiaries = beneficiaries.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (b.phone && b.phone.includes(searchQuery))
  );

  const favorites = filteredBeneficiaries.filter((b) => b.favorite);
  const others = filteredBeneficiaries.filter((b) => !b.favorite);

  const handleAdd = () => {
    if (!name) {
      toast({ title: "Enter a name", variant: "destructive" });
      return;
    }
    if (addType === "person" && !phone) {
      toast({ title: "Enter phone number", variant: "destructive" });
      return;
    }
    if (addType === "bank" && (!bank || !accountNumber)) {
      toast({ title: "Enter bank details", variant: "destructive" });
      return;
    }

    const newBeneficiary = {
      id: Date.now().toString(),
      name,
      type: addType,
      phone: addType === "person" ? phone : undefined,
      bank: addType === "bank" ? bank : undefined,
      accountNumber: addType === "bank" ? accountNumber.replace(/\d(?=.{4})/g, "*") : undefined,
      favorite: false,
    };

    setBeneficiaries([...beneficiaries, newBeneficiary]);
    setShowAddModal(false);
    setName("");
    setPhone("");
    setBank("");
    setAccountNumber("");
    toast({ title: "Beneficiary added successfully" });
  };

  const handleToggleFavorite = (id: string) => {
    setBeneficiaries(beneficiaries.map((b) =>
      b.id === id ? { ...b, favorite: !b.favorite } : b
    ));
  };

  const handleDelete = (id: string) => {
    setBeneficiaries(beneficiaries.filter((b) => b.id !== id));
    setShowActions(false);
    toast({ title: "Beneficiary deleted" });
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Beneficiaries" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search beneficiaries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Add Button */}
        <Button 
          onClick={() => setShowAddModal(true)}
          className="w-full mb-4 bg-[#34ae7c] hover:bg-[#34ae7c]/90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Beneficiary
        </Button>

        {/* Favorites */}
        {favorites.length > 0 && (
          <Card className="mb-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                Favorites
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {favorites.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-3 p-4 border-b last:border-0 hover:bg-secondary/50"
                >
                  <div className="w-10 h-10 rounded-full bg-[#34ae7c] flex items-center justify-center text-white font-medium">
                    {b.type === "person" ? b.name.charAt(0) : <Banknote className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{b.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {b.type === "person" ? b.phone : `${b.bank} • ${b.accountNumber}`}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Link href={`/consumer/send?to=${b.phone || b.accountNumber}`}>
                      <Button size="sm" variant="ghost">
                        <Send className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => {
                        setSelectedBeneficiary(b);
                        setShowActions(true);
                      }}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* All Beneficiaries */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">All Beneficiaries ({others.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {others.length > 0 ? (
              others.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-3 p-4 border-b last:border-0 hover:bg-secondary/50"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-medium">
                    {b.type === "person" ? b.name.charAt(0) : <Banknote className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{b.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {b.type === "person" ? b.phone : `${b.bank} • ${b.accountNumber}`}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Link href={`/consumer/send?to=${b.phone || b.accountNumber}`}>
                      <Button size="sm" variant="ghost">
                        <Send className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => {
                        setSelectedBeneficiary(b);
                        setShowActions(true);
                      }}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-muted-foreground">No beneficiaries found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Add Beneficiary Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Beneficiary</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {beneficiaryTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setAddType(type.id as "person" | "bank")}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                      addType === type.id ? "border-[#34ae7c] bg-[#34ae7c]/10" : "border-gray-200"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="text-xs text-muted-foreground">Name / Nickname</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                className="mt-1"
              />
            </div>

            {addType === "person" && (
              <div>
                <label className="text-xs text-muted-foreground">Phone Number</label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82 123 4567"
                    className="pl-10"
                  />
                </div>
              </div>
            )}

            {addType === "bank" && (
              <>
                <div>
                  <label className="text-xs text-muted-foreground">Bank</label>
                  <Select value={bank} onValueChange={setBank}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select bank" />
                    </SelectTrigger>
                    <SelectContent>
                      {banks.map((b) => (
                        <SelectItem key={b} value={b}>{b}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Account Number</label>
                  <Input
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter account number"
                    className="mt-1"
                  />
                </div>
              </>
            )}

            <Button onClick={handleAdd} className="w-full bg-[#34ae7c]">
              Add Beneficiary
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Actions Modal */}
      <Dialog open={showActions} onOpenChange={setShowActions}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{selectedBeneficiary?.name}</DialogTitle>
            <DialogDescription>
              {selectedBeneficiary?.type === "person" ? selectedBeneficiary?.phone : `${selectedBeneficiary?.bank} • ${selectedBeneficiary?.accountNumber}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => {
                handleToggleFavorite(selectedBeneficiary?.id);
                setShowActions(false);
              }}
            >
              <Star className={`w-4 h-4 mr-2 ${selectedBeneficiary?.favorite ? "fill-yellow-500 text-yellow-500" : ""}`} />
              {selectedBeneficiary?.favorite ? "Remove from Favorites" : "Add to Favorites"}
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => toast({ title: "Edit feature coming soon" })}
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Details
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-red-600"
              onClick={() => handleDelete(selectedBeneficiary?.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Beneficiary
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
