import { Metadata } from "next";
import Header from "@/components/Header";
import MountKenyaContent from "@/components/MountKenyaContent";

export const metadata: Metadata = {
  title: "Mount Kenya Expeditions | Climb Point Lenana (4,985m)",
  description: "Conquer Africa's second highest peak with expert guides. Choose from Sirimon, Chogoria, and Naro Moru routes to reach Point Lenana.",
  openGraph: {
    title: "Mount Kenya Expeditions | Climb Point Lenana (4,985m)",
    description: "Conquer Africa's second highest peak with expert guides. Choose from Sirimon, Chogoria, and Naro Moru routes to reach Point Lenana.",
    url: "https://kenyatrekadventures.com/mount-kenya",
    siteName: "Kenya Trek Adventures",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mount Kenya peak at sunrise viewed from climbing route",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mount Kenya Expeditions | Climb Point Lenana (4,985m)",
    description: "Conquer Africa's second highest peak with expert guides. Choose from Sirimon, Chogoria, and Naro Moru routes to reach Point Lenana.",
    images: ["/og-image.jpg"],
  },
  keywords: ["Mount Kenya climb", "Point Lenana", "Sirimon route", "Chogoria route", "Naro Moru route", "Kenya trekking", "mountain climbing"],
};

export default function MountKenyaPage() {
  return (
    <>
      <Header />
      <MountKenyaContent />
    </>
  );
}
