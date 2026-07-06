"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Work() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-8");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (containerRef.current) {
      const sections = containerRef.current.querySelectorAll("section");
      sections.forEach((section) => {
        section.classList.add("transition-all", "duration-1000", "ease-out", "opacity-0", "translate-y-8");
        observer.observe(section);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background min-h-screen text-on-background selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Hero / Introduction */}
      <header className="px-margin-mobile md:px-margin-desktop mt-stack-lg mb-stack-xl max-w-screen-2xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-stack-md">
            Landscapes of the quiet soul.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            A collection of moments captured in the silence of nature, where light defines the geography of emotion.
          </p>
        </div>
      </header>

      {/* Portfolio Grid */}
      <main ref={containerRef} className="px-margin-mobile md:px-margin-desktop space-y-stack-xl max-w-screen-2xl mx-auto pb-stack-xl">
        
        {/* Large Single Column Feature */}
        <section className="w-full">
          <Link href="/detail" className="block group">
            <div className="image-container overflow-hidden bg-surface-container mb-6 relative w-full aspect-[16/9]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEgzXExbSp_KxGrOITuVFzf9qinS0uChDseIYBg3N01UJzbjR-g1u8qJX1QXqLFlgC3whWk4Jpoj4HeW7piqBl--lGd5blgRe5vekZ2oQKTClZ6BrvfajZFQEDiXb8tkBo3r8sJIMNmTE5UnksXZUEydEaXHXC3GqwB_gdbvfvEfhiYr0yPtWowtwz1cQepqSdnvyCL3vGy0C6n9QXVs1cmICovrgPOlZhs0TWL2wmE-0DWs8nASHuOg=s4096"
                alt="Maramureș region in Romania during springtime"
                fill
                priority
                quality={100}
                sizes="(max-width: 768px) 100vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label-caps text-label-caps text-primary group-hover:opacity-70 transition-opacity">
                Spring time. Maramureș. Romania
              </span>
              <span className="font-caption text-caption text-on-surface-variant italic">
                Series: Rural Rhythms, 2023
              </span>
            </div>
          </Link>
        </section>

        {/* Alternating Two Column */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-y-stack-lg md:gap-x-gutter">
          <div className="md:col-start-1 md:col-span-7">
            <Link href="/detail" className="block group">
              <div className="image-container overflow-hidden bg-surface-container mb-6 relative w-full aspect-[4/5]">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCirZduQ7pl5sdzc3OX0C1du2TGG1LlYKUXNLhLkaf9ylvPNnxN-8rMNMvVPpfErGez-tFA4_aQCL8YAQoMeA1ee65rmNfWWx9RTBkhJcGLfofCDWuMrrKtLnqIhR_Blrr2VVCfbEAvAttjwGGs-jyQC2LlB-ZbIjdXZDM7_PxZnOzzEqnbZ1wpPyvbtWWplbpYcW95ud-9p_whmtGgPeMisz_9R0zAidT454LZuOeLxoGVEr8HN6TDhQ=s4096"
                  alt="Migrating wild goose over Biebrza River"
                  fill
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label-caps text-label-caps text-primary group-hover:opacity-70 transition-opacity">
                  Migrating wild goose. River Biebrza. Poland
                </span>
                <span className="font-caption text-caption text-on-surface-variant">
                  Naturalist Observation #14
                </span>
              </div>
            </Link>
          </div>

          <div className="md:col-start-9 md:col-span-4 self-end">
            <Link href="/detail" className="block group">
              <div className="image-container overflow-hidden bg-surface-container mb-6 relative w-full aspect-[3/4]">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5XwJc1zqFjGHLuPPPYoXT6OBhyqi3DjNkQEwuOxpdjRjs6AAu4mavFPlpJ_s_au7uhJDDXaDxOzEkPHLZKFNLdLxeXyH3TnXOmyJ_rBztxlf7JmCf_wh4AU9MxG7XV5f5DMiTM4HgYsoPZJ-PzBJtLiPIxE4HDB23keRuf-IFJvv9UGeS7kwmnX9YCVKkCAMlwRqEwVHpbt98CYMjHbNcHhI6r01pyTQzbC9kGUiwRU1EbVoz1TWueQ=s4096"
                  alt="Medieval castle ruins in autumn, Jura, Poland"
                  fill
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label-caps text-label-caps text-primary group-hover:opacity-70 transition-opacity">
                  Medieval castles. Autumn. Jura. Poland
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Offset Grid Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-y-stack-lg">
          <div className="md:col-start-2 md:col-span-10">
            <Link href="/detail" className="block group">
              <div className="image-container overflow-hidden bg-surface-container mb-6 relative w-full aspect-[21/9]">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDotciPGblpfwfrZSjfvekq8a1Qse82_eW8M7ho_ByNrtsGtP9wIJbGE7xq1FB4LfImQbWUvf7HU5n6YQeYuKaRJfWyzSglojptVqJUZHH8sQAbsH1AOODXo57opGnTYWz7eGewVJmSL5gyIm5LuDM46srFfkM68iJwsQH4Vph7nr7AiEMqhOhoTn8gXo9D3BSrMb5wN7WGaoy8PMA4PTdup5OWS3sGNBblGrCSDmCLzUeoN_Pf5Lso1g=s4096"
                  alt="Lone willow tree in flooded meadow during winter thaw"
                  fill
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 80vw"
                  className="object-cover"
                />
              </div>
              <div className="flex justify-between items-start">
                <span className="font-label-caps text-label-caps text-primary uppercase group-hover:opacity-70 transition-opacity">
                  The Silent Mirror. Winter Thaw. Poland
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">
                  PL_2022_09
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Final Single Large */}
        <section className="w-full">
          <Link href="/detail" className="block group">
            <div className="image-container overflow-hidden bg-surface-container mb-6 relative w-full aspect-[16/7]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn9uDUOjZu45d56qEyAf29_DPLqkw-oE1bo_pU_fHCny_5ugwsth3LBk1XX7kCgrqwyW8xyw_dGjV1IirYFhwlTfmYa1ZAjbzrD5pumPJuI2WGrfrrPsGXkgm2YbPBOvbqticM_Kf-Huve1pT0_4RVHKaCsAxwthGy_pxdp5dJzzUVsmoH5LCA0Rux73wTqkElomA_Q2ozjpcuYv94WIp07C5iOZZT0u4AApArIJ6aEHLtgRKQohgoww=s4096"
                alt="High peaks at dusk, Tatra Mountains, Poland"
                fill
                quality={100}
                sizes="(max-width: 768px) 100vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label-caps text-label-caps text-primary group-hover:opacity-70 transition-opacity">
                High Peaks at Dusk. Tatra Mountains. Poland
              </span>
              <span className="font-caption text-caption text-on-surface-variant">
                From the series 'Monoliths'
              </span>
            </div>
          </Link>
        </section>
      </main>
    </div>
  );
}
