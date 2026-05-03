import { Metadata } from "next";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Mountain, Users, MapPin, Check } from "lucide-react";
import TourBookingCard from "@/components/TourBookingCard";
import Link from "next/link";

interface TourPageProps {
  params: {
    slug: string;
  };
}

// Generate JSON-LD structured data
function generateJsonLd(tour: any) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristAttraction",
        name: tour.title,
        description: tour.description,
        image: tour.imageUrl,
        url: `https://kenyatrekadventures.com/tours/${tour.slug?.current}`,
        address: {
          "@type": "PostalAddress",
          addressCountry: "Kenya",
        },
        offers: {
          "@type": "Offer",
          price: tour.price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: 4.8,
          reviewCount: 156,
          bestRating: 5,
          worstRating: 4,
        },
      },
      {
        "@type": "TourActivity",
        name: tour.title,
        description: tour.description,
        duration: `${tour.duration} days`,
        provider: {
          "@type": "Organization",
          name: "Kenya Trek Adventures",
          url: "https://kenyatrekadventures.com",
        },
        offers: {
          "@type": "Offer",
          price: tour.price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: 4.8,
          reviewCount: 156,
        },
      },
    ],
  };
}

export async function generateMetadata({ params }: TourPageProps): Promise<Metadata> {
  const tour = await client.fetch(
    `*[_type == "tour" && slug.current == $slug][0]{
      title,
      slug,
      description,
      duration,
      difficulty,
      location,
      category,
      price,
      imageUrl,
      highlights,
      elevation,
      route,
      included,
      excluded,
      itinerary
    }`
  );

  if (!tour) {
    return {
      title: "Tour Not Found",
      description: "The requested tour could not be found.",
    };
  }

  return {
    title: `${tour.title} | Kenya Trek Adventures`,
    description: tour.description,
    openGraph: {
      title: tour.title,
      description: tour.description,
      url: `https://kenyatrekadventures.com/tours/${tour.slug?.current}`,
      images: [
        {
          url: tour.imageUrl || "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: tour.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tour.title,
      description: tour.description,
      images: [tour.imageUrl || "/og-image.jpg"],
    },
    keywords: [
      tour.category,
      tour.difficulty,
      tour.location,
      "Kenya tour",
      "Kenya adventure",
    ],
  };
}

export default async function TourPage({ params }: TourPageProps) {
  const tour = await client.fetch(
    `*[_type == "tour" && slug.current == $slug][0]{
      title,
      slug,
      description,
      duration,
      difficulty,
      location,
      category,
      price,
      imageUrl,
      highlights,
      elevation,
      route,
      included,
      excluded,
      itinerary
    }`
  );

  if (!tour) {
    notFound();
  }

  const inclusions = tour.included || [];
  const excluded = tour.excluded || [];
  const highlights = tour.highlights || [];
  const itinerary = tour.itinerary || [];

  const jsonLd = generateJsonLd(tour);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
        {/* Hero Section */}
        <section className="relative h-96 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {tour.imageUrl && (
              <Image
                src={tour.imageUrl}
                alt={`${tour.title} - ${tour.category === 'mount-kenya' ? 'Mount Kenya climbing adventure' : tour.category === 'safaris' ? 'Kenya wildlife safari experience' : 'Kenya day trip adventure'} with ${tour.difficulty?.toLowerCase() || 'moderate'} difficulty level`}
                fill
                className="object-cover"
                priority
              />
            )}
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {tour.title}
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              {tour.description}
            </p>
          </div>
        </section>

        {/* Tour Details */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Quick Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {tour.duration} Days
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Mountain className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {tour.difficulty}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-orange-600" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {tour.location}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Max {tour.maxGuests || 8} people
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-4">
                  About This Tour
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {tour.description}
                </p>
              </div>

              {/* Highlights */}
              {highlights.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <h2 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-4">
                    Tour Highlights
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Itinerary */}
              {itinerary.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <h2 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-4">
                    Daily Itinerary
                  </h2>
                  <div className="space-y-6">
                    {itinerary.map((day, index) => (
                      <div key={index} className="border-l-4 border-green-600 pl-6">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                            {day.title}
                          </h3>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          {day.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              
              {/* Booking Card */}
              <TourBookingCard price={tour.price} tourTitle={tour.title} />

              {/* Inclusions */}
              {inclusions.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-green-800 dark:text-green-400 mb-4">
                    What's Included
                  </h3>
                  <div className="space-y-2">
                    {inclusions.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Exclusions */}
              {excluded.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-red-800 dark:text-red-400 mb-4">
                    What's Not Included
                  </h3>
                  <div className="space-y-2">
                    {excluded.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-red-600 rounded-full flex-shrink-0" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
