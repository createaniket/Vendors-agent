import { PROPERTY_TYPES } from "@/lib/format";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SearchFilters({ filters, onChange }) {
  function set(k, v) {
    onChange({ ...filters, [k]: v });
  }

  return (
    <div className="space-y-5 rounded-xl border border-border bg-card p-5 shadow-card">
      <div>
        <Label htmlFor="f-q" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Location</Label>
        <Input
          id="f-q"
          value={filters.q ?? ""}
          onChange={(e) => set("q", e.target.value || undefined)}
          placeholder="Postcode or town"
        />
      </div>

      <div>
        <Label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Property type</Label>
        <Select
          value={filters.type ?? "any"}
          onValueChange={(v) => set("type", v === "any" ? undefined : v)}
        >
          <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any type</SelectItem>
            {PROPERTY_TYPES.map((t) => (
              <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Min £</Label>
          <Input
            inputMode="numeric"
            value={filters.minPrice ?? ""}
            onChange={(e) => set("minPrice", e.target.value ? Number(e.target.value) : undefined)}
            placeholder="No min"
          />
        </div>
        <div>
          <Label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Max £</Label>
          <Input
            inputMode="numeric"
            value={filters.maxPrice ?? ""}
            onChange={(e) => set("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
            placeholder="No max"
          />
        </div>
      </div>

      <div>
        <Label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Min bedrooms</Label>
        <Select
          value={filters.minBeds != null ? String(filters.minBeds) : "any"}
          onValueChange={(v) => set("minBeds", v === "any" ? undefined : Number(v))}
        >
          <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            {[1, 2, 3, 4, 5].map((n) => (
              <SelectItem key={n} value={String(n)}>{n}+ beds</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
