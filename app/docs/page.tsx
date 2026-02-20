"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, FileText, Smartphone, Monitor, Code, Settings, Zap, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/shared/logo";

interface Section {
  title: string;
  content: string;
  subsections?: Section[];
}

const documentation: Section[] = [
  {
    title: "1. Executive Summary",
    content: "Groway is South Africa's premier fintech superapp, designed to serve both consumer and merchant segments with a unified platform for payments, credit services, and business management tools. The application leverages modern web technologies including Next.js 16, React 19, and Capacitor for cross-platform deployment, ensuring optimal performance across web browsers and native mobile environments while maintaining a single codebase for efficient development and maintenance. The build system supports two primary deployment targets: a fully-featured Progressive Web Application (PWA) that can be installed directly from browsers on any device, and an Android application package (APK) suitable for distribution via the Google Play Store or direct installation."
  },
  {
    title: "2. Application Overview",
    content: "Groway operates as a dual-sided platform serving two distinct user segments. The Consumer Wallet provides individual users with comprehensive financial management tools including payments, remittances, savings, credit facilities, and lifestyle services. The Merchant OS empowers businesses with point-of-sale systems, inventory management, customer relationship tools, and financial services integration. The application supports multiple business verticals including restaurants, grocery stores, retail operations, service providers, and specialized sectors such as bottle stores and taverns.",
    subsections: [
      {
        title: "2.1 Core Features",
        content: "Consumer Wallet: Send money, pay bills, buy airtime, QR payments, savings goals, credit access, insurance, travel booking. Merchant OS: POS system with 145+ alcohol SKUs, inventory management, table management, kitchen display, staff management, analytics. Payment Processing: Card terminal integration, QR payments, NFC support, multiple payment methods including BNPL. Financial Services: Money transfer, remittance, vouchers, credit scoring, earned wage access, insurance products."
      }
    ]
  },
  {
    title: "3. Technology Stack",
    content: "Framework: Next.js 16.1 with App Router. UI Library: React 19 with Server Components. Language: TypeScript 5.x. Styling: Tailwind CSS 4 with custom theme featuring brand color #34ae7c. Components: Shadcn/ui + Radix UI primitives. State Management: Zustand + React Context. Mobile Bridge: Capacitor 8.1 for Android. Database: Prisma with SQLite for development."
  },
  {
    title: "4. PWA Implementation",
    content: "The Progressive Web App implementation transforms the web application into a fully installable, offline-capable application. Key features include: Web App Manifest for home screen installation, Service Worker for offline caching and background sync, Push Notifications for real-time alerts, Installation Prompts for both desktop and mobile platforms, Quick Actions via manifest shortcuts for direct feature access.",
    subsections: [
      {
        title: "4.1 Service Worker Features",
        content: "Static assets are cached immediately on installation. Dynamic content uses network-first strategy with cache fallback. Background synchronization queues offline transactions for retry. Push notification support for transaction confirmations and alerts."
      },
      {
        title: "4.2 Installation Process",
        content: "Android/Desktop Chrome: Automatic prompt appears after 5 seconds. iOS Safari: Follow the in-app instructions to add to home screen via share menu. All platforms: Install button also available in the app footer."
      }
    ]
  },
  {
    title: "5. Android Application Build",
    content: "Capacitor serves as the native runtime bridging web application with Android device capabilities. Configuration includes: Application ID: com.groway.app, Display Name: Groway, Web Directory: out (static export), HTTPS scheme for secure communication, Splash screen with Groway branding.",
    subsections: [
      {
        title: "5.1 Build Commands",
        content: "Step 1: bun run build - Generates Next.js static export. Step 2: bunx cap sync android - Copies web assets and syncs plugins. Step 3: cd android && ./gradlew assembleDebug - Builds the debug APK. Output: android/app/build/outputs/apk/debug/app-debug.apk"
      },
      {
        title: "5.2 Prerequisites for Android Build",
        content: "Java Development Kit (JDK) 17 or higher. Android SDK installed. ANDROID_HOME environment variable set. Gradle build system (included in project)."
      }
    ]
  },
  {
    title: "6. Project Structure",
    content: "/src/app - Next.js App Router pages (consumer, merchant routes). /src/components - Shared UI components (ui/, shared/, pos/, consumer/). /src/lib - Utilities, mock data, database configuration. /src/contexts - React Context providers (VerticalContext). /public - Static assets, PWA manifest, service worker, icons. /android - Capacitor Android project (native shell). /out - Build output for deployment."
  },
  {
    title: "7. Deployment to Netlify",
    content: "The application is configured for static export deployment. Build command: bun run build. Publish directory: out. A netlify.toml file handles routing for single-page application behavior. After building, deploy the 'out' folder to Netlify via drag-and-drop, CLI, or Git integration."
  },
  {
    title: "8. Troubleshooting",
    content: "Build Errors: Ensure TypeScript types are correct, check for circular dependencies, verify all imports use correct aliases. Android Issues: Verify JDK 17+ is installed, check ANDROID_HOME is set correctly, ensure full JDK not just JRE. PWA Issues: Site must be served over HTTPS, manifest.json must be accessible at root, service worker must register successfully."
  }
];

