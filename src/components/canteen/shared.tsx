import { MapPin, Star } from "lucide-react";

import { MAPS_URL } from "@/components/canteen/data";
import { cn } from "@/lib/utils";

export function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg aria-label="Google" viewBox="0 0 48 48" className={className} role="img">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.2 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.2 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.1 5.6l6.2 5.2C41.4 35.2 44 30 44 24c0-1.3-.1-2.7-.4-3.9z" />
    </svg>
  );
}

export function RatingStars({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1 text-amber", className)} aria-label="4.2 out of 5 stars">
      {[1, 2, 3, 4].map((star) => (
        <Star key={star} className="rating-star fill-current" aria-hidden="true" />
      ))}
      <span className="relative inline-flex" aria-hidden="true">
        <Star className="rating-star" />
        <span className="absolute inset-0 overflow-hidden" style={{ width: "20%" }}>
          <Star className="rating-star fill-current" />
        </span>
      </span>
    </div>
  );
}

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Canteen+Coimbatore,+67+Venkatasamy+Road+West,+Near+Green+Trends,+R.S.+Puram,+Coimbatore,+Tamil+Nadu+641002&t=&z=16&ie=UTF8&iwloc=&output=embed";

export function MapPreview({ preview = false }: { preview?: boolean }) {
  if (!preview) {
    return (
      <div className="map-preview map-preview-embed">
        <iframe
          src={MAPS_EMBED_URL}
          title="Google Maps location for Canteen Coimbatore, R.S. Puram"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <a
      href={MAPS_URL}
      target="_blank"
      rel="noreferrer"
      className={cn("map-preview", preview && "map-preview-mini")}
      aria-label="Open Canteen Coimbatore in Google Maps (opens in a new tab)"
    >
      <span className="map-road map-road-one" aria-hidden="true" />
      <span className="map-road map-road-two" aria-hidden="true" />
      <span className="map-road map-road-three" aria-hidden="true" />
      <span className="map-road map-road-four" aria-hidden="true" />
      <span className="map-block map-block-one" aria-hidden="true" />
      <span className="map-block map-block-two" aria-hidden="true" />
      <span className="map-pin-wrap">
        <MapPin className="map-pin" aria-hidden="true" />
        <span className="map-label">CANTEEN · Coimbatore</span>
      </span>
    </a>
  );
}
