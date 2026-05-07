import Image from "next/image";
import { cn, unsplash } from "@/lib/utils";

type ImageFrameProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
};

export function ImageFrame({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = "(min-width: 1024px) 45vw, 92vw"
}: ImageFrameProps) {
  return (
    <div className={cn("group relative overflow-hidden bg-charcoal", className)}>
      <Image
        src={unsplash(src)}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-1000 ease-cinematic group-hover:scale-[1.045]",
          imageClassName
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte/78 via-matte/12 to-transparent" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" />
    </div>
  );
}
