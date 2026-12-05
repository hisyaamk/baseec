import {
  DM_Sans,
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  Inter_Tight,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-explore-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-explore-mono",
  weight: ["400", "500"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://baseec.tech"),
  title: "Baseec Tech · Software, design, data",
  description:
    "Baseec Tech is a technology venture building thoughtful software, interface design, and data systems.",
  icons: {
    icon: "/favicon/favicon.ico",
    apple: "/img/logo.png",
    shortcut: "/img/logo.png",
  },
  openGraph: {
    title: "Baseec Tech · Software, design, data",
    description:
      "Baseec Tech designs interfaces, builds software, and makes data easier to use.",
    images: ["/img/baseec-hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baseec Tech · Software, design, data",
    description:
      "Baseec Tech designs interfaces, builds software, and makes data easier to use.",
    images: ["/img/baseec-hero.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${inter.variable} ${interTight.variable} ${ibmPlexMono.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
