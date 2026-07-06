"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (containerRef.current) {
      const animatedElements = containerRef.current.querySelectorAll(".fade-in-trigger");
      animatedElements.forEach((el) => {
        observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="bg-background min-h-screen text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed pb-stack-xl">
      <main className="max-w-full px-margin-mobile md:px-margin-desktop mt-stack-xl">
        {/* About Section: Asymmetric Editorial Layout */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start mb-stack-xl">
          
          {/* Left Side: Minimalist Portrait */}
          <div className="md:col-span-5 fade-in-trigger opacity-0 translate-y-[10px]" style={{ animationDelay: "0.2s" }}>
            <div className="relative group">
              <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQyrbodWDSjp2-OY9kamRUQMG6yQ9S63qoQV7KGhjDYoOx1Rh1LVBfeQIM4qzcK5Iad8dInKKU7X5sy2exbAfuVzmrth607ajjyO3nTIcSaRvQgvswZp5r9ILzNSs3ztCHd6gCsxZ_xiNVCcqzssMTepcKX8Ez3mQogmwosaBXBu0fJ2YE1ae_gNcbFcTn9XwS8ZvhqsJ4gcYG-1jpKAKuUaRxUYc20uuPy0bSJI31OGXAyh3U8GNoHA"
                  alt="Portrait of Przemysław Kruk"
                  fill
                  priority
                  className="object-cover grayscale brightness-95 contrast-105"
                />
              </div>
              <div className="mt-4">
                <p className="font-label-caps text-label-caps text-outline uppercase">Landscape Photographer · Artist</p>
              </div>
            </div>
          </div>

          {/* Right Side: Bio & Philosophy */}
          <div className="md:col-span-6 md:col-start-7 mt-stack-md md:mt-0 fade-in-trigger opacity-0 translate-y-[10px]" style={{ animationDelay: "0.4s" }}>
            <h1 className="font-display-lg text-display-lg text-primary mb-8 leading-tight">
              Capturing the <span className="italic">Silent Dialogue</span> of Earth.
            </h1>
            <div className="space-y-6 max-w-xl">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Based in the heart of Europe, Przemysław Kruk is a landscape photographer whose work explores the profound stillness found at the edge of the world. His practice is a continuous meditation on light, time, and the human presence within the vastness of nature.
              </p>
              <div className="w-12 h-px bg-primary/20 my-8"></div>
              <h2 className="font-label-caps text-label-caps text-primary mb-4">The Philosophy</h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Przemysław's philosophy, &ldquo;Man in the Landscape,&rdquo; does not always require a physical figure. Instead, it captures the psychological footprint we leave behind—the sense of solitude that invites a viewer to inhabit the frame. He seeks the &ldquo;quiet light&rdquo; found during the fringes of the day, where shadows stretch and the landscape breathes.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Every photograph is treated as an editorial narrative, a singular moment of harmony where the chaos of the natural world settles into a deliberate composition. His work has been featured in international monographs and exhibited in galleries that celebrate the intersection of photography and fine art.
              </p>
            </div>

            {/* Contact & Socials Integrated into Bio Area */}
            <div className="mt-16 pt-8 border-t border-primary/5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                <div>
                  <h3 className="font-label-caps text-label-caps text-primary mb-4">Inquiries</h3>
                  <a
                    className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4 decoration-primary/20"
                    href="mailto:hello@przemyslawkruk.com"
                  >
                    hello@przemyslawkruk.com
                  </a>
                </div>
                <div>
                  <h3 className="font-label-caps text-label-caps text-primary mb-4">Connect</h3>
                  <div className="flex gap-6">
                    <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors" href="https://instagram.com" target="_blank" rel="noreferrer">
                      Instagram
                    </a>
                    <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors" href="https://facebook.com" target="_blank" rel="noreferrer">
                      Facebook
                    </a>
                    <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors" href="https://foundation.app" target="_blank" rel="noreferrer">
                      Foundation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recognition/Exhibition List Section */}
        <section className="mt-stack-xl mb-stack-xl fade-in-trigger opacity-0 translate-y-[10px]" style={{ animationDelay: "0.6s" }}>
          <div className="border-t border-primary/10 pt-stack-md">
            <h2 className="font-label-caps text-label-caps text-primary mb-12">Selected Recognition</h2>
            <div className="divide-y divide-primary/5">
              <div className="py-6 flex flex-col md:flex-row justify-between items-baseline gap-4">
                <span className="font-body-lg text-body-lg text-primary italic">The Solitude Series</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">Solo Exhibition · Warsaw 2023</span>
              </div>
              <div className="py-6 flex flex-col md:flex-row justify-between items-baseline gap-4">
                <span className="font-body-lg text-body-lg text-primary italic">International Landscape Awards</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">Gold Medalist · Fine Art 2022</span>
              </div>
              <div className="py-6 flex flex-col md:flex-row justify-between items-baseline gap-4">
                <span className="font-body-lg text-body-lg text-primary italic">Light &amp; Shadow Monograph</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">Published by Aperture Press 2021</span>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Atmospheric Visual Element */}
        <section className="w-full h-96 relative overflow-hidden bg-surface-variant mb-stack-xl flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <p className="font-display-lg text-display-lg text-primary/10 tracking-widest uppercase select-none">
              Solitude
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
