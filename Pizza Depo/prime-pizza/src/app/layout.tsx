import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prime Pizza | Authentic New York–Style Pizza in Los Angeles",
  description: "Discover Prime Pizza — serving the best New York–style pizza in Los Angeles. Fresh ingredients, housemade dough, sauce and classic slices made the right way.",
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
