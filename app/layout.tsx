import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MZIGAE - Property Investment Decisions",
  description: "Turn property data into investment decisions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
