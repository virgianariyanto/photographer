"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const parallaxBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!parallaxBgRef.current) return;
      const x = (window.innerWidth / 2 - e.pageX) / 120;
      const y = (window.innerHeight / 2 - e.pageY) / 120;
      parallaxBgRef.current.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div>
      {/* Main Content Canvas */}
      <main className="relative h-screen w-full overflow-hidden">
        {/* Hero Background Image (Fixed/Full Bleed) */}
        <div className="absolute inset-0 z-0 fade-in-bg overflow-hidden">
          <div
            ref={parallaxBgRef}
            className="parallax-bg absolute inset-0 scale-105"
            style={{ filter: "brightness(0.95)" }}
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbVXcxpIX7NflfzU5r9OeSH84-AkJkiZnSSeFsabwD7bDVLbY0DwwGxKjdZ_mpmm2O28h1BIJPbzbYac2raRP7M8BlpztyZ3ed8fVW0muyQfMCHmeZxzODJ3UJGfIXL6D-LK_oKxnJAaLzmV90sc2MyAUithjt8QnpUmh2qJN3Si_pBg-HGIqD6HKZ2lnDdrWendaNvXebK-XY3QKieW74yk-ED4Yv6vaHUZ5rlodaPrSoNhe6F5Kybg=s4096"
              alt="Przemysław Kruk landscape artwork background"
              fill
              priority
              quality={100}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          {/* Subtle Overlay for contrast */}
          <div className="absolute inset-0 bg-black/10 transition-opacity duration-1000"></div>
        </div>

        {/* Hero Typography Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-margin-mobile">
          <div className="fade-in-up flex flex-col items-center">
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-4 tracking-tight drop-shadow-sm">
              Przemysław Kruk
            </h1>
            <div className="w-12 h-[1px] bg-white/40 mb-6"></div>
            <p className="font-label-caps text-label-caps text-white/90 tracking-[0.25em] uppercase">
              Landscape Photographer · Poraj, Poland
            </p>
          </div>

          {/* Explore Prompt (Bottom Center) */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 fade-in-up">
            <div className="flex flex-col items-center gap-2">
              <span className="font-label-caps text-[10px] text-white/60 tracking-widest">SCROLL TO DISCOVER</span>
              <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Content Sections (For Scroll Context) */}
      <section className="bg-background py-stack-xl px-margin-mobile md:px-margin-desktop relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-gutter items-start">
            <div className="md:w-1/3">
              <h2 className="font-label-caps text-label-caps text-primary mb-stack-md opacity-50">THE PHILOSOPHY</h2>
            </div>
            <div className="md:w-2/3">
              <p className="font-display-lg text-headline-md text-on-surface-variant leading-relaxed">
                Chasing the quiet moments where light meets landscape. Based in the heart of Poland, my work explores the ethereal connection between the silence of the countryside and the dramatic arrival of dawn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-background py-stack-xl px-margin-mobile md:px-margin-desktop relative border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-gutter items-start">
            <div className="md:w-1/3">
              <h2 className="font-label-caps text-label-caps text-primary mb-stack-md opacity-50 font-semibold">CONTACT</h2>
            </div>
            <div className="md:w-2/3">
              <p className="font-display-lg text-headline-md text-on-surface-variant leading-relaxed mb-6">
                For assignments, exhibitions, licensing, or fine-art print inquiries, please reach out via email.
              </p>
              <a
                href="mailto:hello@przemyslawkruk.com"
                className="font-body-lg text-body-lg text-primary underline underline-offset-4 decoration-primary/20 hover:text-primary/70 transition-colors"
              >
                hello@przemyslawkruk.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
