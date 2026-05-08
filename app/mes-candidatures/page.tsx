"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { getCandidaturesByUser } from "@/lib/api";
import { Candidature } from "@/lib/supabase";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, FileText, CheckCircle, Clock, XCircle, Eye, ExternalLink, Loader2 } from "lucide-react";
import Link from "next/link";

const statusCfg: Record<string, { label: string; class: string; icon: React.ReactNode }> = {
  en_attente: { label: "En attente", class: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: <Clock className="h-3.5 w-3.5" /> },
  accepte:    { label: "Accepté",    class: "bg-emerald-100 text-emerald-800 border-emerald-200", icon: <CheckCircle className="h-3.5 w-3.5" /> },
  refuse:     { label: "Refusé",     class: "bg-red-100 text-red-800 border-red-200", icon: <XCircle className="h-3.5 w-3.5" /> },
  vue:        { label: "Vue",         class: "bg-purple-100 text-purple-800 border-purple-200", icon: <Eye className="h-3.5 w-3.5" /> },
};

const FILTERS = ["Toutes", "en_attente", "accepte", "refuse", "vue"];
const FILTER_LABELS: Record<string, string> = { Toutes: "Toutes", en_attente: "En attente", accepte: "Acceptées", refuse: "Refusées", vue: "Vues" };

export default function MesCandidaturesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [activeFilter, setActiveFilter] = useState("Toutes");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    getCandidaturesByUser(user.id).then(({ data }) => {
      setCandidatures(data || []);
      setLoading(false);
    });
  }, [user]);

  if (authLoading || !user) return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );

  const filtered = activeFilter === "Toutes" ? candidatures : candidatures.filter(c => c.status === activeFilter);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Mes candidatures</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {loading ? "Chargement…" : `${candidatures.length} candidature${candidatures.length !== 1 ? "s" : ""} au total`}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {FILTERS.map(f => (
              <Badge
                key={f}
                variant={activeFilter === f ? "default" : "secondary"}
                className="cursor-pointer px-4 py-2 text-sm transition-colors"
                onClick={() => setActiveFilter(f)}
              >
                {FILTER_LABELS[f]}
                {f !== "Toutes" && (
                  <span className="ml-1.5 opacity-60">({candidatures.filter(c => c.status === f).length})</span>
                )}
              </Badge>
            ))}
          </div>

          {/* List */}
          {loading ? (
            <div className="space-y-3">{[1,2,3,4].map(i => <div key={i} className="h-20 bg-secondary animate-pulse rounded-xl" />)}</div>
          ) : filtered.length === 0 ? (
            <Card>
              <CardContent className="py-20 text-center">
                <FileText className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                <p className="font-medium text-muted-foreground">Aucune candidature {activeFilter !== "Toutes" ? `"${FILTER_LABELS[activeFilter]}"` : ""}</p>
                <Link href="/#jobs" className="text-sm text-primary hover:underline mt-2 block">Parcourir les offres →</Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filtered.map(c => {
                const s = statusCfg[c.status] || statusCfg.en_attente;
                const offre = (c as any).offres;
                return (
                  <Card key={c.id} className="transition-all hover:shadow-md">
                    <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="h-11 w-11 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <div>
                            <p className="font-semibold truncate">{offre?.titre || "Offre non disponible"}</p>
                            <p className="text-sm text-muted-foreground">{offre?.entreprise || "—"} · {offre?.localisation || "—"}</p>
                          </div>
                          <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${s.class}`}>
                            {s.icon}{s.label}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 mt-2">
                          <span className="text-xs text-muted-foreground">
                            Postulé le {new Date(c.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                          </span>
                          {c.cv_url && (
                            <a href={c.cv_url} target="_blank" rel="noopener noreferrer"
                              className="flex items-center gap-1 text-xs text-primary hover:underline">
                              <FileText className="h-3.5 w-3.5" />Mon CV
                            </a>
                          )}
                          {offre?.id && (
                            <Link href={`/offres/${offre.id}`} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                              <ExternalLink className="h-3.5 w-3.5" />Voir l'offre
                            </Link>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
