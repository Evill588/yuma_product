import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import MobileNavBar from "@/components/layout/MobileNavBar";

export const metadata: Metadata = {
  title: "Projet de Demo par Yvan.dev",
  description: "Généré par create next app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header>
          <Navbar />
          <MobileNavBar />
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
