"use client";

import { CaretLeftIcon } from "@phosphor-icons/react";
import Link from "next/link";

export function BackLink() {
  return (
    <Link
      className="inline-flex w-fit items-center gap-2 rounded-full text-sm text-accent/70 hover:text-accent-light"
      href="/"
    >
      <CaretLeftIcon size={16} />
      Back
    </Link>
  );
}
