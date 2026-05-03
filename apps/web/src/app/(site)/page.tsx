import { Metadata } from "next";
import GuideProfile from "@/components/GuideProfile";
import Hero from "@/components/Hero";
import SafetySection from "@/components/SafetySection";
import ServiceCards from "@/components/ServiceCards";
import Testimonials from "@/components/Testimonials";
import TrustBar from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Kenya Trek Adventures | Mount Kenya Expeditions & Wildlife Safaris",
  description: "Expert-guided Mount Kenya climbs and Kenya safari tours. 500+ expeditions, 15 years experience. Book your African adventure today.",
  openGraph: {
    title: "Kenya Trek Adventures | Mount Kenya Expeditions & Wildlife Safaris",
    description: "Expert-guided Mount Kenya climbs and Kenya safari tours. 500+ expeditions, 15 years experience. Book your African adventure today.",
    url: "https://kenyatrekadventures.com",
    siteName: "Kenya Trek Adventures",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mount Kenya peak and wildlife safari adventures in Kenya",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenya Trek Adventures | Mount Kenya Expeditions & Wildlife Safaris",
    description: "Expert-guided Mount Kenya climbs and Kenya safari tours. 500+ expeditions, 15 years experience. Book your African adventure today.",
    images: ["/og-image.jpg"],
  },
  keywords: ["Kenya safari", "Mount Kenya climb", "wildlife tours", "adventure travel", "East Africa tours", "Big Five safari", "trekking expeditions"],
  authors: [{ name: "Kenya Trek Adventures" }],
  creator: "Kenya Trek Adventures",
  publisher: "Kenya Trek Adventures",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      <Hero />
      <TrustBar />
      <ServiceCards />
      {/*<FeaturedExpeditions />*/}
      <Testimonials />
      <GuideProfile />
      <SafetySection />
    </div>
  );
}
