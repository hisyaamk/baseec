import { DM_Sans, Space_Grotesk, Nunito_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

// const spaceGrotesk = Space_Grotesk({
//   subsets: ["latin"],
//   variable: "--font-display",
// });

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Baseec Tech",
  description: "Modern digital product and design partner.",
  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/image/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <body className={`${dmSans.variable} ${spaceGrotesk.variable}`}>{children}</body> */}
      <body className={`${dmSans.variable} ${nunitoSans.variable}`}>{children}</body>
    </html>
  );
}