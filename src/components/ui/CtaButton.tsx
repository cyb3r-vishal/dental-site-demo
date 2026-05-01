"use client";

import Link from "next/link";
import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "emergency" | "whatsapp";
type Size = "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  block?: boolean;
}

type AnchorProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type Props = AnchorProps | ButtonProps;

// Consistent CTA component for the whole site. Square-ish radius (12px)
// and 48px default height — matches the dental design system guidelines.
export function CtaButton(props: Props) {
  const {
    variant = "primary",
    size = "md",
    icon,
    iconRight,
    className = "",
    children,
    block,
    ...rest
  } = props as CommonProps & Record<string, any>;

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
    "disabled:opacity-60 disabled:cursor-not-allowed";

  const sizes: Record<Size, string> = {
    md: "h-11 px-5 text-sm",
    lg: "h-14 px-7 text-base",
  };

  const variants: Record<Variant, string> = {
    primary:
      "bg-primary-6000 text-white hover:bg-primary-700 focus-visible:ring-primary-6000/60 shadow-sm",
    secondary:
      "bg-white text-primary-700 border border-primary-200 hover:bg-primary-50 focus-visible:ring-primary-6000/40",
    ghost:
      "bg-transparent text-neutral-700 hover:text-primary-700 hover:bg-primary-50",
    emergency:
      "bg-secondary-6000 text-white hover:bg-secondary-700 focus-visible:ring-secondary-6000/60 shadow-sm",
    whatsapp:
      "bg-[#25D366] text-white hover:bg-[#1EBE5D] focus-visible:ring-[#25D366]/60 shadow-sm",
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${block ? "w-full" : ""} ${className}`;

  if ("href" in props && props.href) {
    const { href, external, ...aRest } = rest as AnchorProps;
    const isExternal =
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("https://wa.me");

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...(aRest as any)}
        >
          {icon}
          <span>{children}</span>
          {iconRight}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...(aRest as any)}>
        {icon}
        <span>{children}</span>
        {iconRight}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}

export default CtaButton;
