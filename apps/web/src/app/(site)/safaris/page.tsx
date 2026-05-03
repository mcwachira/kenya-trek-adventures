import { Metadata } from "next";
import Header from "@/components/Header";
import SafarisContent from "@/components/SafarisContent";

export const metadata: Metadata = {
  title: "Kenya Wildlife Safaris | Big Five & Great Migration Tours",
  description: "Experience Kenya's incredible wildlife with expert-guided safari tours. Witness the Big Five and Great Migration in world-renowned national parks.",
  openGraph: {
    title: "Kenya Wildlife Safaris | Big Five & Great Migration Tours",
    description: "Experience Kenya's incredible wildlife with expert-guided safari tours. Witness the Big Five and Great Migration in world-renowned national parks.",
    url: "https://kenyatrekadventures.com/safaris",
    siteName: "Kenya Trek Adventures",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kenya wildlife safari with Big Five animals",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenya Wildlife Safaris | Big Five & Great Migration Tours",
    description: "Experience Kenya's incredible wildlife with expert-guided safari tours. Witness the Big Five and Great Migration in world-renowned national parks.",
    images: ["/og-image.jpg"],
  },
  keywords: ["Kenya safari", "Big Five", "Great Migration", "wildlife tours", "Maasai Mara", "Amboseli", "Kenya national parks"],
};

export default function SafarisPage() {
  return (
    <>
      <Header />
      <SafarisContent />
    </>
  );
};
