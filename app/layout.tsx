import type { Metadata } from "next";
import "./globals.css";

// repare que aqui saiu o "@/"
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "AJ Painting & Cleaning | Manchester, NH",
  description:
    "Premium painting and deep cleaning services for homes and businesses within 60km of Manchester, NH.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
