import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { ChevronRight } from "lucide-react";

const HACKNEY_HERO = "/hackney-hero.mp4";

function AppleLink({ to, children }) {
  return (
    <Link to={to} className="inline-flex items-center gap-0.5 text-[17px] font-normal text-accent hover:underline">
      {children} <ChevronRight className="h-4 w-4" />
    </Link>
  );
}

export default function HomePage() {
  const { data: featured } = useQuery({
    queryKey: ["featured-properties"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("id,title,price,property_type,bedrooms,bathrooms,receptions,city,postcode,featured_image")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(3);
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* CINEMATIC VIDEO HERO */}
      <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-primary">
        <video
          src={HACKNEY_HERO}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Glossy gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/10 to-primary/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.12_0.04_260/0.5)_100%)]" />

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-20 sm:pb-28">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
            Issue 01 · The Vendors Agent
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl">
            Sell your home.<br />
            <span className="italic font-light text-white/80">Keep the commission.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
            A flat £80 a month. No contract. Cancel anytime. From Hackney terraces to Highland cottages — list it yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/list-property" className="inline-flex items-center gap-1 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-primary shadow-elevated hover:bg-white/90 transition">
              List your property <ChevronRight className="h-4 w-4" />
            </Link>
            <Link to="/search" className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/10 backdrop-blur-xl px-6 py-3 text-[15px] font-medium text-white hover:bg-white/20 transition">
              Browse homes <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MAGAZINE INTRO */}
      <section className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">The Premise</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-3xl font-light leading-tight tracking-tight text-foreground sm:text-4xl">
              Estate agents take <span className="text-accent">£10,000+</span> on the average UK sale. We think your home deserves better — a beautifully crafted listing, a flat monthly fee, and every pound of your sale in your pocket.
            </p>
          </div>
        </div>
      </section>

      {/* DARK GLOSSY PRICING TILE */}
      <section className="mx-auto max-w-6xl px-3">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-24 text-center text-primary-foreground shadow-elevated sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.62_0.18_45/0.25),transparent_60%)]" />
          <div className="relative">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">Membership</p>
            <h2 className="mt-4 text-6xl font-semibold tracking-tight sm:text-8xl">£80<span className="text-3xl font-light text-primary-foreground/60 sm:text-4xl"> / month</span></h2>
            <p className="mt-5 text-xl text-primary-foreground/70 sm:text-2xl">Everything included. Nothing extra.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
              <Link to="/pricing" className="inline-flex items-center gap-0.5 text-[17px] text-accent hover:underline">
                See what's included <ChevronRight className="h-4 w-4" />
              </Link>
              <Link to="/list-property" className="inline-flex items-center gap-0.5 text-[17px] text-accent hover:underline">
                Get started <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GLOSSY TWO-UP TILES */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-3 py-3">
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted to-secondary px-5 py-8 text-center shadow-card sm:px-8 sm:py-12">
          <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
          <p className="relative text-[9px] font-medium uppercase tracking-[0.25em] text-accent sm:text-[10px]">Zero Commission</p>
          <h3 className="relative mt-2 text-xl font-semibold tracking-tight sm:text-3xl">No commission.</h3>
          <p className="relative mx-auto mt-2 max-w-xs text-xs text-muted-foreground sm:text-sm">Keep every pound of your sale.</p>
          <div className="relative mt-3 text-xs sm:text-sm"><AppleLink to="/pricing">Learn more</AppleLink></div>
        </div>
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted to-secondary px-5 py-8 text-center shadow-card sm:px-8 sm:py-12">
          <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          <p className="relative text-[9px] font-medium uppercase tracking-[0.25em] text-accent sm:text-[10px]">Flexible</p>
          <h3 className="relative mt-2 text-xl font-semibold tracking-tight sm:text-3xl">Cancel anytime.</h3>
          <p className="relative mx-auto mt-2 max-w-xs text-xs text-muted-foreground sm:text-sm">No contract. No exit fees.</p>
          <div className="relative mt-3 text-xs sm:text-sm"><AppleLink to="/list-property">Start listing</AppleLink></div>
        </div>
      </section>

      {/* LATEST PROPERTIES — magazine spread */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">The Edit</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">Latest homes.</h2>
          </div>
          <p className="max-w-sm text-lg text-muted-foreground">A curated look at fresh listings from vendors across the UK.</p>
        </div>
        {featured && featured.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => <PropertyCard key={p.id} p={p} />)}
            </div>
            <div className="mt-12 text-center"><AppleLink to="/search">Browse all homes</AppleLink></div>
          </>
        ) : (
          <div className="rounded-3xl bg-muted px-6 py-20 text-center">
            <h3 className="text-2xl font-semibold tracking-tight">No listings yet.</h3>
            <p className="mt-2 text-muted-foreground">Be the first to list your property.</p>
            <div className="mt-6"><AppleLink to="/list-property">List your property</AppleLink></div>
          </div>
        )}
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-10 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          © {new Date().getFullYear()} The Vendors Agent
        </div>
      </footer>
    </div>
  );
}
