/*
 * From Uiverse.io by ali-sazzad - https://uiverse.io/ali-sazzad/plastic-shrimp-23
 * MIT License, Copyright (c) dylanharriscameron (Dylan), ali-sazzad (Sazzad ALI)
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SuperAwesomeGlowingCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function SuperAwesomeGlowingCard({
  children,
  className,
  ...props
}: SuperAwesomeGlowingCardProps) {
  return (
    <div className={cn("uiverse-shrimp-card", className)} {...props}>
      <div aria-hidden="true" className="uiverse-shrimp-bg" />
      <div aria-hidden="true" className="uiverse-shrimp-aurora" />
      {children ? (
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export default SuperAwesomeGlowingCard;
