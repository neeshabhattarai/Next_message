"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function ActiveLink({
  href,
  title,
}: {
  href: string;
  title: string;
}) {
  const path = usePathname();
  const isActive = path.startsWith(href);
  return (
    <Link href={href}>
      <button
        className={
          isActive
            ? "py-1 px-3 bg-white text-black rounded"
            : "py-1 px-3 text-white rounded"
        }
      >
        {title}
      </button>
    </Link>
  );
}
