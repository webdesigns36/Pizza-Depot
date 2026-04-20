"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=80",
    title: "ROASTED JALAPENO RANCH IS HERE",
    description: "MARCH 10 IS NATIONAL RANCH DAY, AND WE BROUGHT YOU OUR BUTTERMILK RANCH WITH ROASTED JALAPENOS & CILANTRO. A SMOKY HEAT THAT HITS.",
    subtitle: "DUNK IT. DRIZZLE IT. ORDER EXTRA.",
    cta: "ORDER NOW",
    link: "/locations",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80",
    title: "NY STYLE PIZZA",
    description: "AUTHENTIC NEW YORK STYLE PIZZA MADE WITH LOVE IN LOS ANGELES. THIN CRUST, BIG FLAVOR.",
    subtitle: "MADE FOR CALIFORNIA.",
    cta: "VIEW MENU",
    link: "/menu",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1920&q=80",
    title: "SQUARE PIES NOW AVAILABLE",
    description: "DETROIT-STYLE SQUARE PIZZA WITH CRISPY EDGES AND PILLOWY DOUGH. GLUTEN-FREE OPTIONS AVAILABLE.",
    subtitle: "CRISPY. CHEESY. DELICIOUS.",
    cta: "ORDER NOW",
    link: "/locations",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center px-6">
            <div className="text-center max-w-3xl">
              <h2 className="font-league text-5xl md:text-7xl text-white mb-4 animate-slide-in">
                {slide.title}
              </h2>
              <p className="text-white text-lg md:text-xl mb-2 opacity-90 max-w-2xl mx-auto">
                {slide.description}
              </p>
              <p className="text-white text-base md:text-lg mb-6 opacity-80">
                {slide.subtitle}
              </p>
              <Link
                href={slide.link}
                className="inline-block bg-[#ad1928] text-white font-league text-lg px-8 py-3 hover:bg-[#8a1420] transition-colors btn-prime"
              >
                {slide.cta} →
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#ad1928] text-white flex items-center justify-center hover:bg-[#8a1420] transition-colors z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#ad1928] text-white flex items-center justify-center hover:bg-[#8a1420] transition-colors z-10"
        aria-label="Next slide"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={`slide-dot-${slides[index].id}`}
            type="button"
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
