"use client";

import { Loader2 } from "lucide-react";
import TourCard from "@/components/TourCard";
import { useToursByCategory } from "@/hooks/useToursByCategory";
import { Button } from "./ui/button";
import BookingFormDialog from "@/components/BookingFormDialog";

export default function SafarisContent() {
  const { tours, isLoading, error } = useToursByCategory({
    category: "safaris",
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
              url('https://images.unsplash.com/photo-1466721591366-2d5fba72006d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Kenya Wildlife{" "}
            <span className="block text-primary">Safaris</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Experience Kenya&apos;s incredible wildlife with expert-guided safari tours. Witness
            the Big Five and Great Migration in world-renowned national parks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <BookingFormDialog>
              <Button
                size="lg"
                className="bg-primary hover:bg-brand-orange-dark text-primary-foreground px-8 py-4 text-lg font-semibold btn-orange-glow"
              >
                Choose My Safari →
              </Button>
            </BookingFormDialog>
          </div>
        </div>
      </section>

      {/* Safari Destinations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 dark:text-green-400 mb-4">
            Safari Destinations
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose from Kenya&apos;s most breathtaking wildlife destinations.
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
              Failed to load safaris:{" "}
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

        {/* Safaris Grid */}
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
          <p className="text-center text-gray-500 mt-6">
            No safaris available at the moment.
          </p>
        )}
      </section>
    </div>
  );
}
