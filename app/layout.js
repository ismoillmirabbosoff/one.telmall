import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "./providers";
import { CartProvider } from "./components/CartProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartUI from "./components/CartUI";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata = {
  title: "TelMall — Zamonaviy texnika do'koni",
  description:
    "Eng so'nggi smartfonlar, quloqchinlar va aksessuarlar. Rasmiy kafolat va tezkor yetkazib berish.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} font-sans antialiased theme-transition`}>
        <Providers>
          <CartProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <CartUI />
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
