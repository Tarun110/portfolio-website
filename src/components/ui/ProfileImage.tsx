import { useState } from "react";
import { cn } from "../../lib/cn";
import { profile } from "../../data/content";

type ProfileImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  rounded?: "full" | "2xl" | "3xl";
};

/**
 * Renders a portrait image with a tasteful monogram fallback so the layout
 * never breaks if the image file hasn't been added to /public yet.
 */
export function ProfileImage({
  src,
  alt,
  className,
  imgClassName,
  rounded = "2xl",
}: ProfileImageProps) {
  const [failed, setFailed] = useState(false);
  const radius =
    rounded === "full" ? "rounded-full" : rounded === "3xl" ? "rounded-3xl" : "rounded-2xl";

  if (failed) {
    return (
      <div
        className={cn(
          "grid place-items-center bg-gradient-to-br from-ink-800 to-ink-950 text-white",
          radius,
          className
        )}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-5xl font-semibold tracking-tight text-accent-soft/80">
          {profile.initials}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", radius, imgClassName)}
    />
  );
}
