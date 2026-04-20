"use client";

import Link from "next/link";

export default function EmailSignup() {
  return (
    <section className="bg-[#ad1928] py-4">
      <div className="max-w-4xl mx-auto px-4 flex items-center justify-center">
        <Link
          href="/signup"
          className="flex items-center space-x-4 hover:opacity-90 transition-opacity"
        >
          <span className="font-league text-white text-xl italic">Prime</span>
          <div className="text-white text-xs text-center leading-tight">
            <div>NEWS AND SPECIAL OFFERS</div>
            <div className="font-league text-lg">EMAIL LIST</div>
          </div>
          <span className="bg-white text-[#ad1928] font-league text-sm px-4 py-2">
            SIGN UP →
          </span>
        </Link>
      </div>
    </section>
  );
}
