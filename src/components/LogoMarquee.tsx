import Image from "next/image";
import { assetPath } from "@/data/siteData";
import { trustedBrands } from "@/data/brands";

function BrandSet({ decorative = false }: { decorative?: boolean }) {
  return (
    <div className="brand-ribbon-set" aria-hidden={decorative || undefined}>
      {trustedBrands.map((brand) => (
        <span key={brand.id} className="brand-ribbon-item">
          <Image
            src={assetPath(brand.logo)}
            alt={decorative ? "" : `${brand.name} logo`}
            width={180}
            height={64}
            loading="lazy"
            decoding="async"
            className="brand-ribbon-logo"
          />
        </span>
      ))}
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <div className="brand-ribbon" role="region" aria-label="Client and brand logos">
      <div className="brand-ribbon-track">
        <BrandSet />
        <BrandSet decorative />
      </div>
    </div>
  );
}
