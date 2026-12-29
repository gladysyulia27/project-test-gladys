"use client";

import { useEffect, useRef } from "react";

interface BannerProps {
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
}

const DEFAULT_BANNER_IMAGE =
  process.env.NEXT_PUBLIC_BANNER_IMAGE_URL || "/images/ideas-banner.svg";

export function Banner({
  title,
  subtitle,
  imageUrl = DEFAULT_BANNER_IMAGE,
  imageAlt = "Suitmedia Ideas editorial banner",
}: BannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;

    const updateParallax = () => {
      const scrollY = window.scrollY;
      const maxOffset = sectionRef.current?.offsetHeight ?? 480;
      const clamped = Math.min(Math.max(scrollY, 0), maxOffset);

      if (imageRef.current) {
        imageRef.current.style.transform = `translate3d(0, ${clamped * 0.32}px, 0) scale(1.08)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translate3d(0, ${clamped * 0.16}px, 0)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="banner-heading"
      className="banner-slant relative mt-16 h-[290px] w-full overflow-hidden bg-[#26292e] sm:h-[360px] md:mt-[72px] md:h-[440px]"
    >
      {/* Pure CSS clip-path on the parent creates the diagonal bottom edge without editing the CMS image. */}
      <img
        ref={imageRef}
        src={imageUrl}
        alt={imageAlt}
        width={1600}
        height={720}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-105 object-cover will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65"
      />
      <div
        ref={textRef}
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-10 text-center text-white will-change-transform sm:px-6 md:pb-14"
      >
        <h1
          id="banner-heading"
          className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight"
        >
          {title}
        </h1>
        <p className="mt-2 max-w-xl text-[clamp(0.95rem,1.8vw,1.15rem)] font-normal text-white/95">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
