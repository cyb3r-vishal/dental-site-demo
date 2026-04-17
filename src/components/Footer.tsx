"use client";

import Logo from "@/shared/Logo";
import SocialsList1 from "@/shared/SocialsList1";
import { CustomLink } from "@/data/types";
import React from "react";
import FooterNav from "./FooterNav";

export interface WidgetFooterMenu {
  id: string;
  title: string;
  menus: CustomLink[];
}

const widgetMenus: WidgetFooterMenu[] = [
  {
    id: "1",
    title: "Our Services",
    menus: [
      { href: "#services", label: "General Dentistry" },
      { href: "#services", label: "Cosmetic Dentistry" },
      { href: "#services", label: "Orthodontics" },
      { href: "#services", label: "Dental Implants" },
      { href: "#services", label: "Pediatric Dentistry" },
    ],
  },
  {
    id: "2",
    title: "Patient Info",
    menus: [
      { href: "#info", label: "New Patients" },
      { href: "#info", label: "Insurance & Financing" },
      { href: "#contact", label: "Patient Forms" },
      { href: "#info", label: "FAQ" },
      { href: "#info", label: "Dental Blog" },
    ],
  },
  {
    id: "3",
    title: "Our Clinic",
    menus: [
      { href: "#about", label: "About Us" },
      { href: "#team", label: "Meet the Team" },
      { href: "#contact", label: "Contact Us" },
      { href: "#contact", label: "Book Appointment" },
      { href: "#about", label: "Careers" },
    ],
  },
  {
    id: "4",
    title: "Legal & Privacy",
    menus: [
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Terms of Service" },
      { href: "#", label: "HIPAA Notice" },
      { href: "#", label: "Accessibility" },
      { href: "#", label: "Cookie Policy" },
    ],
  },
];

const Footer: React.FC = () => {
  const renderWidgetMenuItem = (menu: WidgetFooterMenu, index: number) => {
    return (
      <div key={index} className="text-sm">
        <h2 className="font-semibold text-neutral-700 dark:text-neutral-200">
          {menu.title}
        </h2>
        <ul className="mt-5 space-y-4">
          {menu.menus.map((item, index) => (
            <li key={index}>
              <a
                key={index}
                className="text-neutral-6000 dark:text-neutral-300 hover:text-black dark:hover:text-white"
                href={item.href}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <>
      <FooterNav />

      <div className="nc-Footer relative py-24 lg:py-28 border-t border-neutral-200 dark:border-neutral-700">
        <div className="container grid grid-cols-2 gap-y-10 gap-x-5 sm:gap-x-8 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-10 ">
          <div className="grid grid-cols-4 gap-5 col-span-2 md:col-span-4 lg:md:col-span-1 lg:flex lg:flex-col">
            <div className="col-span-2 md:col-span-1">
              <Logo />
            </div>
            <div className="col-span-2 flex items-center md:col-span-3">
              <SocialsList1 className="flex items-center space-x-3 lg:space-x-0 lg:flex-col lg:space-y-2.5 lg:items-start" />
            </div>
          </div>
          {widgetMenus.map(renderWidgetMenuItem)}
        </div>
      </div>
    </>
  );
};

export default Footer;
