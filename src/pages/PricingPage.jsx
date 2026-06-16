import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <div className="inline-flex rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">Simple. Flat. No commission.</div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">One price. £80/month.</h1>
          <p className="mt-3 text-muted-foreground">No setup fees. No commission. No tie-ins. Cancel anytime.</p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
          <div className="grid sm:grid-cols-2">
            <div className="bg-primary p-10 text-primary-foreground">
              <div className="text-xs font-semibold uppercase tracking-wider text-accent">Vendor plan</div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-6xl font-bold">£80</span>
                <span className="text-primary-foreground/70">/ month</span>
              </div>
              <p className="mt-3 max-w-sm text-sm text-primary-foreground/70">
                Everything you need to sell your own property — without paying thousands in commission.
              </p>
              <Link to="/list-property" className="mt-8 inline-block">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Get started</Button>
              </Link>
            </div>
            <ul className="grid gap-3 p-10 text-sm">
              {[
                "Unlimited high-resolution photos",
                "Featured in UK property search",
                "Direct enquiries from buyers",
                "Edit, pause or unpublish anytime",
                "No commission on the sale price",
                "No exit fees, ever",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-success" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center text-sm text-muted-foreground">
          On a £400,000 sale, a 1.5% commission is <strong className="text-foreground">£6,000</strong>. With The Vendors Agent you pay £80/month and keep the rest.
        </div>
      </section>
    </div>
  );
}
