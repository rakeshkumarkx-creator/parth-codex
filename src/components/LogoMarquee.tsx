"use client";

import { assetPath } from "@/data/siteData";
import { trustedBrands, type TrustedBrand } from "@/data/brands";

function MarqueeRow({
  items,
  direction,
}: {
  items: TrustedBrand[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];

  return (
    <div className="marquee-container relative overflow-hidden py-3">
      {/* Subtle edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />

      <div
        className={
          direction === "left" ? "marquee-track-left" : "marquee-track-right"
        }
      >
        {doubled.map((brand, idx) => (
          <div
            key={`${brand.id}-${idx}`}
            className="mx-6 flex shrink-0 items-center justify-center sm:mx-10"
          >
            <img
              src={assetPath(brand.logo)}
              alt={`${brand.name} logo`}
              loading="eager"
              className="h-10 w-auto max-w-[150px] object-contain opacity-85 transition duration-300 hover:scale-105 hover:opacity-100 sm:h-12 sm:max-w-[180px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  const rowOne = trustedBrands.slice(0, 8);
  const rowTwo = trustedBrands.slice(8);

  return (
    <div className="mt-8 space-y-3" aria-label="Trusted brand logos">
      <MarqueeRow items={rowOne} direction="left" />
      <MarqueeRow items={rowTwo} direction="right" />
    </div>
  );
}
