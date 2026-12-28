import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import LandingPage from "../components/landing/LandingPage";

const landingSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-landing-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PulseTech Labs | Zero-Install Revenue Protection for Service Businesses",
  description:
    "Done-for-you revenue protection for high-intent US & UK service businesses. No software logins. No client installation. Live in 48 hours.",
};

export default function Home() {
  return (
    <div className={`${landingSans.variable} ${landingSans.className}`}>
      <LandingPage />
    </div>
  );
}