function SectionView({ section, depth = 0 }: { section: Section; depth?: number }) {
  const [isOpen, setIsOpen] = useState(depth === 0);
  const hasSubsections = section.subsections && section.subsections.length > 0;
  
  return (
    <div className={`${depth > 0 ? 'ml-4 border-l-2 border-primary/20 pl-4' : ''}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full text-left py-2 hover:text-primary transition-colors"
      >
        {hasSubsections ? (
          isOpen ? <ChevronDown className="w-4 h-4 text-primary" /> : <ChevronRight className="w-4 h-4 text-primary" />
        ) : (
          <div className="w-4 h-4 rounded-full bg-primary/20" />
        )}
        <span className={`font-medium ${depth === 0 ? 'text-lg text-foreground' : 'text-base text-muted-foreground'}`}>
          {section.title}
        </span>
      </button>
      
      {isOpen && (
        <div className="pb-4">
          <p className="text-sm text-muted-foreground leading-relaxed ml-6">
            {section.content}
          </p>
          
          {hasSubsections && (
            <div className="mt-3 space-y-1">
              {section.subsections!.map((sub, idx) => (
                <SectionView key={idx} section={sub} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<'docs' | 'android'>('docs');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="sm" />
          </Link>
          <div className="flex gap-2">
            <Button
              variant={activeTab === 'docs' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('docs')}
              className={activeTab === 'docs' ? 'bg-primary' : ''}
            >
              <FileText className="w-4 h-4 mr-1" />
              Docs
            </Button>
            <Button
              variant={activeTab === 'android' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('android')}
              className={activeTab === 'android' ? 'bg-primary' : ''}
            >
              <Smartphone className="w-4 h-4 mr-1" />
              Android
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'docs' ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">Groway Build Documentation</h1>
              <p className="text-muted-foreground">
                Technical guide for PWA and Android application development
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-card border-border text-center p-4">
                <Monitor className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">65+</p>
                <p className="text-xs text-muted-foreground">Pages</p>
              </Card>
              <Card className="bg-card border-border text-center p-4">
                <Code className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">145+</p>
                <p className="text-xs text-muted-foreground">Product SKUs</p>
              </Card>
              <Card className="bg-card border-border text-center p-4">
                <Settings className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">6</p>
                <p className="text-xs text-muted-foreground">Verticals</p>
              </Card>
              <Card className="bg-card border-border text-center p-4">
                <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">2</p>
                <p className="text-xs text-muted-foreground">Platforms</p>
              </Card>
            </div>

            {/* Documentation Sections */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                {documentation.map((section, idx) => (
                  <SectionView key={idx} section={section} />
                ))}
              </CardContent>
            </Card>

            {/* Print Button */}
            <div className="text-center mt-6">
              <Button
                variant="outline"
                onClick={() => window.print()}
                className="mr-2"
              >
                Print / Save as PDF
              </Button>
              <Link href="/">
                <Button variant="ghost">← Back to Home</Button>
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">Android Build Instructions</h1>
              <p className="text-muted-foreground">
                Step-by-step guide to create an Android APK
              </p>
            </div>

            {/* Prerequisites */}
            <Card className="bg-card border-border mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Prerequisites</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Java Development Kit (JDK) 17 or higher
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Android SDK installed
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Node.js 18+ or Bun
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Build Steps */}
            <Card className="bg-card border-border mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Build Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-1">Step 1: Install Dependencies</p>
                    <code className="text-xs bg-background px-2 py-1 rounded">bun install</code>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-1">Step 2: Build Web App</p>
                    <code className="text-xs bg-background px-2 py-1 rounded">bun run build</code>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-1">Step 3: Add Android Platform</p>
                    <code className="text-xs bg-background px-2 py-1 rounded">bunx cap add android</code>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-1">Step 4: Sync Assets</p>
                    <code className="text-xs bg-background px-2 py-1 rounded">bunx cap sync android</code>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-1">Step 5: Build APK</p>
                    <code className="text-xs bg-background px-2 py-1 rounded">cd android && ./gradlew assembleDebug</code>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Output Location */}
            <Card className="bg-card border-border bg-primary/10 border-primary/30">
              <CardContent className="p-4">
                <p className="text-sm font-medium text-foreground">APK Output Location:</p>
                <code className="text-xs bg-background px-2 py-1 rounded mt-1 block">
                  android/app/build/outputs/apk/debug/app-debug.apk
                </code>
              </CardContent>
            </Card>

            <div className="text-center mt-6">
              <Link href="/">
                <Button variant="ghost">← Back to Home</Button>
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
