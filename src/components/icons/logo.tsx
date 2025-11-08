import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn(className)}
    {...props}
  >
    <path d="M14.5 17.5c-1.5 1.5-3.5 2.5-5.5 2.5-4.5 0-8-3.5-8-8s3.5-8 8-8c2 0 4 1 5.5 2.5" />
    <path d="M14.5 2.5c1.5 1.5 2.5 3.5 2.5 5.5 0 4.5-3.5 8-8 8-2 0-4-1-5.5-2.5" />
    <path d="m14 14-2-2-2-2" />
    <path d="M18 18.5c.5-1 .5-2.5 0-4" />
    <path d="M20.5 13.5c.5.5.5 1 0 1.5" />
  </svg>
);
