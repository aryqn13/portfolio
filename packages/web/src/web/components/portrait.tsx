import type { Photo } from "../config/content";
import { cn } from "../lib/utils";

/**
 * The poster's photo treatment: a navy duotone. `#poster-duotone`, an SVG
 * filter (mounted once by <DuotoneDefs />), maps luminance onto a navy to
 * paper-white ramp. No line screen on top: it read as a grid over the face.
 *
 * Hover drops it and shows the photograph as shot.
 */
export function DuotoneDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <filter id="poster-duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.07 0.30 0.62 0.93" />
          <feFuncG type="table" tableValues="0.10 0.35 0.67 0.945" />
          <feFuncB type="table" tableValues="0.22 0.52 0.80 0.975" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

/**
 * A photo in a fixed frame, zoomed towards its focus point, with the poster
 * treatment. `extraZoom` multiplies the photo's own zoom, for small avatars
 * that want to sit tighter on the face.
 */
export function Portrait({
  photo,
  alt,
  className,
  extraZoom = 1,
}: {
  photo: Photo;
  alt?: string;
  className?: string;
  extraZoom?: number;
}) {
  const zoom = (photo.zoom ?? 1) * extraZoom;

  return (
    <span className={cn("duotone relative block overflow-hidden", className)}>
      <img
        src={photo.src}
        alt={alt ?? photo.alt ?? ""}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          transform: zoom === 1 ? undefined : `scale(${zoom})`,
          transformOrigin: photo.focus ?? "50% 50%",
        }}
      />
    </span>
  );
}
