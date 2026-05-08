"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { getCandidaturesByUser, getOffres } from "@/lib/api";
import { Candidature } from "@/lib/supabase";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, FileText, CheckCircle, Clock, XCircle, ArrowRight, Loader2, TrendingUp } from "lucide-react";
import Link from "next/link";

const statusCfg: Record<string, { label: string; class: string }> = {
  en_attente: { label: "En attente", class: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  accepte:    { label: "Accepté",    class: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  refuse:     { label: "Refusé",     class: "bg-red-100 text-red-800 border-red-200" },
  vue:        { label: "Vue",         class: "bg-purple-100 text-purple-800 border-purple-200" },
};

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [offresCount, setOffresCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    Promise.all([getCandidaturesByUser(user.id), getOffres()]).then(([{ data: c }, { data: o }]) => {
      setCandidatures(c || []);
      setOffresCount(o?.length || 0);
      setLoading(false);
    });
  }, [user]);

  if (authLoading || !user) return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );

  const stats = {
    total:    candidatures.length,
    attente:  candidatures.filter(c => c.status === "en_attente").length,
    acceptes: candidatures.filter(c => c.status === "accepte").length,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">
              Bonjour, {user.user_metadata?.prenom || user.email?.split("@")[0]} 👋
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">Bienvenue sur votre espace TalentDZ.</p>
          </div>

          {/* Stats */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[1,2,3,4].map(i => <div key={i} className="h-24 bg-secondary animate-pulse rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: <FileText className="h-5 w-5" />, label: "Total candidatures", value: stats.total, color: "bg-primary/10 text-primary" },
                { icon: <Clock className="h-5 w-5" />, label: "En attente", value: stats.attente, color: "bg-yellow-100 text-yellow-700" },
                { icon: <CheckCircle className="h-5 w-5" />, label: "Acceptées", value: stats.acceptes, color: "bg-emerald-100 text-emerald-700" },
                { icon: <Briefcase className="h-5 w-5" />, label: "Offres dispo", value: offresCount, color: "bg-purple-100 text-purple-700" },
              ].map((s, i) => (
                <Card key={i} className="transition-all hover:shadow-md">
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${s.color}`}>{s.icon}</div>
                    <div>
                      <p className="text-2xl font-bold">{s.value}</p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-6">
            {/* Recent candidatures */}
            <div className="md:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-base">Candidatures récentes</CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/mes-candidatures" className="flex items-center gap-1 text-xs">Voir tout <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-secondary animate-pulse rounded-lg" />)}</div>
                  ) : candidatures.length === 0 ? (
                    <div className="py-12 text-center">
                      <FileText className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">Aucune candidature encore.</p>
                      <Link href="/#jobs" className="text-sm text-primary hover:underline mt-2 block">Voir les offres →</Link>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {candidatures.slice(0,5).map(c => {
                        const s = statusCfg[c.status] || statusCfg.en_attente;
                        return (
                          <div key={c.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                            <div className="h-9 w-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Briefcase className="h-4 w-4 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold truncate">{(c as any).offres?.titre || "Offre supprimée"}</p>
                              <p className="text-xs text-muted-foreground">{(c as any).offres?.entreprise || "—"} · {new Date(c.created_at).toLocaleDateString("fr-FR")}</p>
                            </div>
                            <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border ${s.class}`}>{s.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Quick actions */}
            <div className="space-y-4">
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <TrendingUp className="h-8 w-8 mb-3 opacity-80" />
                  <h3 className="font-bold text-lg mb-1">{offresCount} offres</h3>
                  <p className="text-primary-foreground/70 text-xs mb-4">Nouvelles opportunités disponibles.</p>
                  <Button variant="secondary" size="sm" asChild>
                    <Link href="/#jobs" className="flex items-center gap-1">Explorer <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-sm mb-3">Actions rapides</h3>
                  <div className="space-y-1">
                    <Button variant="ghost" size="sm" className="w-full justify-start gap-2" asChild>
                      <Link href="/#jobs"><Briefcase className="h-4 w-4" />Voir les offres</Link>
                    </Button>
                    <Button variant="ghost" size="sm" className="w-full justify-start gap-2" asChild>
                      <Link href="/mes-candidatures"><FileText className="h-4 w-4" />Mes candidatures</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
