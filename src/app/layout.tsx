import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteTitle = "Semarang OS: Kota yang Menumpuk Dirinya";
const siteDescription =
  "Jelajahi Kota Lama, Pecinan, Kauman, dan Warak Ngendog dalam meja kerja digital yang bisa digeser dan ditumpuk. Sebuah eksplorasi lapisan budaya Kota Semarang.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s · Semarang OS",
  },
  description: siteDescription,
  applicationName: "Semarang OS",
  keywords: [
    "Semarang",
    "Kota Lama",
    "Pecinan",
    "Kauman",
    "Warak Ngendog",
    "Dugderan",
    "budaya Jawa Tengah",
    "sejarah Semarang",
  ],
  authors: [{ name: "Semarang OS" }],
  creator: "Semarang OS",
  publisher: "Semarang OS",
  category: "education",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Semarang OS",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6efe6",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-canvas text-ink antialiased">{children}</body>
    </html>
  );
}
