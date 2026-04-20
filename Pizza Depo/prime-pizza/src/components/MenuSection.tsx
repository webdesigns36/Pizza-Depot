"use client";

import Link from "next/link";
import Image from "next/image";

const menuCategories = [
  {
    id: 1,
    title: "ROUND PIES",
    description: "New York Style Pizza made for California plus exclusive specialty pie collabs and more!",
    image: "https://ext.same-assets.com/2713422881/810418267.gif",
  },
  {
    id: 2,
    title: "SQUARE PIES",
    description: "New York Style Pizza made for California with Gluten Free square options, amazing toppings and vegan cheese!",
    image: "https://ext.same-assets.com/2713422881/1833684660.gif",
  },
  {
    id: 3,
    title: "SIDES",
    description: "Not only pizza! Try our incredible sides including garlic knots, salads, meatballs and wings!",
    image: "https://ext.same-assets.com/2713422881/3169823601.gif",
  },
  {
    id: 4,
    title: "PASTA + SUBS",
    description: "Exclusive menu items at select locations! Try Vodka & Bolognese pastas and Chicken or Meatball Parm subs!",
    image: "https://ext.same-assets.com/2713422881/6194703.gif",
  },
];

export default function MenuSection() {
  return (
    <section className="bg-[#faf8f6] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <Link
              href="/menu"
              className="bg-[#ad1928] text-white font-league text-sm px-6 py-3 hover:bg-[#8a1420] transition-colors btn-prime"
            >
              VIEW FULL MENU →
            </Link>

            <h2 className="font-bebas text-4xl md:text-5xl text-[#ad1928]">
              EXPLORE THE<br />
              <span className="font-league">MENU</span>
            </h2>

            <Link
              href="/catering"
              className="bg-[#ad1928] text-white font-league text-sm px-6 py-3 hover:bg-[#8a1420] transition-colors btn-prime"
            >
              VIEW CATERING MENU →
            </Link>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {menuCategories.map((category) => (
            <div key={category.id} className="text-center group cursor-pointer">
              <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-lg">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover img-hover-scale"
                  unoptimized
                />
              </div>
              <h3 className="font-league text-[#ad1928] text-2xl md:text-3xl mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed px-2">
                {category.description}
              </p>
            </div>
          ))}
        </div>

        {/* Order Button */}
        <div className="text-center">
          <Link
            href="/locations"
            className="inline-block bg-[#ad1928] text-white font-league text-xl px-12 py-4 hover:bg-[#8a1420] transition-colors btn-prime"
          >
            ORDER <span className="italic">Prime</span> NOW →
          </Link>
        </div>
      </div>
    </section>
  );
}
