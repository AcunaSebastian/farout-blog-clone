import type { Metadata } from "next";
//@ts-expect-error no types
import "./globals.css";
import { gabarito } from "./ui/fonts";

export const metadata: Metadata = {
  title: "Far Out Magazine Clon",
  description: "A simple blog layout built with Next.js 13 and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${gabarito.className} antialiased bg-white text-black`}>
        {children}
      </body>
    </html>
  );
}
