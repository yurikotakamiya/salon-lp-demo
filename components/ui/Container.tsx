import { type ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  wide?: boolean;
};

export function Container({
  children,
  className = "",
  as: Tag = "div",
  wide = false,
}: ContainerProps) {
  const maxW = wide ? "max-w-6xl" : "max-w-5xl";

  return (
    <Tag
      className={`mx-auto w-full ${maxW} px-5 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </Tag>
  );
}
