"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  Camera,
  ChevronRight,
  CheckCircle,
  Shield,
  CreditCard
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
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [showKYC, setShowKYC] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "Jacky",
    lastName: "Machaba",
    email: "info@groway.co.za",
    phone: "+27 82 123 4567",
    idNumber: "8501015800089",
    dateOfBirth: "1985-01-01",
    address: "123 Main Street",
    city: "Johannesburg",
    province: "Gauteng",
    postalCode: "2001",
  });

  const kycStatus = {
    identity: { status: "verified", date: "2025-06-15" },
    address: { status: "verified", date: "2025-06-15" },
    bank: { status: "verified", date: "2025-06-20" },
  };

  const handleSave = () => {
    toast({ title: "Profile updated successfully" });
    setIsEditing(false);
  };

  return (
    <PageLayout mode="consumer">
      <Header showBack title="Profile" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-[#34ae7c] flex items-center justify-center text-white text-3xl font-bold">
              {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h2 className="font-semibold text-lg mt-3">{profile.firstName} {profile.lastName}</h2>
          <p className="text-sm text-muted-foreground">{profile.email}</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </div>

        {/* KYC Status */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Verification Status</CardTitle>
              <div className="flex items-center gap-1 text-green-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                Verified
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">Identity Verification</span>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">Proof of Address</span>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">Bank Verification</span>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground">First Name</label>
                <Input
                  value={profile.firstName}
                  onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                  disabled={!isEditing}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Last Name</label>
                <Input
                  value={profile.lastName}
                  onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                  disabled={!isEditing}
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Email</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  disabled={!isEditing}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Phone Number</label>
              <div className="relative mt-1">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  disabled={!isEditing}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">ID Number</label>
              <Input
                value={profile.idNumber}
                disabled
                className="mt-1 bg-secondary"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Date of Birth</label>
              <div className="relative mt-1">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="date"
                  value={profile.dateOfBirth}
                  disabled
                  className="pl-10 bg-secondary"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground">Street Address</label>
              <Input
                value={profile.address}
                onChange={(e) => setProfile({...profile, address: e.target.value})}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground">City</label>
                <Input
                  value={profile.city}
                  onChange={(e) => setProfile({...profile, city: e.target.value})}
                  disabled={!isEditing}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Province</label>
                <Input
                  value={profile.province}
                  onChange={(e) => setProfile({...profile, province: e.target.value})}
                  disabled={!isEditing}
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Postal Code</label>
              <Input
                value={profile.postalCode}
                onChange={(e) => setProfile({...profile, postalCode: e.target.value})}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        {isEditing && (
          <Button 
            onClick={handleSave}
            className="w-full bg-[#34ae7c] hover:bg-[#34ae7c]/90"
          >
            Save Changes
          </Button>
        )}
      </main>
    </PageLayout>
  );
}
