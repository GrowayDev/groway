import { Download, FileText, Archive } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";

export default function DownloadsPage() {
  const files = [
    {
      name: "Netlify Deployment Package",
      filename: "groway-fintech-netlify.zip",
      size: "549 KB",
      description: "Complete Next.js project ready for Netlify deployment",
      icon: Archive,
      type: "ZIP",
    },
    {
      name: "Build Documentation",
      filename: "Groway_Build_Documentation.docx",
      size: "17 KB",
      description: "Technical documentation for PWA and Android build",
      icon: FileText,
      type: "Word",
    },
    {
      name: "Android Project",
      filename: "groway-android-project.zip",
      size: "3 MB",
      description: "Capacitor Android project for APK build",
      icon: Archive,
      type: "ZIP",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="sm" />
          </Link>
          <h1 className="text-lg font-semibold">Downloads</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Download Files</h2>
          <p className="text-muted-foreground">Right-click on a link and select "Save Link As..." or "Download Linked File"</p>
        </div>

        <div className="space-y-4 mb-8">
          {files.map((file) => {
            const Icon = file.icon;
            return (
              <div key={file.filename} className="flex items-center justify-between p-4 bg-card border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">{file.name}</div>
                    <div className="text-sm text-muted-foreground">{file.type} • {file.size}</div>
                  </div>
                </div>
                <a
                  href={`/${file.filename}`}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
            );
          })}
        </div>

        <div className="bg-muted p-4 rounded-lg text-sm">
          <strong>Deploy to Netlify:</strong>
          <ol className="list-decimal list-inside mt-2 space-y-1">
            <li>Download the zip file above</li>
            <li>Extract it on your computer</li>
            <li>Drag the folder to netlify.com</li>
            <li>Build command: <code className="bg-background px-1 rounded">npm run build</code></li>
            <li>Publish directory: <code className="bg-background px-1 rounded">.next</code></li>
          </ol>
        </div>

        <div className="text-center mt-8">
          <Link href="/" className="text-primary hover:underline">← Back to Home</Link>
        </div>
      </main>
    </div>
  );
}
