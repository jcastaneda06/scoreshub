import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Menu from "@/components/organisms/menu";
import { SidebarProvider } from "@/components/ui/sidebar";
import QueryClient from "@/components/query-client";
import { ConfigProvider } from "@/config/config-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scores Hub",
  description: "Your score and parts collection.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConfigProvider>
          <SidebarProvider>
            <Menu />
            <div
              className="flex flex-col w-full p-4 bg-background"
              suppressHydrationWarning
            >
              <QueryClient>{children}</QueryClient>
            </div>
          </SidebarProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
