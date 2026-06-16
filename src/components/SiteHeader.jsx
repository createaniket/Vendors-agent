import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function SiteHeader() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6 text-[13px]">
        <Link to="/" className="text-[17px] font-semibold tracking-tight text-foreground">
          The Vendors Agent
        </Link>

        <nav className="hidden items-center gap-8 text-muted-foreground md:flex">
          <Link to="/search" className="hover:text-foreground transition-colors">Browse</Link>
          <Link to="/list-property" className="hover:text-foreground transition-colors">List</Link>
          <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
              <button onClick={signOut} className="hover:text-foreground transition-colors">Sign out</button>
            </>
          ) : (
            <Link to="/auth" className="hover:text-foreground transition-colors">Sign in</Link>
          )}
        </nav>

        <div className="md:hidden">
          <Link to={user ? "/dashboard" : "/auth"} className="text-muted-foreground hover:text-foreground">
            {user ? "Dashboard" : "Sign in"}
          </Link>
        </div>
      </div>
    </header>
  );
}
