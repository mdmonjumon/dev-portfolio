import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MD. MONJU MIA | Full Stack Developer Portfolio",
  description: "Portfolio website of MD. MONJU MIA - a fresher Web Developer specializing in MERN stack, Next.js, PostgreSQL, TypeScript, and SEO optimization. Check out my projects and get in touch!",
  keywords: ["MD. MONJU MIA", "Developer Portfolio", "Full Stack Developer", "MERN Stack", "Next.js Developer", "TypeScript Developer", "PostgreSQL", "SEO Specialist"],
  authors: [{ name: "MD. MONJU MIA" }],
  openGraph: {
    title: "MD. MONJU MIA | Full Stack Developer",
    description: "Welcome to my portfolio! I build premium web applications using React, Next.js, Node, MongoDB, and PostgreSQL.",
    type: "website",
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
      data-theme="night"
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem('theme') || 'dark';
                  document.documentElement.setAttribute('data-theme', savedTheme === 'light' ? 'light' : 'night');
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="font-sans min-h-full flex flex-col bg-base-300 text-base-content selection:bg-primary selection:text-primary-content">
        {children}
      </body>
    </html>
  );
}

