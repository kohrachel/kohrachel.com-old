"use client";

import { CaretLeft } from "@phosphor-icons/react";
import Link from "next/link";

export function BackLink() {
  return (
    <Link
      className="inline-flex w-fit items-center gap-2 rounded-full text-sm text-black/70 hover:text-black"
      href="/"
    >
      <CaretLeft size={16} />
      Back
    </Link>
  );
}
