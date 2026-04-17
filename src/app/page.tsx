import SectionSliderNewCategories from "@/components/SectionSliderNewCategories";
import React from "react";
import SectionSubscribe2 from "@/components/SectionSubscribe2";
import SectionOurFeatures from "@/components/SectionOurFeatures";
import SectionHowItWork from "@/components/SectionHowItWork";
import BackgroundSection from "@/components/BackgroundSection";
import { TaxonomyType } from "@/data/types";
import SectionGridAuthorBox from "@/components/SectionGridAuthorBox";
//

//
import HIW1img from "@/images/HIW2-1.png";
import HIW2img from "@/images/HIW2-2.png";
import HIW3img from "@/images/HIW2-3.png";
import HIW1imgDark from "@/images/HIW2-1-dark.png";
import HIW2imgDark from "@/images/HIW2-2-dark.png";
import HIW3imgDark from "@/images/HIW2-3-dark.png";


import SectionGridFeatureProperty from "./(home)/SectionGridFeatureProperty";
import SectionHero2 from "@/app/(server-components)/SectionHero";
import SectionGoogleReviews from "@/components/SectionGoogleReviews";


const DEMO_CATS_2: TaxonomyType[] = [
  {
    id: "1",
    href: "#contact",
    name: "General Dentistry",
    taxonomy: "category",
    count: 24,
    thumbnail:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    href: "#contact",
    name: "Cosmetic Dentistry",
    taxonomy: "category",
    count: 12,
    thumbnail:
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    href: "#contact",
    name: "Orthodontics",
    taxonomy: "category",
    count: 18,
    thumbnail:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    href: "#contact",
    name: "Dental Implants",
    taxonomy: "category",
    count: 8,
    thumbnail:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    href: "#contact",
    name: "Pediatric Dentistry",
    taxonomy: "category",
    count: 15,
    thumbnail:
      "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=800&q=80",
  },
];

function PageHome2() {
  return (
    <main className="nc-PageHome2 relative overflow-hidden">
      <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28">
        <SectionHero2 className="pt-4" />

        <SectionHowItWork
          data={[
            {
              id: 1,
              img: HIW1img,
              imgDark: HIW1imgDark,
              title: "Book Consultation",
              desc: "Easily schedule your next appointment online or with a quick call.",
            },
            {
              id: 2,
              img: HIW2img,
              imgDark: HIW2imgDark,
              title: "Meet the Dentist",
              desc: "Receive expert care and a customized treatment plan for your smile.",
            },
            {
              id: 3,
              img: HIW3img,
              imgDark: HIW3imgDark,
              title: "Enjoy Your Smile",
              desc: "Leave our clinic feeling confident and refreshed with a bright smile.",
            },
          ]}
        />

        <div id="services" className="relative py-16">
          <BackgroundSection />
          <SectionGridFeatureProperty />
        </div>

        <div id="about">
          <SectionOurFeatures type="type2" />
        </div>
        

        <SectionSliderNewCategories
          categories={DEMO_CATS_2}
          categoryCardType="card4"
          itemPerRow={4}
          heading="Our Dental Services"
          subHeading="Comprehensive care for your entire family"
        />

        <div id="doctors" className="relative py-16">
          <BackgroundSection className="bg-neutral-100 dark:bg-black dark:bg-opacity-20 " />
          <SectionGridAuthorBox boxCard="box2" />
        </div>

        <SectionSliderNewCategories
          heading="Explore by types of treatments"
          subHeading="Explore services based on your dental needs"
          categoryCardType="card5"
          itemPerRow={5}
        />

        <div id="contact">
          <SectionSubscribe2 />
        </div>

        <SectionGoogleReviews />
      </div>
    </main>
  );
}

export default PageHome2;
