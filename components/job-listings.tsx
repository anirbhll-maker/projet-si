"use client";

import { JobCard } from "@/components/job-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { getOffres } from "@/lib/api";
import { Offre } from "@/lib/supabase";
import { Briefcase, Loader2 } from "lucide-react";

const categories = ["Tous", "CDI", "CDD", "Stage", "Freelance"];

export function JobListings() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [filtered, setFiltered] = useState<Offre[]>([]);
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getOffres().then(({ data }) => {
      setOffres(data || []);
      setFiltered(data || []);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (activeCategory === "Tous") {
      setFiltered(offres);
    } else {
      setFiltered(offres.filter((o) => o.type_contrat === activeCategory));
    }
    setShowAll(false);
  }, [activeCategory, offres]);

  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="jobs" className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Offres d'emploi</h2>
            <p className="mt-2 text-muted-foreground">
              {loading ? "Chargement…" : `${filtered.length} offre${filtered.length !== 1 ? "s" : ""} disponible${filtered.length !== 1 ? "s" : ""}`}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={activeCategory === cat ? "default" : "secondary"}
              className="cursor-pointer px-4 py-2 text-sm transition-colors"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Cards */}
        {loading ? (
          <div className="mt-8 flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center py-20 text-center">
            <Briefcase className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="font-medium text-muted-foreground">Aucune offre trouvée</p>
            <button onClick={() => setActiveCategory("Tous")} className="mt-2 text-sm text-primary hover:underline">
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {displayed.map((offre) => (
                <JobCard key={offre.id} offre={offre} />
              ))}
            </div>
            {filtered.length > 6 && !showAll && (
              <div className="mt-12 text-center">
                <Button variant="outline" size="lg" onClick={() => setShowAll(true)}>
                  Voir toutes les offres ({filtered.length})
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
