"use client";

import { Loader2, Users, Clock, Camera, MapPin } from "lucide-react";
import TourCard from "@/components/TourCard";
import { useToursByCategory } from "@/hooks/useToursByCategory";

export default function DayTripsContent() {
  const { tours, isLoading, error } = useToursByCategory({
    category: "day-trip",
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
              url('https://images.unsplash.com/photo-1433086966358-54859d0ed716?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Kenya Day{" "}
            <span className="block text-orange-400">Adventures</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Perfect day trips from Nairobi to explore Kenya&apos;s natural beauty
          </p>
        </div>
      </section>

      {/* Day Trips Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 dark:text-green-400 mb-4">
            Popular Day Trips
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose from our curated selection of day excursions and adventures
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 mb-4">
              Failed to load day trips:{" "}
              {error instanceof Error ? error.message : "Unknown error"}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Day Trips Grid */}
        {!isLoading && !error && tours.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour: any, index: number) => (
              <TourCard
                key={tour._id || index}
                tour={tour}
                index={index}
              />
            ))}
          </div>
        )}

        {!isLoading && !error && tours.length === 0 && (
          <div className="text-center py-12">
            <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No day trips available at the moment.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
