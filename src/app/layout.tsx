import "@/styles/global.css";

import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { profile, siteUrl } from "@/data/profile";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name}, ${profile.role}`,
    template: `%s, ${profile.shortName}`,
  },
  description: profile.statement,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Software Engineer",
    "Fullstack Developer",
    "Mobile Developer",
    "Next.js",
    "React Native",
    "Laravel",
    "3D animation",
    "Roblox developer",
    "Jakarta",
  ],
  openGraph: {
    title: `${profile.name}, ${profile.role}`,
    description: profile.statement,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name}, ${profile.role}`,
    description: profile.statement,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
  },
};

export const viewport = {
  themeColor: "#FFC629",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
