import React, { FC } from "react";
import Image, { StaticImageData } from "next/image";
import Badge from "@/shared/Badge";

export interface SectionOurFeaturesProps {
  className?: string;
  rightImg?: StaticImageData | string;
  type?: "type1" | "type2";
}

const SectionOurFeatures: FC<SectionOurFeaturesProps> = ({
  className = "lg:py-14",
  rightImg = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
  type = "type1",
}) => {
  return (
    <div
      className={`nc-SectionOurFeatures relative flex flex-col items-center ${
        type === "type1" ? "lg:flex-row" : "lg:flex-row-reverse"
      } ${className}`}
      data-nc-id="SectionOurFeatures"
    >
      <div className="flex-grow">
        <Image
          src={rightImg}
          alt="Dental Clinic"
          width={800}
          height={800}
          className="rounded-3xl"
        />
      </div>
      <div
        className={`max-w-2xl flex-shrink-0 mt-10 lg:mt-0 lg:w-2/5 ${
          type === "type1" ? "lg:pl-16" : "lg:pr-16"
        }`}
      >
        <span className="uppercase text-sm text-gray-400 tracking-widest">
          BENEFITS
        </span>
        <h2 className="font-semibold text-4xl mt-5">Why Choose Us </h2>

        <ul className="space-y-10 mt-16">
          <li className="space-y-4">
            <Badge name="Experienced" />
            <span className="block text-xl font-semibold">
              Expert Dental Professionals
            </span>
            <span className="block mt-5 text-neutral-500 dark:text-neutral-400">
              Our team consists of highly skilled dentists with years of experience.
            </span>
          </li>
          <li className="space-y-4">
            <Badge color="green" name="Comfortable " />
            <span className="block text-xl font-semibold">
              Modern & Relaxing Environment
            </span>
            <span className="block mt-5 text-neutral-500 dark:text-neutral-400">
              We ensure every patient feels comfortable and safe during their visit.
            </span>
          </li>
          <li className="space-y-4">
            <Badge color="red" name="Technology" />
            <span className="block text-xl font-semibold">
              Advanced Dental Tech
            </span>
            <span className="block mt-5 text-neutral-500 dark:text-neutral-400">
              Equipped with the latest tools to provide the most effective treatments.
            </span>
          </li>
        </ul>

        <div className="mt-12">
          <a
            href="#contact"
            className="nc-Button flex-shrink-0 relative h-auto inline-flex items-center justify-center rounded-full transition-colors border-transparent bg-primary-6000 hover:bg-primary-700 text-neutral-50 px-6 py-3 font-medium text-sm sm:px-8 sm:py-4 sm:text-base"
          >
            Learn More About Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default SectionOurFeatures;
