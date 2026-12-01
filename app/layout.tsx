
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import DashboardShell from "./_components/DashboardShell";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mobile Stock Management System",
  description: "A mobile stock management system built with Next.js 13, TypeScript, and Tailwind CSS.",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}