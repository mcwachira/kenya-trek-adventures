"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mountain, Clock, CheckCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import BookingFormDialog from "@/components/BookingFormDialog";
import { useToursByCategory } from "@/hooks/useToursByCategory";
import { useCurrency } from "@/hooks/useCurrency";
import Link from "next/link";

export default function MountKenyaContent() {

  const { tours, isLoading, error } = useToursByCategory({
    category: "mount-kenya",
  });

  const { formatPrice, currency, currencySymbol } = useCurrency();

  // Fallback routes for error state
  const fallbackRoutes = [
    {
      id: "sirimon",
      title: "Sirimon Route",
      description: "Most popular route with gentle ascent and beautiful scenery",
      duration: 5,
      difficulty: "Moderate",
      price: 1200,
    },
    {
      id: "chogoria",
      title: "Chogoria Route", 
      description: "Scenic route with dramatic valleys and stunning views",
      duration: 6,
      difficulty: "Challenging",
      price: 1500,
    },
    {
      id: "naro-moru",
      title: "Naro Moru Route",
      description: "Fastest ascent with steep sections and good accommodation",
      duration: 4,
      difficulty: "Moderate",
      price: 1100,
    },
  ];


  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
              url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Mount Kenya{" "}
            <span className="block text-orange-400">Expeditions</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Challenge yourself on Africa&apos;s second highest peak. Multiple
            routes to Point Lenana (4,985m) with expert guides.
          </p>
          <BookingFormDialog>
            <Button
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg"
            >
              Get Started →
            </Button>
          </BookingFormDialog>
        </div>
      </section>

      {/* Routes Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 dark:text-green-400 mb-4">
            Choose Your Route
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Select from our carefully curated Mount Kenya climbing routes
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
          </div>
        )}

        {/* Error State with fallback routes */}
        {error && (
          <div className="space-y-8">
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">
                Failed to load routes:{" "}
                {error instanceof Error ? error.message : "Unknown error"}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Try Again
              </button>
            </div>
            
            {/* Show fallback routes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {fallbackRoutes.map((route) => (
                <Card key={route.id} className="overflow-hidden">
                  <CardHeader>
                    <CardTitle className="text-green-800 dark:text-green-400">
                      {route.title}
                    </CardTitle>
                    <CardDescription>{route.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-300">
                          Duration:
                        </span>
                        <span className="font-semibold text-green-700 dark:text-gray-300">
                          {route.duration} days
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-300">
                          Difficulty:
                        </span>
                        <span className="font-semibold text-green-700 dark:text-gray-300">
                          {route.difficulty}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-300">
                          Price:
                        </span>
                        <span className="font-semibold text-green-700 dark:text-gray-300">
                          {formatPrice(route.price)}
                        </span>
                      </div>
                      <BookingFormDialog defaultService={route.title}>
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                          Book This Route
                        </Button>
                      </BookingFormDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Routes Grid */}
        {!isLoading && !error && tours.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tours.map((tour: any) => (
              <Card key={tour._id} className="overflow-hidden">
                {tour.imageUrl && (
                  <div className="relative h-48">
                    <Image
                      src={tour.imageUrl}
                      alt={`${tour.title} - Mount Kenya ${tour.difficulty?.toLowerCase() || 'moderate'} climbing route with ${tour.duration} day expedition`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-green-800 dark:text-green-400">
                    {tour.title}
                  </CardTitle>
                  <CardDescription>{tour.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-300">
                        Duration:
                      </span>
                      <span className="font-semibold text-green-700 dark:text-gray-300">
                        {tour.duration} days
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-300">
                        Difficulty:
                      </span>
                      <span className="font-semibold text-green-700 dark:text-gray-300">
                        {tour.difficulty}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-300">
                        Price:
                      </span>
                      <span className="font-semibold text-green-700 dark:text-gray-300">
                        {formatPrice(tour.price)}
                      </span>
                    </div>
                    <BookingFormDialog defaultService={tour.title}>
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        Book This Route
                      </Button>
                    </BookingFormDialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && !error && tours.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No Mount Kenya routes available at the moment.
          </p>
        )}
      </section>

    </div>
  );
}
