import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Multi-Cloud Orchestrator | Enterprise Infrastructure Platform",
  description:
    "Seamlessly manage enterprise workloads across AWS, Azure, and GCP. Intelligent cost/performance allocation, automated DR, cross-cloud sync, and SOX/GDPR compliance.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-zinc-200 selection:bg-white/10 selection:text-white`}
      >
        {/* Background decorations */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_20%_-10%,rgba(88,28,135,0.18),transparent),radial-gradient(800px_500px_at_80%_-20%,rgba(14,165,233,0.16),transparent)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
        </div>
        {children}
      </body>
    </html>
  );
}
