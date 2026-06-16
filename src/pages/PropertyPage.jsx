import { Link, useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPrice, propertyTypeLabel } from "@/lib/format";
import { Bed, Bath, Sofa, MapPin, ArrowLeft } from "lucide-react";

export default function PropertyPage() {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      const { data: property, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .eq("status", "active")
        .maybeSingle();
      if (error) throw error;
      if (!property) throw new Error("not_found");
      const { data: images } = await supabase
        .from("property_images")
        .select("url,position")
        .eq("property_id", id)
        .order("position", { ascending: true });
      return { property, images: images ?? [] };
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-6xl animate-pulse px-4 py-8 sm:px-6">
          <div className="aspect-[16/9] rounded-2xl bg-muted" />
        </div>
      </div>
    );
  }

  if (isError) {
    if (error?.message === "not_found") {
      return (
        <div className="min-h-screen bg-background">
          <SiteHeader />
          <div className="mx-auto max-w-2xl px-4 py-24 text-center">
            <h1 className="text-3xl font-bold">Property not found</h1>
            <p className="mt-2 text-sm text-muted-foreground">It may have been removed or is no longer active.</p>
            <Link to="/search" className="mt-4 inline-block text-sm font-medium underline">Back to search</Link>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="mt-2 text-sm text-muted-foreground">{error?.message}</p>
        </div>
      </div>
    );
  }

  if (!data) return null;
  const { property, images } = data;
  const gallery = [property.featured_image, ...images.map((i) => i.url)].filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Link to="/search" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to results
        </Link>

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <div className="sm:col-span-3 aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
            {gallery[0] && <img src={gallery[0]} alt={property.title} className="h-full w-full object-cover" />}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            {gallery.slice(1, 4).map((src, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr,340px]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {propertyTypeLabel(property.property_type)}
            </div>
            <h1 className="mt-1 text-4xl font-bold tracking-tight">{formatPrice(property.price)}</h1>
            <p className="mt-1 text-lg text-muted-foreground">{property.title}</p>
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {property.address_line1}, {property.city}, {property.postcode}
            </div>

            <div className="mt-6 flex gap-6 border-y border-border py-4 text-sm">
              <span className="flex items-center gap-2"><Bed className="h-4 w-4" /> {property.bedrooms} bed</span>
              <span className="flex items-center gap-2"><Bath className="h-4 w-4" /> {property.bathrooms} bath</span>
              <span className="flex items-center gap-2"><Sofa className="h-4 w-4" /> {property.receptions} reception</span>
              {property.tenure && <span className="text-muted-foreground">· {property.tenure}</span>}
            </div>

            <div className="prose prose-sm mt-6 max-w-none whitespace-pre-wrap text-foreground">
              {property.description}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-24">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Listed by vendor</div>
            <p className="mt-1 text-sm">Contact the seller directly — no agent in the middle.</p>
            <a href="#" className="mt-4 block w-full rounded-md bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Request details
            </a>
            <p className="mt-3 text-xs text-muted-foreground">By contacting the seller you agree to our terms of use.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
