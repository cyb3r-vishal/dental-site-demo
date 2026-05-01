import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

// Single container width primitive so every section lines up vertically.
// Matches the 1200px grid referenced in the design system.
export function Container({
  size = "default",
  className = "",
  children,
  ...rest
}: ContainerProps) {
  const width =
    size === "narrow"
      ? "max-w-3xl"
      : size === "wide"
      ? "max-w-[1320px]"
      : "max-w-[1200px]";
  return (
    <div
      {...rest}
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${width} ${className}`}
    >
      {children}
    </div>
  );
}

export default Container;
