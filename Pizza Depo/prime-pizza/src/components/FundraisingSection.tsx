"use client";

import Link from "next/link";

export default function FundraisingSection() {
  return (
    <section className="relative min-h-[500px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative grid md:grid-cols-2 h-full min-h-[500px]">
        {/* Left - Fundraising */}
        <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg">
            {/* Pizza Box Icon */}
            <div className="mb-6">
              <div className="w-32 h-32 mx-auto bg-white rounded-lg flex items-center justify-center p-4">
                <div className="text-center">
                  <div className="font-league text-[#ad1928] text-xs leading-tight">
                    PRIME<br />PIZZA<br />PRIME<br />PIZZA
                  </div>
                </div>
              </div>
            </div>

            <p className="text-white text-sm mb-2 tracking-widest">PIZZA WITH A PURPOSE</p>
            <h3 className="font-league text-white text-5xl mb-6">FUNDRAISING</h3>

            <Link
              href="/fundraising"
              className="inline-flex items-center bg-white text-[#3e281e] font-league text-lg px-8 py-3 hover:bg-gray-100 transition-colors btn-prime"
            >
              LEARN MORE <span className="ml-2">→</span>
            </Link>
          </div>
        </div>

        {/* Right - Text Signup */}
        <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
          <p className="text-white text-sm mb-2 tracking-widest">PRIME PIZZA</p>
          <h3 className="font-league text-white text-5xl mb-6 italic">texts are live!</h3>

          <p className="text-white text-lg mb-8 max-w-md leading-relaxed italic">
            TEXT "JOIN" TO 1-833-545-1261 AND NEVER MISS A SLICE. BE THE FIRST TO
            HEAR ABOUT NEW MENU DROPS, UNLOCK SECRET DEALS, GET IN ON COMMUNITY
            HANGS AND MORE!
          </p>

          <a
            href="sms:+18335451261"
            className="inline-flex items-center bg-white text-[#3e281e] font-league text-lg px-8 py-3 hover:bg-gray-100 transition-colors btn-prime"
          >
            TEXT TO JOIN <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
