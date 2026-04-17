import React from "react";
import Link from "next/link";

export interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-24" }) => {
  return (
    <Link
      href="/"
      className={`ttnc-logo inline-block text-primary-6000 focus:outline-none focus:ring-0 ${className}`}
    >
      <span className="block text-xl font-semibold tracking-tight text-primary-6000 dark:text-neutral-100">
        DentalClinic
      </span>
    </Link>
  );
};

export default Logo;
