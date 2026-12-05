import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "../css/style.css";
import ClientLayout from "@/components/ClientLayout";

// ------------------- FONTS -------------------

const hendrigo = localFont({
  src: [{ path: "./fonts/Hendrigo.otf", weight: "400" }],
  variable: "--font-hendrigo",
  display: "swap",
});

const switzer = localFont({
  src: [
    { path: "./fonts/Switzer-Regular.woff2", weight: "400" },
    { path: "./fonts/Switzer-Light.woff2", weight: "300" },
    { path: "./fonts/Switzer-Medium.woff2", weight: "500" },
    { path: "./fonts/Switzer-Semibold.woff2", weight: "600" },
    { path: "./fonts/Switzer-Bold.woff2", weight: "700" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const nyghtSerif = localFont({
  src: [{ path: "./fonts/NyghtSerif-Regular.woff2", weight: "400" }],
  variable: "--font-nyghtserif",
  display: "swap",
});

// ------------------- METADATA -------------------

export const metadata: Metadata = {
  metadataBase: new URL("https://www.solislaminates.in"),
  title: "Solis Laminates - The Luxury Language of Interiors",
  description: "Hand-selected laminates that bring sophistication, warmth, and lasting character to every interior space.",
  keywords: ["Solis Laminates", "Luxury Laminates", "Interiors", "Surface Design", "Woodgrain", "Compact Laminates"],
  openGraph: {
    title: "Solis Laminates - The Luxury Language of Interiors",
    description: "Hand-selected laminates that bring sophistication, warmth, and lasting character to every interior space.",
    url: "https://www.solislaminates.in",
    siteName: "Solis Laminates",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// ------------------- LAYOUT -------------------

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${switzer.variable} ${nyghtSerif.variable} ${hendrigo.variable} antialiased`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
