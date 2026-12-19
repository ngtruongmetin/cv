import type React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Section({ className, ...props }: BadgeProps) {
  return (
    <section
      className={cn("flex min-h-0 flex-col gap-y-3 print:gap-y-1", className)}
      {...props}
    />
  );
}

interface SectionHeadingProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <h2 className={cn("text-xl font-bold", className)} id={id}>
      {children}
      <span
        className="ml-2 inline-block size-1.5 translate-y-[-1px] rounded-full bg-black align-middle"
        aria-hidden="true"
      />
    </h2>
  );
}
