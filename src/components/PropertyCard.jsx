import { Link } from "react-router-dom";
import { Bed, Bath, Sofa, MapPin } from "lucide-react";
import { formatPrice, propertyTypeLabel } from "@/lib/format";

export function PropertyCard({ p }) {
  return (
    <Link
      to={`/property/${p.id}`}
      className="group block overflow-hidden rounded-xl border border-border bg-background transition hover:border-border/80 hover:shadow-elevated"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {p.featured_image ? (
          <img
            src={p.featured_image}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-sm text-muted-foreground">No photo</div>
        )}
        <div className="absolute left-3 top-3 rounded-md bg-background/95 px-2 py-1 text-xs font-medium backdrop-blur">
          {propertyTypeLabel(p.property_type)}
        </div>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xl font-bold tracking-tight text-foreground">{formatPrice(p.price)}</span>
        </div>
        <h3 className="line-clamp-1 text-sm font-medium text-foreground">{p.title}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="line-clamp-1">{p.city}, {p.postcode}</span>
        </div>
        <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" />{p.bedrooms}</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{p.bathrooms}</span>
          <span className="flex items-center gap-1"><Sofa className="h-3.5 w-3.5" />{p.receptions}</span>
        </div>
      </div>
    </Link>
  );
}
