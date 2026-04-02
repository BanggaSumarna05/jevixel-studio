import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Jevixel Studio | Photography & Videography",
  description:
    "Luxury photography and videography studio in Tasikmalaya, Indonesia. Specializing in prewedding, wedding, portrait, and event photography. Your moment, our lens.",
  keywords:
    "photography, videography, wedding, prewedding, portrait, event, Tasikmalaya, Indonesia, luxury, editorial",
  openGraph: {
    title: "Jevixel Studio | Photography & Videography",
    description:
      "Luxury photography and videography studio in Tasikmalaya, Indonesia. Your moment, our lens.",
    type: "website",
    locale: "en_US",
    siteName: "Jevixel Studio",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-body bg-white text-dark-charcoal antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
