import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { SearchFilters } from "@/components/SearchFilters";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

function searchParamsToFilters(searchParams) {
  return {
    q: searchParams.get("q") || undefined,
    type: searchParams.get("type") || undefined,
    minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
    maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
    minBeds: searchParams.get("minBeds") ? Number(searchParams.get("minBeds")) : undefined,
  };
}

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParamsToFilters(searchParams);
  const [draft, setDraft] = useState(search);

  const { data, isLoading } = useQuery({
    queryKey: ["search", Object.fromEntries(searchParams)],
    queryFn: async () => {
      let q = supabase
        .from("properties")
        .select("id,title,price,property_type,bedrooms,bathrooms,receptions,city,postcode,featured_image")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(60);
      if (search.q) q = q.or(`city.ilike.%${search.q}%,postcode.ilike.%${search.q}%,address_line1.ilike.%${search.q}%`);
      if (search.type) q = q.eq("property_type", search.type);
      if (search.minPrice != null) q = q.gte("price", search.minPrice);
      if (search.maxPrice != null) q = q.lte("price", search.maxPrice);
      if (search.minBeds != null) q = q.gte("bedrooms", search.minBeds);
      const { data, error } = await q;
      if (error) throw error;
      return data ?? [];
    },
  });

  function apply(f) {
    setDraft(f);
    const params = {};
    if (f.q) params.q = f.q;
    if (f.type) params.type = f.type;
    if (f.minPrice != null) params.minPrice = String(f.minPrice);
    if (f.maxPrice != null) params.maxPrice = String(f.maxPrice);
    if (f.minBeds != null) params.minBeds = String(f.minBeds);
    setSearchParams(params);
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Properties for sale</h1>
            <p className="text-sm text-muted-foreground">{isLoading ? "Loading…" : `${data?.length ?? 0} results`}</p>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="md:hidden gap-2"><SlidersHorizontal className="h-4 w-4" /> Filters</Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] sm:max-w-sm">
              <SheetHeader><SheetTitle>Filters</SheetTitle></SheetHeader>
              <div className="mt-4"><SearchFilters filters={draft} onChange={apply} /></div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-[280px,1fr]">
          <aside className="hidden md:block"><SearchFilters filters={draft} onChange={apply} /></aside>
          <main>
            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-muted" />
                ))}
              </div>
            ) : data && data.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.map((p) => <PropertyCard key={p.id} p={p} />)}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-16 text-center">
                <h3 className="text-xl font-semibold">No matches</h3>
                <p className="mt-1 text-sm text-muted-foreground">Try widening your filters or a different location.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
