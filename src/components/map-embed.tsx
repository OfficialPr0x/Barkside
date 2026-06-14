import { site } from "@/lib/site";

type MapEmbedProps = {
  className?: string;
  title?: string;
};

export function MapEmbed({
  className = "h-full min-h-96 w-full border-0",
  title = "Map to Barkside Pets in Fernie, BC",
}: MapEmbedProps) {
  return (
    <iframe
      title={title}
      src={site.mapsEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={className}
    />
  );
}
