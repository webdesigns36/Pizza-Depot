"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

export default function AnnouncementModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenModal = sessionStorage.getItem("hasSeenAnnouncementModal");
      if (!hasSeenModal) {
        setIsOpen(true);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    sessionStorage.setItem("hasSeenAnnouncementModal", "true");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop bg-black/50">
      <div className="relative bg-white max-w-lg w-full p-8 md:p-12 animate-slide-in shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close modal"
        >
          <X size={28} />
        </button>

        {/* Content */}
        <div className="text-center">
          <h2 className="font-league text-[#ad1928] text-4xl md:text-5xl mb-4 leading-tight">
            PRIME PIZZA VALLEY VILLAGE<br />
            OPENING EARLY MAY
          </h2>

          <p className="text-[#3e281e] text-lg mb-2">
            NY STYLE PIZZA, MADE FOR CA.
          </p>

          <p className="text-gray-600 mb-8">
            STAY UP TO DATE WITH ALL NEWS VALLEY VILLAGE AND PRIME.
          </p>

          <Link
            href="/signup"
            onClick={closeModal}
            className="inline-block border-2 border-[#3e281e] text-[#3e281e] font-league text-lg px-8 py-3 hover:bg-[#3e281e] hover:text-white transition-colors"
          >
            SIGN UP →
          </Link>
        </div>
      </div>
    </div>
  );
}
