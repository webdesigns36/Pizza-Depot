"use client";

import Link from "next/link";
import Image from "next/image";

export default function OrderNowBanner() {
  return (
    <Link
      href="/locations"
      className="block w-full bg-[#ad1928] py-4 hover:bg-[#8a1420] transition-colors"
    >
      <div className="flex items-center justify-center space-x-2">
        <span className="font-league text-white text-2xl md:text-3xl tracking-wider">
          ORDER
        </span>
        <Image
          src="https://ext.same-assets.com/2713422881/405400894.webp"
          alt="Prime"
          width={80}
          height={40}
          className="h-8 w-auto brightness-0 invert"
        />
        <span className="font-league text-white text-2xl md:text-3xl tracking-wider">
          NOW
        </span>
        <span className="text-white text-2xl">→</span>
      </div>
    </Link>
  );
}
