import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { Tenor_Sans, Montserrat } from "next/font/google";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-tenor",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${tenorSans.variable} ${montserrat.variable}`}
      style={{
        overflowX: "hidden",
        fontFamily: "var(--font-montserrat), sans-serif",
      }}
    >
      <ChakraProvider value={defaultSystem}>
        <Header />
        <Component {...pageProps} />
        <Footer />
      </ChakraProvider>
    </div>
  );
}
