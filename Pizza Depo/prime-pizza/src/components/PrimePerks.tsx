"use client";

import Link from "next/link";
import Image from "next/image";

export default function PrimePerks() {
  return (
    <section className="grid md:grid-cols-2 min-h-[500px]">
      {/* Left - Food Image */}
      <div className="relative h-[300px] md:h-auto">
        <Image
          src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80"
          alt="Prime Pizza Food"
          fill
          className="object-cover"
        />
      </div>

      {/* Right - Prime Perks Content */}
      <div className="bg-[#ad1928] flex flex-col items-center justify-center py-16 px-8 text-center">
        <div className="mb-6">
          <div className="flex flex-col items-center">
            <span className="font-league text-white text-3xl italic">Prime</span>
            <span className="font-league text-white text-5xl">PERKS</span>
            <div className="flex space-x-1 mt-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={`perk-${i}`} className="w-4 h-4 rounded-full border-2 border-white" />
              ))}
            </div>
          </div>
        </div>

        <h3 className="font-league text-white text-3xl mb-4">
          JOIN PRIME PERKS, FOR LOYALTY
        </h3>

        <div className="w-16 h-0.5 bg-white/50 mb-6" />

        <p className="text-white text-lg mb-8 max-w-md leading-relaxed">
          Unlock a new world of Prime Perks when you join our free loyalty
          program and earn rewards, birthday gifts, menu exclusives and more!
        </p>

        <Link
          href="/loyalty"
          className="inline-flex items-center bg-white text-[#ad1928] font-league text-lg px-8 py-3 hover:bg-gray-100 transition-colors btn-prime"
        >
          SIGN UP <span className="ml-2">→</span>
        </Link>
      </div>
    </section>
  );
}
