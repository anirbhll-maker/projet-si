"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useState } from "react";
import { Menu, X, LayoutDashboard, FileText, Briefcase, LogOut } from "lucide-react";
import { toast } from "sonner";

export function Header() {
  const { user, signOut, loading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await signOut();
    toast.success("Déconnexion réussie");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">T</span>
          </div>
          <span className="text-xl font-semibold tracking-tight">TalentDZ</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/#jobs" className={`text-sm font-medium transition-colors hover:text-foreground ${pathname === "/" ? "text-muted-foreground" : "text-muted-foreground"}`}>
            Offres
          </Link>
          {user && (
            <>
              <Link href="/dashboard" className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-foreground ${pathname === "/dashboard" ? "text-foreground" : "text-muted-foreground"}`}>
                <LayoutDashboard className="h-4 w-4" />Dashboard
              </Link>
              <Link href="/mes-candidatures" className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-foreground ${pathname === "/mes-candidatures" ? "text-foreground" : "text-muted-foreground"}`}>
                <FileText className="h-4 w-4" />Mes candidatures
              </Link>
            </>
          )}
        </nav>

        {/* Desktop auth */}
        <div className="hidden items-center gap-3 md:flex">
          {loading ? null : user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">{user.email}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-muted-foreground hover:text-destructive">
                <LogOut className="h-4 w-4" />Déconnexion
              </Button>
            </div>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild><Link href="/login">Connexion</Link></Button>
              <Button size="sm" asChild><Link href="/register">S'inscrire</Link></Button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link href="/#jobs" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>Offres</Link>
            {user && (
              <>
                <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
                  <LayoutDashboard className="h-4 w-4" />Dashboard
                </Link>
                <Link href="/mes-candidatures" className="flex items-center gap-2 text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
                  <FileText className="h-4 w-4" />Mes candidatures
                </Link>
              </>
            )}
            <div className="flex flex-col gap-2 pt-3 border-t border-border">
              {user ? (
                <Button variant="ghost" size="sm" onClick={handleLogout} className="justify-start gap-2 text-destructive">
                  <LogOut className="h-4 w-4" />Déconnexion
                </Button>
              ) : (
                <>
                  <Button variant="ghost" size="sm" asChild><Link href="/login" onClick={() => setMobileMenuOpen(false)}>Connexion</Link></Button>
                  <Button size="sm" asChild><Link href="/register" onClick={() => setMobileMenuOpen(false)}>S'inscrire</Link></Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
