import React, { FC, ReactNode } from "react";
import ButtonPrimary from "@/shared/ButtonPrimary";
import HeaderFilter from "@/components/HeaderFilter";
import Image from "next/image";
import Link from "next/link";

export interface TreatmentDataType {
  id: string;
  title: string;
  desc: string;
  price: string;
  image: string;
  href: string;
}

const DEMO_TREATMENTS: TreatmentDataType[] = [
  {
    id: "1",
    title: "Teeth Whitening",
    desc: "Professional teeth whitening for a brighter, more confident smile.",
    price: "$199",
    image: "https://images.pexels.com/photos/3845564/pexels-photo-3845564.jpeg?auto=compress&cs=tinysrgb&w=800",
    href: "#contact",
  },
  {
    id: "2",
    title: "Dental Implants",
    desc: "Permanent and natural-looking tooth replacements.",
    price: "From $999",
    image: "https://images.pexels.com/photos/3845731/pexels-photo-3845731.jpeg?auto=compress&cs=tinysrgb&w=800",
    href: "#contact",
  },
  {
    id: "3",
    title: "Invisalign Clear Aligners",
    desc: "Straighten your teeth invisibly without metal braces.",
    price: "Consultation",
    image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=800&q=80",
    href: "#contact",
  },
  {
    id: "4",
    title: "Routine Checkup & Cleaning",
    desc: "Comprehensive exam, x-rays, and professional cleaning.",
    price: "$99",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    href: "#contact",
  },
];

export interface SectionGridFeaturePropertyProps {
  treatments?: TreatmentDataType[];
  gridClass?: string;
  heading?: ReactNode;
  subHeading?: ReactNode;
  headingIsCenter?: boolean;
  tabs?: string[];
}

const SectionGridFeatureProperty: FC<SectionGridFeaturePropertyProps> = ({
  treatments = DEMO_TREATMENTS,
  gridClass = "",
  heading = "Featured Treatments",
  subHeading = "Popular procedures tailored to improve your oral health",
  headingIsCenter,
  tabs = ["General", "Cosmetic", "Orthodontics", "Implants"],
}) => {
  const renderCard = (treatment: TreatmentDataType, index: number) => {
    return (
      <div key={index} className="group relative bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-700 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col sm:flex-row h-full">
        <Link href={treatment.href} className="absolute inset-0 z-10"></Link>
        <div className="relative flex-shrink-0 w-full sm:w-64 h-64 sm:h-full overflow-hidden">
          <Image 
            src={treatment.image} 
            alt={treatment.title} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="flex-grow p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">{treatment.title}</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">{treatment.desc}</p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-lg font-bold text-primary-6000">{treatment.price}</span>
            <span className="text-sm font-medium text-neutral-900 dark:text-white underline">Learn more</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="nc-SectionGridFeatureProperty relative">
      <HeaderFilter
        tabActive={"General"}
        subHeading={subHeading}
        tabs={tabs}
        heading={heading}
      />
      <div
        className={`grid gap-6 md:gap-8 grid-cols-1 xl:grid-cols-2 ${gridClass}`}
      >
        {treatments.map(renderCard)}
      </div>
      <div className="flex mt-16 justify-center items-center">
        <ButtonPrimary href="#contact">View All Services</ButtonPrimary>
      </div>
    </div>
  );
};

export default SectionGridFeatureProperty;
