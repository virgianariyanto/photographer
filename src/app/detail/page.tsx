"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Detail() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (containerRef.current) {
      const animatedElements = containerRef.current.querySelectorAll(".scroll-fade-in");
      animatedElements.forEach((el) => {
        observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="bg-background min-h-screen text-on-background selection:bg-primary-fixed selection:text-on-primary-fixed pb-stack-xl">
      {/* Hero Section */}
      <section className="flex flex-col items-center pt-stack-lg md:pt-stack-xl px-margin-mobile md:px-margin-desktop">
        <div className="max-w-4xl w-full text-center">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-8">
            The Quiet Land
          </h1>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 border-t border-b border-primary/5 py-6">
            <div className="flex flex-col gap-1 items-center">
              <span className="font-label-caps text-label-caps text-on-surface-variant">Location</span>
              <span className="font-body-md text-body-md text-primary">Poland</span>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <span className="font-label-caps text-label-caps text-on-surface-variant">Season</span>
              <span className="font-body-md text-body-md text-primary">Autumn</span>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <span className="font-label-caps text-label-caps text-on-surface-variant">Year</span>
              <span className="font-body-md text-body-md text-primary">2023</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Image Narrative */}
      <div className="space-y-stack-lg md:space-y-stack-xl mt-stack-lg md:mt-stack-xl">
        
        {/* Image 1 */}
        <section className="w-full flex justify-center scroll-fade-in">
          <div className="w-full max-w-7xl px-0 md:px-margin-desktop relative aspect-[16/9]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq4Oz_8K0ndkrAzWWqxeLvR1wSGnjPh1kG_gJjXH7wdn2Syms48nG7G_r8ia5VKcOZv7gH2jjVb-ZMrr9O6JLBE-NiKJ6p8tUdlJk7UMoM1U-bGuHEZ7yef7DG6XW44DcrZRCNOkMqe16IdAJuPrsZOaoQTSg2cYi3yXPuidFVFuVeq57fcDSyO-YPCjMs2vxeVJVPBKMeMzr2rh5CbDnyZqIQmQDyR35_6IzZtj7TwwRKg6G4XQZXCg=s4096"
              alt="Polish hills in late autumn at golden hour"
              fill
              priority
              quality={100}
              sizes="(max-width: 768px) 100vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* Poetic Text 1 */}
        <section className="w-full flex justify-center py-stack-md px-margin-mobile scroll-fade-in">
          <div className="max-w-xl text-center">
            <p className="font-body-lg text-body-lg italic text-on-surface-variant leading-relaxed">
              &ldquo;The hills do not speak, they wait. Between the first frost and the final light, the landscape reveals its barest geometry.&rdquo;
            </p>
          </div>
        </section>

        {/* Image 2 - Offset Layout */}
        <section className="w-full flex flex-col md:flex-row justify-end px-margin-mobile md:px-margin-desktop gap-gutter scroll-fade-in">
          <div className="w-full md:w-3/4">
            <div className="relative w-full aspect-[4/5] bg-surface-container mb-6">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_Au-2DLoNuwBprRiIIIEpMP5VcOjJ02bRT8_GsqJfmw9zn99NgB_UNXTb8DzVjNFvrDxqSd1DpXJVnAkq27D-xZK-MlOL1vJsGAXbS84BiRfTcC5z81CNO1AgNv9Tr8R1LM56-c_8H8snfy0JyUbK2nBo6G2xs0BK33iBBY65kpDMOAKUje4Txi7USa6piIUfG9T2tTCEpVeEleN6e5pcktwhFqafEW7oiM0fkiR-94fp27OhI_p8LQ=s4096"
                alt="Frozen furrow in a Polish field with frost textures"
                fill
                quality={100}
                sizes="(max-width: 768px) 100vw, 75vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex justify-end">
              <span className="font-caption text-caption text-on-surface-variant">02 — Morning Frost Patterns</span>
            </div>
          </div>
        </section>

        {/* Image 3 - Wide Bleed */}
        <section className="w-full scroll-fade-in">
          <div className="relative w-full h-[819px] flex items-center justify-center">
            <div className="absolute inset-0 z-0">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ7PG0tSp4-fFpA3i1LMj9GaLLuqvpW3V68iGAPnzfdraNz4Hl2Yzwft4p_2kbfQ3sIAR1aHbex2OLi-8nZgTf8dfXwrKLaKhSCR3wooHAIDNqzXoePhZJCBxf0wJA5GbGiyuqzNvaCuh1Nq0FUADkNMvsdYNQvJZx9mj92gwNVq_cZmpjof3-frNrlgv9QYccDHbfXBCH8023MWrA7YojBCHn-B9af1OhyIisfOHtOAJ1vDwffgFdEg=s4096"
                alt="Dense pine forest in thick morning fog"
                fill
                quality={100}
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="relative z-10 px-margin-mobile text-center">
              <h2 className="font-headline-md text-headline-md text-white/90 drop-shadow-sm max-w-lg">
                The fog carries the weight of the silence.
              </h2>
            </div>
          </div>
        </section>

        {/* Poetic Text 2 */}
        <section className="w-full flex justify-center py-stack-md px-margin-mobile scroll-fade-in">
          <div className="max-w-xl">
            <p className="font-body-md text-body-md text-on-surface leading-loose text-justify">
              In the heart of the Lublin region, autumn arrives not as a season, but as a deliberate slowing of time. These photographs are an attempt to document that pause. There is a specific frequency of light that only exists when the sun stays low, scraping the horizon, turning every furrow of earth into a monument.
            </p>
          </div>
        </section>

        {/* Image Grid - Asymmetric */}
        <section className="w-full px-margin-mobile md:px-margin-desktop scroll-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
            <div className="md:col-span-7">
              <div className="relative w-full aspect-[3/2] bg-surface-container">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZEnUy4eNNWVP_xRmgmEPlkNChaW7tPD2PlBKMCebrzckewOaK_UHjwULvO3h8hIWioKrSEWjsj2J32WySszA8BT5_pDsfK27HsU9KoYaXehtYxz4eBxDuwDadI6F3xuPB7l-bYyY4IizsZ8Akuqz8Va4zJi5Mcm3imTKe7ZIarhStQwrl_Jqu7STqJKL6YMqSznDBDSf_PdvrpKgN8KpzAqSE-FGwA6Ovn05UhNKApYIXnel3yLqwVA=s4096"
                  alt="Small white chapel on a flat plain under a heavy sky"
                  fill
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-5 md:mt-24">
              <div className="relative w-full aspect-[2/3] bg-surface-container">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCELc_sm8N2p0rsalSv3_QOBdNn1GYamPi6xg3YCiuUGiBh1hsM1wM9mL9omWDQwIifIIhfzoifM_Aq0bPulgKVPL75q1pDvCjTi0ErCinWTH8I-UIgB1Xmk22gObMwQqXonD5GGuiERnj_LAZW4-wkLUfqpiTxZ4sNaRhbTL4RyBH9ixsYHThOB_tu4NNER3kITOsrAqWT8Z_YjfQQNYsK08zTX4OoZgn6nO_9dalELfKQJUBMmKQ7cw=s4096"
                  alt="Abstract detail of dried grass with slow shutter blur"
                  fill
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Closing Image */}
        <section className="w-full flex justify-center pb-stack-xl scroll-fade-in">
          <div className="w-full max-w-5xl px-margin-mobile md:px-0 relative aspect-[21/9]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9_6j4lUUyjD6jfFCgJDBrM5ZWSF1Rp0PPEpLeTZfiCsFiclIDyBr__G_DrihJnYWIpDEasw0MuOg5CHCCg9Ye3funZTp0dqQtnux3XgxJGmiaXEBfjsON4Ictvw74Z-y2H4nNyJxFoVdUW-v8AmFoEHiNLs-xb5pjdgs0WC-ujxbbUjBB1FJso88z5k-6dIY0XLZmw99jJM2PY26eF3xjw5wNm1CGlfLpugRFuahWVqv_JW9yCJl2DQ=s4096"
              alt="Distant village at twilight with a single warm window light"
              fill
              quality={100}
              sizes="(max-width: 768px) 100vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>
      </div>

      {/* Next Project Preview */}
      <section className="w-full bg-surface-container-low py-stack-xl px-margin-mobile md:px-margin-desktop border-t border-primary/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <span className="font-label-caps text-label-caps text-on-surface-variant mb-6">Up Next</span>
          <Link href="/work" className="group text-center">
            <h3 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary group-hover:text-primary/60 transition-colors">
              Coastal Echoes
            </h3>
            <div className="mt-8 overflow-hidden max-w-md mx-auto relative w-80 h-48 bg-surface-container">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHFC84dUKmOtJlxYP3ajLMHjoaN53ddixUmmYQL2YJrENJocFJVVyQcNaOLOEb2iKHj6lUu4XbRVM3dQMaFqsxQvEzLniQmERjDaiTE1N8vuIsZ-J2NcGI2UZNmRpZkIXjfEqs6B_DFjPxZ7U66j0NdBeRhofC42aWlbLuLffsqvnVim3mQ4uyYFKUjdDQLr3tPSACU2cRwy4kc5zS30d9OXrlAJ0oUJAuT4epZN4gIeOSYq8CpyHzqw=s4096"
                alt="Teaser image of sea long exposure at dusk"
                fill
                quality={100}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
