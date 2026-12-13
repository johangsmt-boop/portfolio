import { Inter_Tight } from "next/font/google";
import { LangProvider } from "../components/LangProvider";
import SmoothScroll from "../components/SmoothScroll";
import Footer from "../components/Footer";
import "./globals.css";

const font = Inter_Tight({ subsets: ["latin"], variable: "--font" });

export const metadata = {
  title: "Portfolio – BTS SIO SLAM",
  description: "Portfolio d’un étudiant en BTS SIO option SLAM / BTS SIO (SLAM) student portfolio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={font.variable}>
      <body>
        <div className="backdrop" aria-hidden="true" />
        <LangProvider>
          <SmoothScroll>
            <main className="frame">{children}<Footer /></main>
          </SmoothScroll>
        </LangProvider>
      </body>
    </html>
  );
}
