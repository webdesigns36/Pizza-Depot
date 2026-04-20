"use client";

import Image from "next/image";
import { Play } from "lucide-react";

const instagramPosts = [
  { id: 1, image: "https://ext.same-assets.com/2713422881/1628493625.webp", isVideo: true },
  { id: 2, image: "https://ext.same-assets.com/2713422881/3381132763.webp", isVideo: true },
  { id: 3, image: "https://ext.same-assets.com/2713422881/2995923310.webp", isVideo: false },
  { id: 4, image: "https://ext.same-assets.com/2713422881/2547007570.webp", isVideo: true },
  { id: 5, image: "https://ext.same-assets.com/2713422881/2596869104.webp", isVideo: false },
  { id: 6, image: "https://ext.same-assets.com/2713422881/3272401730.webp", isVideo: true },
];

const socialIcons = [
  { icon: "https://ext.same-assets.com/2713422881/3948917665.svg", href: "https://www.tiktok.com/@primepizzala", label: "TikTok" },
  { icon: "https://ext.same-assets.com/2713422881/2772928156.svg", href: "https://www.instagram.com/primepizzala/", label: "Instagram" },
  { icon: "https://ext.same-assets.com/2713422881/2145841859.svg", href: "https://www.facebook.com/primepizzala/", label: "Facebook" },
];

export default function InstagramFeed() {
  return (
    <section className="bg-[#faf8f6] py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Social Icons & Title */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {socialIcons.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                <Image src={social.icon} alt={social.label} width={32} height={32} />
              </a>
            ))}
          </div>
        </div>

        <h3 className="text-center font-league text-[#ad1928] text-2xl mb-8">
          <span className="font-bold">FOLLOW US</span> @PRIMEPIZZALA
        </h3>

        {/* Instagram Grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/primepizzala/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden group"
            >
              <Image
                src={post.image}
                alt="Instagram post"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {post.isVideo && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                  <Play className="text-white w-8 h-8 opacity-80" fill="white" />
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
