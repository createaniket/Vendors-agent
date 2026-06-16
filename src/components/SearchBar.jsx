import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SearchBar({ size = "lg" }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  function submit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    navigate(`/search${params.toString() ? "?" + params.toString() : ""}`);
  }

  return (
    <form
      onSubmit={submit}
      className={`flex w-full items-center gap-2 rounded-xl border border-border bg-background ${size === "lg" ? "p-1.5" : "p-1"} shadow-elevated`}
    >
      <div className="flex flex-1 items-center gap-2 px-3">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Postcode, town or area (e.g. SW1A, Manchester)"
          className="w-full bg-transparent py-2.5 text-base outline-none placeholder:text-muted-foreground"
        />
      </div>
      <Button type="submit" className={`${size === "lg" ? "h-11 px-6" : "h-9 px-4"} bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg`}>
        Search
      </Button>
    </form>
  );
}
