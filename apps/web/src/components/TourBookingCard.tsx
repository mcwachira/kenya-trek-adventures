"use client";

import { Button } from "@/components/ui/button";
import { useCurrency } from "@/hooks/useCurrency";
import BookingFormDialog from "@/components/BookingFormDialog";

interface TourBookingCardProps {
  price: number;
  tourTitle: string;
}

export default function TourBookingCard({ price, tourTitle }: TourBookingCardProps) {
  const { formatPrice } = useCurrency();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg sticky top-6">
      <div className="text-center mb-6">
        <div className="text-3xl font-bold text-green-800 dark:text-green-400">
          {formatPrice(price)}
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          Per person
        </p>
      </div>

      <BookingFormDialog defaultService={tourTitle}>
        <Button
          size="lg"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium"
        >
          Book This Tour →
        </Button>
      </BookingFormDialog>
    </div>
  );
}
