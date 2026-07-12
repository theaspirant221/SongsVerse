import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PlayerProvider } from "@/context/PlayerContext";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import PlayerBar from "@/components/PlayerBar";
import QueuePanel from "@/components/QueuePanel";
import MobileNav from "@/components/MobileNav";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "SongsVerse — Real Vintage Indian Music",
  description:
    "Stream real vintage Bollywood recordings by Lata Mangeshkar, Mohammed Rafi, Asha Bhosle, Geeta Dutt and more. Public domain Indian classical and film music.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable}`}>
      <body className="font-[family-name:var(--font-inter)]">
        <PlayerProvider>
          <div className="h-screen flex flex-col overflow-hidden mesh-bg pattern-overlay">
            <div className="flex-1 flex min-h-0">
              <Sidebar />
              <main className="flex-1 flex flex-col min-w-0 md:m-2 md:ml-0 rounded-none md:rounded-3xl md:glass overflow-hidden">
                <div className="flex-1 overflow-y-auto custom-scroll">
                  <TopBar />
                  {children}
                </div>
              </main>
              <QueuePanel />
            </div>
            <MobileNav />
            <PlayerBar />
          </div>
        </PlayerProvider>
      </body>
    </html>
  );
}
