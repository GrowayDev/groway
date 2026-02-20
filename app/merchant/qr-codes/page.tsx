"use client";

import { useState } from "react";
import { QrCode, Download, Share2, Plus, Copy, Check, Trash2, Eye, DollarSign, X } from "lucide-react";
import { Header } from "@/components/shared/header";
import { PageLayout } from "@/components/shared/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface QRCode {
  id: string;
  name: string;
  type: "static" | "dynamic";
  amount: number | null;
  createdAt: string;
  scans: number;
  totalCollected: number;
  active: boolean;
}

export default function QRCodesPage() {
  const [selectedQR, setSelectedQR] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [newQR, setNewQR] = useState({
    name: "",
    type: "static" as "static" | "dynamic",
    amount: "",
  });
  const [qrCodes, setQRCodes] = useState<QRCode[]>([
    { id: "qr_001", name: "Main Till", type: "static", amount: null, createdAt: "2024-01-10", scans: 456, totalCollected: 89000, active: true },
    { id: "qr_002", name: "Second Till", type: "static", amount: null, createdAt: "2024-01-12", scans: 234, totalCollected: 45000, active: true },
    { id: "qr_003", name: "R100 Special", type: "dynamic", amount: 100, createdAt: "2024-01-15", scans: 89, totalCollected: 8900, active: true },
  ]);

  const totalScans = qrCodes.reduce((sum, qr) => sum + qr.scans, 0);
  const totalCollected = qrCodes.reduce((sum, qr) => sum + qr.totalCollected, 0);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCreateQR = () => {
    if (newQR.name) {
      const qr: QRCode = {
        id: `qr_${Date.now().toString().slice(-6)}`,
        name: newQR.name,
        type: newQR.type,
        amount: newQR.type === "dynamic" ? parseInt(newQR.amount) || 0 : null,
        createdAt: new Date().toISOString().split('T')[0],
        scans: 0,
        totalCollected: 0,
        active: true,
      };
      setQRCodes([qr, ...qrCodes]);
      setNewQR({ name: "", type: "static", amount: "" });
      setShowCreateModal(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 2000);
    }
  };

  return (
    <PageLayout mode="merchant">
      <Header showBack title="QR Code Management" />

      <div className="py-3 px-3 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold">{qrCodes.length}</p>
            <p className="text-[10px] text-muted-foreground">Total QRs</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-primary">{totalScans}</p>
            <p className="text-[10px] text-muted-foreground">Scans</p>
          </div>
          <div className="bg-secondary rounded-xl p-2.5 text-center">
            <p className="text-base font-bold">{formatCurrency(totalCollected)}</p>
            <p className="text-[10px] text-muted-foreground">Collected</p>
          </div>
        </div>

        {/* EMVco Badge */}
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
            <QrCode className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-sm">EMVco Certified QR</p>
            <p className="text-xs text-muted-foreground">Works with all SA payment apps</p>
          </div>
        </div>

        {/* QR Codes List */}
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Your QR Codes</h3>

          {qrCodes.map((qr) => {
            const isSelected = selectedQR === qr.id;
            
            return (
              <div
                key={qr.id}
                className={cn(
                  "bg-secondary rounded-xl overflow-hidden transition-all cursor-pointer",
                  isSelected && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedQR(isSelected ? null : qr.id)}
              >
                <div className="p-3">
                  <div className="flex items-start gap-3">
                    {/* QR Preview */}
                    <div className="w-14 h-14 rounded-lg bg-white p-1.5 flex items-center justify-center flex-shrink-0">
                      <div className="w-full h-full bg-black/90 rounded grid grid-cols-5 grid-rows-5 gap-0.5 p-0.5">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div
                            key={i}
                            className={cn(
                              "rounded-sm",
                              Math.random() > 0.5 ? "bg-white" : "bg-black"
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <h3 className="font-semibold text-sm truncate">{qr.name}</h3>
                        <span className={cn(
                          "px-1.5 py-0.5 rounded-full text-[10px] font-medium",
                          qr.type === "dynamic" ? "bg-purple-500/20 text-purple-400" : "bg-blue-500/20 text-blue-400"
                        )}>
                          {qr.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3 text-muted-foreground" />
                          <span>{qr.scans}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3 text-primary" />
                          <span className="text-primary font-medium">{formatCurrency(qr.totalCollected)}</span>
                        </div>
                      </div>

                      {qr.amount && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Fixed: {formatCurrency(qr.amount)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {isSelected && (
                  <div className="px-3 pb-3 pt-0 border-t border-border">
                    <div className="pt-3 space-y-3">
                      <div className="bg-tertiary rounded-lg p-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] text-muted-foreground">QR Code ID</p>
                            <p className="font-mono text-xs">000000-{qr.id.toUpperCase()}-ZA</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-7 h-7"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(`000000-${qr.id.toUpperCase()}-ZA`);
                            }}
                          >
                            {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                          </Button>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                          <Share2 className="w-3 h-3 mr-1" />
                          Share
                        </Button>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-error">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Create New QR Button */}
        <Button
          className="w-full gradient-card h-12 flex items-center gap-2"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4" />
          Create New QR Code
        </Button>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-background w-full max-w-md rounded-t-2xl p-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Create QR Code</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowCreateModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">QR Code Name *</label>
                <Input
                  value={newQR.name}
                  onChange={(e) => setNewQR({ ...newQR, name: e.target.value })}
                  placeholder="e.g., Main Till, Promotion"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">QR Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setNewQR({ ...newQR, type: "static" })}
                    className={cn(
                      "p-3 bg-secondary rounded-xl text-left border-2 transition-all",
                      newQR.type === "static" ? "border-primary" : "border-transparent"
                    )}
                  >
                    <p className="font-medium text-sm">Static</p>
                    <p className="text-[10px] text-muted-foreground">Any amount</p>
                  </button>
                  <button
                    onClick={() => setNewQR({ ...newQR, type: "dynamic" })}
                    className={cn(
                      "p-3 bg-secondary rounded-xl text-left border-2 transition-all",
                      newQR.type === "dynamic" ? "border-primary" : "border-transparent"
                    )}
                  >
                    <p className="font-medium text-sm">Dynamic</p>
                    <p className="text-[10px] text-muted-foreground">Fixed amount</p>
                  </button>
                </div>
              </div>

              {newQR.type === "dynamic" && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Fixed Amount (R)</label>
                  <Input
                    type="number"
                    value={newQR.amount}
                    onChange={(e) => setNewQR({ ...newQR, amount: e.target.value })}
                    placeholder="100"
                    className="h-10"
                  />
                </div>
              )}

              <Button
                className="w-full gradient-card h-11"
                disabled={!newQR.name || (newQR.type === "dynamic" && !newQR.amount)}
                onClick={handleCreateQR}
              >
                <Plus className="w-4 h-4 mr-1" />
                Create QR Code
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessModal && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg z-50">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">QR Code created!</span>
        </div>
      )}
    </PageLayout>
  );
}
