import Image from "next/image";
import { siteImages } from "@/lib/site-images";

type ImagePlaceholderProps = {
  label?: string;
  aspect?: "square" | "video" | "portrait" | "wide" | "hero";
  className?: string;
  src?: string;
  priority?: boolean;
};

const aspectClasses = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/9]",
  hero: "aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]",
};

export function ImagePlaceholder({
  label = "Image",
  aspect = "video",
  className = "",
  src,
  priority = false,
}: ImagePlaceholderProps) {
  const imageSrc =
    src ?? (aspect === "hero" ? siteImages.hero : siteImages.treatment);

  return (
    <div
      className={`group relative overflow-hidden bg-cream-200 ${aspectClasses[aspect]} ${className}`}
    >
      <Image
        src={imageSrc}
        alt={label}
        fill
        priority={priority}
        sizes={
          aspect === "hero"
            ? "100vw"
            : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/5" />
    </div>
  );
}

export { siteImages as defaultImages };
