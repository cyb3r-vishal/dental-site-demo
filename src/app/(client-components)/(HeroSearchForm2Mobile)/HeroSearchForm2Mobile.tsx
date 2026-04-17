"use client";

import React from "react";

const HeroSearchForm2Mobile = () => {
  const renderMobileNav = () => {
    return (
      <div className="w-full relative flex items-center justify-center border border-neutral-200 dark:border-neutral-6000 rounded-full shadow-lg px-2 py-1.5">
        <div className="flex items-center font-medium text-sm">
          <a href="/" className="block pl-5 pr-4 cursor-pointer py-2">
            Home
          </a>
          <span className="h-5 w-[1px] bg-neutral-300 dark:bg-neutral-700"></span>
          <a href="#contact" className="block px-4 cursor-pointer py-2">
            Contact us
          </a>
          <span className="h-5 w-[1px] bg-neutral-300 dark:bg-neutral-700"></span>
          <a href="#about" className="block px-4 cursor-pointer font-normal py-2">
            About us
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="HeroSearchForm2Mobile">
      {renderMobileNav()}
    </div>
  );
};

export default HeroSearchForm2Mobile;
