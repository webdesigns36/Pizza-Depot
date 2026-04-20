"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ShoppingCart } from "lucide-react";

const navLinks = [
  { href: "/menu", label: "MENU" },
  { href: "/locations", label: "LOCATIONS" },
  { href: "/promos", label: "PROMOS" },
  { href: "/catering", label: "CATERING" },
  { href: "/merch", label: "MERCH" },
  { href: "/careers", label: "CAREERS" },
];

const socialLinks = [
  { href: "https://www.tiktok.com/@primepizzala", icon: "https://ext.same-assets.com/2713422881/385109385.svg", label: "TikTok" },
  { href: "https://www.instagram.com/primepizzala/", icon: "https://ext.same-assets.com/2713422881/373628666.svg", label: "Instagram" },
  { href: "https://www.facebook.com/primepizzala/", icon: "https://ext.same-assets.com/2713422881/1604476601.svg", label: "Facebook" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Announcement Bar */}
      <div className="bg-[#ad1928] text-white text-center py-2.5 px-4">
        <p className="text-sm font-medium tracking-wide">
          <span className="mr-1">🍕</span>
          PRIME BREA NOW OPEN |{" "}
          <Link href="/locations" className="underline hover:no-underline">
            SEE LOCATIONS
          </Link>
          <span className="ml-1">🍕</span>
        </p>
      </div>

      {/* Main Header */}
      <div className="bg-[#faf8f6] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Desktop Nav Left */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-league text-[#ad1928] text-lg hover:opacity-70 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden text-[#ad1928]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="https://ext.same-assets.com/2713422881/405400894.webp"
                alt="Prime Pizza"
                width={160}
                height={80}
                className="h-16 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav Right + Social + Cart */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-league text-[#ad1928] text-lg hover:opacity-70 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Social + Cart */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                  >
                    <Image
                      src={social.icon}
                      alt={social.label}
                      width={24}
                      height={24}
                    />
                  </a>
                ))}
              </div>

              {/* Cart */}
              <Link
                href="/cart"
                className="flex items-center space-x-1 text-[#ad1928] hover:opacity-70 transition-opacity"
              >
                <ShoppingCart size={24} />
                <span className="font-medium">0</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#faf8f6] border-t border-gray-100 animate-fade-in">
            <nav className="flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-league text-[#ad1928] text-xl py-3 px-6 hover:bg-[#ad1928] hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Social Links */}
            <div className="flex items-center justify-center space-x-6 py-4 border-t border-gray-100">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width={28}
                    height={28}
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
