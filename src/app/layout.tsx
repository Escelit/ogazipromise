import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Promise Nnamdi Ogazi (Escelit) — Full-Stack Software Engineer",
  description:
    "Portfolio of Promise Nnamdi Ogazi (Escelit) — First-Class B.Eng. Electrical & Electronics Engineer and Full-Stack Software Engineer skilled in TypeScript, Angular, NestJS, Next.js, Python, and SQL, actively learning and building in Web3.",
  openGraph: {
    title: "Promise Nnamdi Ogazi (Escelit) — Full-Stack Software Engineer",
    description:
      "First-Class Electrical & Electronics Engineering graduate with strong frontend and backend skills, actively learning and building in Web3.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full bg-[#0f172a] font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
