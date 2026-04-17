import CardAuthorBox from "@/components/CardAuthorBox";
import CardAuthorBox2 from "@/components/CardAuthorBox2";
import Heading from "@/shared/Heading";
import { AuthorType } from "@/data/types";
import React, { FC } from "react";
import ButtonPrimary from "@/shared/ButtonPrimary";
import ButtonSecondary from "@/shared/ButtonSecondary";

export interface SectionGridAuthorBoxProps {
  className?: string;
  authors?: AuthorType[];
  boxCard?: "box1" | "box2";
  gridClassName?: string;
}

const DEMO_DATA: AuthorType[] = [
  {
    id: 1,
    firstName: "Truelock",
    lastName: "Alric",
    displayName: "Dr. Truelock Alric",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80",
    bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=400&q=80",
    count: 40,
    desc: "Expert in General Dentistry and oral health maintenance.",
    jobName: "General Dentist",
    href: "#contact",
    starRating: 4.8,
  },
  {
    id: 2,
    firstName: "Birrell",
    lastName: "Chariot",
    displayName: "Dr. Birrell Chariot",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80",
    bgImage: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=400&q=80",
    count: 113,
    desc: "Specialist in Orthodontics and Invisalign treatments.",
    jobName: "Orthodontist",
    href: "#contact",
    starRating: 4.9,
  },
  {
    id: 3,
    firstName: "Foulcher",
    lastName: "Nathanil",
    displayName: "Dr. Foulcher Nathanil",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
    bgImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80",
    count: 43,
    desc: "Renowned Cosmetic Dentist focusing on smile makeovers.",
    jobName: "Cosmetic Dentist",
    href: "#contact",
    starRating: 4.7,
  },
  {
    id: 4,
    firstName: "Falconar",
    lastName: "Agnes",
    displayName: "Dr. Falconar Agnes",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80",
    bgImage: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=400&q=80",
    count: 36,
    desc: "Pediatric Dentist dedicated to children's oral health.",
    jobName: "Pediatric Dentist",
    href: "#contact",
    starRating: 5.0,
  },
  {
    id: 5,
    firstName: "Tousy",
    lastName: "Vita",
    displayName: "Dr. Tousy Vita",
    avatar: "https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=crop&w=400&q=80",
    bgImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=400&q=80",
    count: 38,
    desc: "Specialist in Periodontics and implant surgery.",
    jobName: "Periodontist",
    href: "#contact",
    starRating: 4.8,
  },
];

const SectionGridAuthorBox: FC<SectionGridAuthorBoxProps> = ({
  className = "",
  authors = DEMO_DATA,
  boxCard = "box1",
  gridClassName = "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ",
}) => {
  return (
    <div
      className={`nc-SectionGridAuthorBox relative ${className}`}
      data-nc-id="SectionGridAuthorBox"
    >
      <Heading desc="Rating based on customer reviews" isCenter>
        Meet Our Top Dentists
      </Heading>
      <div className={`grid gap-6 md:gap-8 ${gridClassName}`}>
        {authors.map((author, index) =>
          boxCard === "box2" ? (
            <CardAuthorBox2 key={author.id} author={author} />
          ) : (
            <CardAuthorBox
              index={index < 3 ? index + 1 : undefined}
              key={author.id}
              author={author}
            />
          )
        )}
      </div>
      <div className="mt-16 flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-5">
        <ButtonPrimary href="/about">View All Doctors</ButtonPrimary>
      </div>
    </div>
  );
};

export default SectionGridAuthorBox;
