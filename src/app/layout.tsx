import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { PHOTOS } from "@/data/credits";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteTitle = "Semarang OS: Kota yang Menumpuk Dirinya";
const siteDescription =
  "Jelajahi Kota Lama, Pecinan, Kauman, dan Warak Ngendog lewat meja kerja bergaya macOS. Sebuah eksplorasi lapisan budaya Kota Semarang.";

const themeScript = `(function(){try{var raw=localStorage.getItem("semarang-settings");var state=raw?JSON.parse(raw).state:null;var theme=state&&state.theme==="dark"?"dark":"light";document.documentElement.dataset.theme=theme;if(state&&typeof state.textScale==="number"){document.documentElement.style.fontSize=(16*state.textScale)+"px";}}catch(e){}})();`;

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
  themeColor: "#f4ece1",
  colorScheme: "light dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preload"
          as="image"
          href={PHOTOS.lawangSewu.url}
          fetchPriority="high"
        />
      </head>
      <body className="bg-canvas text-ink antialiased">{children}</body>
    </html>
  );
}
