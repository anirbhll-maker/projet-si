"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getOffreById, checkDejaPostule } from "@/lib/api";
import { useAuth } from "@/context/auth-context";
import { Offre } from "@/lib/supabase";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CandidatureModal } from "@/components/candidature-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, ArrowLeft, CheckCircle, Lock, Building2, Briefcase } from "lucide-react";
import Link from "next/link";

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Aujourd'hui";
  if (days === 1) return "Hier";
  if (days < 7) return `Il y a ${days} jours`;
  return `Il y a ${Math.floor(days / 7)} semaine(s)`;
}

export default function OffrePage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [offre, setOffre] = useState<Offre | null>(null);
  const [loading, setLoading] = useState(true);
  const [dejaPostule, setDejaPostule] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!id) return;
    getOffreById(id).then(({ data }) => { setOffre(data); setLoading(false); });
  }, [id]);

  useEffect(() => {
    if (!user || !id) return;
    checkDejaPostule(user.id, id).then(({ data }) => setDejaPostule(!!data));
  }, [user, id]);

  if (loading) return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="space-y-4 w-full max-w-3xl px-6">
          {[1,2,3].map(i => <div key={i} className="h-24 bg-secondary animate-pulse rounded-xl" />)}
        </div>
      </main>
    </div>
  );

  if (!offre) return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Offre introuvable. <Link href="/#jobs" className="text-primary hover:underline">Retour</Link></p>
      </main>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
          <Link href="/#jobs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />Retour aux offres
          </Link>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                    <div className="flex gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl font-bold text-primary">
                        {(offre.entreprise || offre.titre || "?").slice(0,2).toUpperCase()}
                      </div>
                      <div>
                        <h1 className="text-2xl font-bold tracking-tight">{offre.titre}</h1>
                        <p className="text-primary font-semibold mt-0.5 flex items-center gap-1.5 text-sm">
                          <Building2 className="h-4 w-4" />{offre.entreprise || "Entreprise confidentielle"}
                        </p>
                      </div>
                    </div>
                    {offre.type_contrat && <Badge variant="secondary">{offre.type_contrat}</Badge>}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    {offre.localisation && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{offre.localisation}</span>}
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{timeAgo(offre.created_at)}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h2 className="font-bold text-lg mb-4">Description du poste</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{offre.description}</p>
                </CardContent>
              </Card>

              {offre.competences && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="font-bold text-lg mb-4">Compétences requises</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{offre.competences}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="space-y-4">
              <Card className="sticky top-20">
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-4">Postuler</h3>
                  {!user ? (
                    <div className="space-y-3">
                      <p className="text-xs text-muted-foreground">Connectez-vous pour postuler et joindre votre CV PDF.</p>
                      <Button className="w-full" asChild><Link href="/login"><Lock className="mr-2 h-4 w-4" />Se connecter</Link></Button>
                      <Button variant="outline" className="w-full" asChild><Link href="/register">Créer un compte</Link></Button>
                    </div>
                  ) : dejaPostule ? (
                    <div className="text-center py-4">
                      <CheckCircle className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
                      <p className="font-semibold text-sm" style={{color:'rgb(4 120 87)'}}>Candidature envoyée !</p>
                      <Link href="/mes-candidatures" className="text-xs text-primary hover:underline mt-2 block">Voir mes candidatures →</Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-muted-foreground">Joignez votre CV PDF pour postuler.</p>
                      <Button className="w-full" onClick={() => setShowModal(true)}>
                        <Briefcase className="mr-2 h-4 w-4" />Postuler maintenant
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {(offre.salaire || offre.experience) && (
                <Card>
                  <CardContent className="p-5 space-y-3">
                    <h3 className="font-semibold text-sm">Informations</h3>
                    {offre.salaire && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Salaire</span>
                        <span className="font-medium">{offre.salaire}</span>
                      </div>
                    )}
                    {offre.experience && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Expérience</span>
                        <span className="font-medium">{offre.experience}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {offre && showModal && (
        <CandidatureModal offre={offre} open={showModal} onClose={() => setShowModal(false)} onSuccess={() => setDejaPostule(true)} />
      )}
    </div>
  );
}
