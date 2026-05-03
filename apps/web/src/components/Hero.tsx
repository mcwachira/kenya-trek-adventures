"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HeroImage from "@/assets/hero-background.jpg";
import { useTranslation } from "react-i18next";
import BookingFormDialog from "@/components/BookingFormDialog";

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HeroImage}
          alt="Mount Kenya peak at sunrise with Mount Kenya National Park in the background and a safari elephant silhouette"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-bold mb-2 animate-fade-in text-white">
          Stand on Top of Africa.
        </h1>
        <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-8 animate-fade-in">
          Expert-guided Mount Kenya expeditions & Big Five safaris — built for adventurers, backed by 15 years of experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <BookingFormDialog>
            <Button
              size="lg"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white btn-orange-glow px-8 py-3.5 rounded-[--radius] font-semibold text-base transition-all duration-200"
            >
              Book Your Adventure →
            </Button>
          </BookingFormDialog>

          <Link href="/mount-kenya">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white/70 text-white hover:bg-white/15 hover:border-white px-8 py-3.5 rounded-[--radius] font-semibold text-base transition-all duration-200"
            >
              View Expeditions
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="glass-card px-6 py-3 text-center">
            <div className="text-brand-orange font-bold text-2xl">500+</div>
            <div className="text-white/80 text-sm">
              {t("hero.stats.expeditions")}
            </div>
          </div>
          <div className="glass-card px-6 py-3 text-center">
            <div className="text-brand-orange font-bold text-2xl">15+</div>
            <div className="text-white/80 text-sm">
              {t("hero.stats.experience")}
            </div>
          </div>
          <div className="glass-card px-6 py-3 text-center">
            <div className="text-brand-orange font-bold text-2xl">98%</div>
            <div className="text-white/80 text-sm">
              {t("hero.stats.satisfaction")}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <ChevronDown className="text-white/60 animate-float" size={32} />
      </div>
    </section>
  );
};

export default Hero;
