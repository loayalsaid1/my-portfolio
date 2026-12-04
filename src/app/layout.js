import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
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

export const metadata = {
  title: "Loay Al-Said | Full-Stack Software Engineer",
  description:
    "Loay Al-Said is a full-stack software engineer building purposeful products — from low-level C shells to multi-tenant SaaS platforms used daily by hundreds of students, doctors, and educators.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased grain`}
      >
        {children}
      </body>
    </html>
  );
}
