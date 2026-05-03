"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Loader2, CheckCircle, MessageCircle, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { BookingFormData, bookingSchema } from "@/lib/auth";
import { useBookings } from "@/hooks/useBooking";
import { useToursData } from "@/hooks/useTours";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface BookingFormDialogProps {
  defaultService?: string;
  children: React.ReactNode;
}

export default function BookingFormDialog({
  defaultService,
  children,
}: BookingFormDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { createBookingAsync } = useBookings();
  const { tours, isLoading: toursLoading } = useToursData();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: defaultService || "",
      guests: 1,
    },
  });

  const watchService = watch("service");

  const onSubmit = async (data: BookingFormData) => {
    if (!data.date) {
      toast.error("Please select a date");
      return;
    }

    setIsSubmitting(true);

    try {
      await createBookingAsync({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        service: data.service,
        guests: data.guests,
        date: format(data.date, "yyyy-MM-dd"),
        message: data.message || null,
        status: "pending",
      });

      setIsSuccess(true);
      toast.success("Booking submitted successfully!");
      
      // Reset form after 3 seconds and close dialog
      setTimeout(() => {
        reset();
        setSelectedDate(undefined);
        setIsSuccess(false);
        setIsOpen(false);
      }, 3000);
    } catch (error: any) {
      console.error("Error submitting booking:", error);
      toast.error("Failed to submit booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setIsOpen(false);
      reset();
      setSelectedDate(undefined);
      setIsSuccess(false);
    }
  };

  const SuccessContent = () => (
    <div className="text-center py-8">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      <h3 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-2">
        Booking Received!
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        We'll contact you within 24 hours to confirm your adventure.
      </p>
      <Button
        asChild
        className="bg-green-600 hover:bg-green-700 w-full"
      >
        <a
          href="https://wa.me/254721876253?text=Hello%20I%20just%20submitted%20a%20booking%20and%20would%20like%20to%20confirm"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          Contact on WhatsApp
        </a>
      </Button>
    </div>
  );

  const FormContent = () => (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">
            Full Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            placeholder="John Doe"
            {...register("name")}
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            {...register("email")}
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone (Optional)</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+254 700 000000"
            {...register("phone")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="guests">
            Number of Guests <span className="text-red-500">*</span>
          </Label>
          <Input
            id="guests"
            type="number"
            min="1"
            max="50"
            {...register("guests", { valueAsNumber: true })}
            className={errors.guests ? "border-red-500" : ""}
          />
          {errors.guests && (
            <p className="text-sm text-red-500">
              {errors.guests.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">
          Select Tour <span className="text-red-500">*</span>
        </Label>
        <Select
          value={watchService}
          onValueChange={(value) => setValue("service", value)}
          disabled={toursLoading}
        >
          <SelectTrigger
            className={errors.service ? "border-red-500" : ""}
          >
            <SelectValue placeholder={toursLoading ? "Loading tours..." : "Choose your adventure"} />
          </SelectTrigger>
          <SelectContent>
            {tours.map((tour) => (
              <SelectItem key={tour._id} value={tour.title}>
                {tour.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && (
          <p className="text-sm text-red-500">{errors.service.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>
          Preferred Date <span className="text-red-500">*</span>
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !selectedDate && "text-muted-foreground",
                errors.date && "border-red-500",
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? (
                format(selectedDate, "PPP")
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                setSelectedDate(date);
                if (date) setValue("date", date);
              }}
              disabled={(date) =>
                date < new Date(new Date().setHours(0, 0, 0, 0))
              }
              initialFocus
            />
          </PopoverContent>
        </Popover>
        {errors.date && (
          <p className="text-sm text-red-500">{errors.date.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Special Requests (Optional)</Label>
        <Textarea
          id="message"
          placeholder="Tell us about any special requirements or questions..."
          rows={4}
          {...register("message")}
        />
      </div>

      <DialogFooter>
        <Button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Booking"
          )}
        </Button>
      </DialogFooter>

      <p className="text-xs text-center text-gray-500 dark:text-gray-400">
        By submitting this form, you agree to our Terms of Service and
        Privacy Policy
      </p>
    </form>
  );

  const content = isSuccess ? <SuccessContent /> : <FormContent />;

  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          {children}
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[90vh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="text-green-800">Book Your Adventure</SheetTitle>
            <SheetDescription>
              Fill out the form below and we'll get back to you within 24 hours
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 py-4">
            {content}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-green-800">Book Your Adventure</DialogTitle>
          <DialogDescription>
            Fill out the form below and we'll get back to you within 24 hours
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {content}
        </div>
      </DialogContent>
    </Dialog>
  );
}
