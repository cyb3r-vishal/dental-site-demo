"use client";

import React, { FC } from "react";
import { StaySearchFormFields } from "../type";
import StaySearchForm from "./(stay-search-form)/StaySearchForm";

export interface HeroSearchFormSmallProps {
  className?: string;
  defaultFieldFocus?: StaySearchFormFields;
}
const HEADING_TEXT = "Search Your Query";

const HeroSearchFormSmall: FC<HeroSearchFormSmallProps> = ({
  className = "",
  defaultFieldFocus,
}) => {
  const renderHeading = () => {
    return (
      <div className="h-[88px] flex justify-center">
        <div className="relative flex-shrink-0 flex items-center text-base text-neutral-900 dark:text-neutral-200 font-medium">
          <div className="relative select-none">
            <span>{HEADING_TEXT}</span>
            <span className="absolute top-full mt-1 block w-full h-0.5 rounded-full bg-neutral-800 dark:bg-neutral-100 mr-2" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`nc-HeroSearchFormSmall ${className}`}
      data-nc-id="HeroSearchFormSmall"
    >
      {renderHeading()}
      <div className="mt-2">
        <StaySearchForm defaultFieldFocus={defaultFieldFocus} />
      </div>
    </div>
  );
};

export default HeroSearchFormSmall;
