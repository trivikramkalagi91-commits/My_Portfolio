import type { Metadata } from "next";
import { Anton, Caveat, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-tvk3.vercel.app"),
  title: "TRIVIKRAM KALAGI — Case File: TVK-2027",
  description:
    "Interactive builder dossier of Trivikram Kalagi — AI / GenAI builder, CSIT @ REVA University (9.74 SGPA), 4× hackathon podium finisher, Top 250 GSSoC '26 (19 merged PRs).",
  openGraph: {
    title: "TRIVIKRAM KALAGI — Case File: TVK-2027",
    description:
      "AI / GenAI builder & CSIT undergrad seeking 2027 AI / ML & GenAI internships. Explore Ripple, Litigo, CheckMate, SIDDHI 2.0, Tathya, and 19 merged open-source PRs.",
    url: "https://my-portfolio-tvk3.vercel.app",
    siteName: "Trivikram Kalagi — Dossier",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Trivikram Kalagi — Case File: TVK-2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TRIVIKRAM KALAGI — Case File: TVK-2027",
    description:
      "4× hackathon podium · 19 PRs merged · Top 250 GSSoC '26. Open for 2027 AI / ML & GenAI internships.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${plexMono.variable} ${caveat.variable}`}
    >
      <body className="antialiased selection:bg-[#cf1818] selection:text-white">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
