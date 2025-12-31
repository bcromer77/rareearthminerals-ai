import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export const metadata = {
  title: "RareEarthMinerals.ai — Demo Mode",
  description: "Instant extraction and evidence sealing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-[#0b0f14] text-slate-50"}>
        <Navbar />
        <div className="pt-[55px]">
          {children}
        </div>
      </body>
    </html>
  );
}

