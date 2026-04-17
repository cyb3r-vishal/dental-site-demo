import React, { FC } from "react";
import Image from "next/image";
import { StarIcon } from "@heroicons/react/24/solid";
import Heading from "@/shared/Heading";
import Avatar from "@/shared/Avatar";
import StartRating from "@/components/StartRating";
import googleLogo from "@/images/Google.svg";

export interface SectionGoogleReviewsProps {
  className?: string;
}

interface GoogleReview {
  id: number;
  name: string;
  date: string;
  rating: number;
  comment: string;
}

const DEMO_REVIEWS: GoogleReview[] = [
  {
    id: 1,
    name: "Ananya Sharma",
    date: "March 18, 2026",
    rating: 5,
    comment:
      "Excellent clinic experience. The dentist explained every step and made my treatment completely stress free.",
  },
  {
    id: 2,
    name: "Ravi Patel",
    date: "February 02, 2026",
    rating: 5,
    comment:
      "Very clean setup, friendly staff, and almost no waiting time. My tooth pain was gone after one visit.",
  },
  {
    id: 3,
    name: "Meera Nair",
    date: "January 11, 2026",
    rating: 4,
    comment:
      "Great consultation and clear pricing. Follow up reminders were helpful and the results looked natural.",
  },
];

const SectionGoogleReviews: FC<SectionGoogleReviewsProps> = ({
  className = "",
}) => {
  return (
    <div
      className={`nc-SectionGoogleReviews relative ${className}`}
      data-nc-id="SectionGoogleReviews"
    >
      <Heading
        isCenter
        desc="Real feedback from patients who visited our clinic and shared their experience publicly."
      >
        Trusted Google Reviews
      </Heading>

      <div className="mx-auto max-w-4xl rounded-3xl border border-neutral-200 dark:border-neutral-700 bg-gradient-to-r from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-800 p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-1.5">
          <Image src={googleLogo} alt="Google" className="h-4 w-4" />
          <span className="text-xs font-semibold tracking-wide text-neutral-700 dark:text-neutral-200">
            Google Reviews
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <StartRating className="!text-base" point={4.9} reviewCount={248} />
          <span className="text-sm text-neutral-500 dark:text-neutral-400">
            Average rating based on verified patient feedback.
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {DEMO_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar
                  userName={review.name}
                  sizeClass="h-10 w-10 text-base"
                  containerClassName="ring-1 ring-neutral-200 dark:ring-neutral-700"
                />
                <div>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {review.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {review.date}
                  </p>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-wide text-green-600 dark:text-green-400">
                verified
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  className={`h-4 w-4 ${
                    star <= review.rating
                      ? "text-yellow-500"
                      : "text-neutral-300 dark:text-neutral-600"
                  }`}
                />
              ))}
            </div>

            <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
              {review.comment}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default SectionGoogleReviews;