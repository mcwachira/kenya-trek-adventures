import { Metadata } from "next";
import Header from "@/components/Header";
import DayTripsContent from "@/components/DayTripsContent";

export const metadata: Metadata = {
  title: "Kenya Day Trips from Nairobi | Hell's Gate, Lake Nakuru & More",
  description: "Explore Kenya's best day trips from Nairobi. Visit Hell's Gate National Park, Lake Nakuru, and more with expert guides.",
  openGraph: {
    title: "Kenya Day Trips from Nairobi | Hell's Gate, Lake Nakuru & More",
    description: "Explore Kenya's best day trips from Nairobi. Visit Hell's Gate National Park, Lake Nakuru, and more with expert guides.",
    url: "https://kenyatrekadventures.com/day-trips",
    siteName: "Kenya Trek Adventures",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kenya day trip to Hell's Gate National Park with wildlife",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenya Day Trips from Nairobi | Hell's Gate, Lake Nakuru & More",
    description: "Explore Kenya's best day trips from Nairobi. Visit Hell's Gate National Park, Lake Nakuru, and more with expert guides.",
    images: ["/og-image.jpg"],
  },
  keywords: ["Kenya day trips", "Nairobi day tours", "Hell's Gate", "Lake Nakuru", "Kenya excursions", "short tours Kenya"],
};

export default function DayTripsPage() {
  return (
    <>
      <Header />
      <DayTripsContent />
    </>
  );
}
