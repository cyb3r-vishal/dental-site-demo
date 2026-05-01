import React from "react";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FeaturedTreatments from "@/components/home/FeaturedTreatments";
import DoctorsSection from "@/components/home/DoctorsSection";
import ClinicGallery from "@/components/home/ClinicGallery";
import Testimonials from "@/components/home/Testimonials";
import FaqPreview from "@/components/home/FaqPreview";
import LocationHours from "@/components/home/LocationHours";
import FinalCta from "@/components/home/FinalCta";

// Homepage — conversion-focused section order.
// Order: attention → trust → orientation → differentiation → proof → capture.
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <HowItWorks />
      <WhyChooseUs />
      <FeaturedTreatments />
      <DoctorsSection />
      <ClinicGallery />
      <Testimonials />
      <FaqPreview />
      <LocationHours />
      <FinalCta />
    </>
  );
}

