"use client";

import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { href: "/collabs", label: "COLLABS" },
  { href: "/loyalty", label: "LOYALTY" },
  { href: "/fundraising", label: "FUNDRAISING" },
  { href: "/gift-cards", label: "GIFT CARDS" },
  { href: "/press", label: "PRESS" },
  { href: "/careers", label: "CAREERS" },
  { href: "/allergen-guide", label: "ALLERGEN GUIDE" },
  { href: "/contact", label: "CONTACT" },
  { href: "/privacy", label: "PRIVACY POLICY" },
];

export default function Footer() {
  return (
    <footer className="bg-[#faf8f6]">
      {/* Checkered Border */}
      <div className="h-4 checkered-pattern-sm" />

      {/* Email Signup */}
      <div className="py-8 flex items-center justify-center">
        <Link
          href="/signup"
          className="flex items-center space-x-4 hover:opacity-90 transition-opacity"
        >
          <div className="text-[#3e281e] text-xs text-right leading-tight">
            <div>STAY UP TO DATE</div>
            <div>WITH ALL THINGS</div>
          </div>
          <span className="font-league text-[#ad1928] text-3xl italic">Prime</span>
          <span className="bg-[#ad1928] text-white font-league text-sm px-4 py-2">
            SIGN UP →
          </span>
        </Link>
      </div>

      {/* Footer Links */}
      <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 pb-6">
        {footerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-league text-[#3e281e] hover:text-[#ad1928] transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Checkered Border */}
      <div className="h-4 checkered-pattern-sm" />

      {/* Copyright */}
      <div className="bg-white py-6 text-center">
        <p className="text-[#3e281e] font-league text-lg">
          ©2026 PRIME PIZZA
        </p>
      </div>
    </footer>
  );
}
