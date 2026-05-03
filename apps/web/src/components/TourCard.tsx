"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Mountain, Users, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCurrency } from "@/hooks/useCurrency";
import { Tour } from "@/types";
import { getScarcityBanner, getScarcityColorClass } from "@/utils/scarcity";
import BookingFormDialog from "@/components/BookingFormDialog";

interface TourCardProps {
  tour: Tour;
  index?: number;
  onBookTrip?: (tourName: string) => void;
}

export default function TourCard({ tour, index = 0, onBookTrip }: TourCardProps) {
  const { formatPrice } = useCurrency();
  const scarcityBanner = getScarcityBanner(tour.spotsLeft || 12);
  
  const inclusions = [
    "Professional guide",
    "All permits included", 
    "Meals included",
    "Safety equipment"
  ];

  return (
    <Card className="bg-card border border-border overflow-hidden card-hover rounded-[--radius]">
      {/* TOP: Full-width image with gradient overlay and badges */}
      <div className="relative w-full aspect-video">
        <Image
          src={tour.imageUrl || "/placeholder-tour.jpg"}
          alt={`${tour.title} - ${tour.category === 'mount-kenya' ? 'Mount Kenya climbing adventure' : tour.category === 'safaris' ? 'Kenya wildlife safari experience' : 'Kenya day trip adventure'} with ${tour.difficulty?.toLowerCase() || 'moderate'} difficulty level`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={index === 0}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 tour-card-overlay" />
        
        {/* Top-left: Price Badge */}
        <div className="absolute top-4 left-4">
          <Badge className="price-badge">
            From ${formatPrice(tour.price)}
          </Badge>
        </div>
        
        {/* Top-right: Status Badges */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {tour.popular && (
            <Badge className="stat-chip">
              Most Popular
            </Badge>
          )}
          {tour.limitedSpots && (
            <Badge className="stat-chip">
              Limited Spots
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-6 space-y-4">
        {/* BODY: Tour name, description, and icon+stat chips */}
        <div className="space-y-3">
          <div>
            <h3 className="text-card-foreground font-bold text-lg mb-2">
              {tour.title}
            </h3>
            <p className="text-muted-foreground text-sm line-clamp-2">
              {tour.description}
            </p>
          </div>
          
          {/* Icon+Stat Chips Row */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-[--radius]">
              <Clock className="h-4 w-4 text-brand-teal" />
              <span className="text-sm text-muted-foreground">
                {tour.duration || "7"} Days
              </span>
            </div>

            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-[--radius]">
              <Mountain className="h-4 w-4 text-brand-teal" />
              <span className="text-sm text-muted-foreground">
                {tour.difficulty || "Moderate"}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-[--radius]">
              <Users className="h-4 w-4 text-brand-orange" />
              <span className="text-sm text-muted-foreground">
                Max {tour.maxGuests || 8} people
              </span>
            </div>
          </div>
        </div>

        {/* INCLUSIONS: 2-column list with green checkmarks */}
        <div className="grid grid-cols-2 gap-2">
          {inclusions.slice(0, 4).map((inclusion, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-brand-teal flex-shrink-0" />
              <span className="text-sm text-muted-foreground">
                {inclusion}
              </span>
            </div>
          ))}
        </div>

        {/* URGENCY ROW: Dynamic scarcity banner */}
        {scarcityBanner.show && (
          <div className={`border rounded-lg p-3 ${getScarcityColorClass(scarcityBanner.type)}`}>
            <div className="flex items-center gap-2 text-sm font-medium">
              {scarcityBanner.message}
            </div>
          </div>
        )}

        {/* FOOTER: Two buttons side by side */}
        <div className="flex gap-3 pt-4">
          <BookingFormDialog defaultService={tour.title}>
            <Button
              size="lg"
              className="flex-1 bg-primary hover:bg-brand-orange-dark text-primary-foreground font-medium rounded-[--radius]"
            >
              Book This Trip →
            </Button>
          </BookingFormDialog>
          
          <Button
            asChild
            variant="outline"
            size="lg"
            className="flex-1 border-border text-muted-foreground hover:bg-muted hover:text-foreground font-medium"
          >
            <Link href={`/tours/${tour._id}`}>
              View Itinerary
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
