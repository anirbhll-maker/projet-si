"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Building2, ArrowRight } from "lucide-react";
import { Offre } from "@/lib/supabase";
import Link from "next/link";

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Aujourd'hui";
  if (days === 1) return "Hier";
  if (days < 7) return `Il y a ${days} jours`;
  return `Il y a ${Math.floor(days / 7)} semaine(s)`;
}

const typeVariant: Record<string, string> = {
  CDI: "bg-emerald-100 text-emerald-700 border-emerald-200",
  CDD: "bg-blue-100 text-blue-700 border-blue-200",
  Stage: "bg-purple-100 text-purple-700 border-purple-200",
  Freelance: "bg-orange-100 text-orange-700 border-orange-200",
};

export function JobCard({ offre }: { offre: Offre }) {
  const typeClass = typeVariant[offre.type_contrat || ""] || "bg-secondary text-secondary-foreground";

  return (
    <Card className="group transition-all hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
              {(offre.entreprise || offre.titre || "?").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-semibold">{offre.titre}</h3>
              <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                <Building2 className="h-3.5 w-3.5" />
                {offre.entreprise || "Entreprise confidentielle"}
              </p>
            </div>
          </div>
          {offre.type_contrat && (
            <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${typeClass}`}>
              {offre.type_contrat}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{offre.description}</p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
          {offre.localisation && (
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{offre.localisation}</span>
          )}
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{timeAgo(offre.created_at)}</span>
          {offre.salaire && <span className="font-medium text-foreground">{offre.salaire}</span>}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs text-muted-foreground">{timeAgo(offre.created_at)}</span>
          <Button size="sm" asChild>
            <Link href={`/offres/${offre.id}`} className="flex items-center gap-1.5">
              Voir l'offre <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
