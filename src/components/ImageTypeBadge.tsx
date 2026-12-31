import type { ImageType } from "@/types/database";

interface ImageTypeBadgeProps {
  type: ImageType;
}

export function ImageTypeBadge({ type }: ImageTypeBadgeProps) {
  const label = type === "3d_design" ? "3D design" : "Completed work";

  return (
    <span className="inline-flex items-center border border-white/25 bg-walnut/90 px-2.5 py-1 text-xs font-medium tracking-wide text-white">
      {label}
    </span>
  );
}
