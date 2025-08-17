import Link from "next/link";
import React from "react";
import ActiveLink from "./ActiveLink";

export default function Header() {
  return (
    <div className="w-[80%] m-auto flex justify-around">
      <Link href={"/"} className="text-2xl text-white">
        NextCaching
      </Link>
      <div>
        <ActiveLink href="/messages" title="Messages"></ActiveLink>
        <ActiveLink href="/share" title="New Message"></ActiveLink>
      </div>
    </div>
  );
}
