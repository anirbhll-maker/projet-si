"use client";

import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { uploadCV, postuler, checkDejaPostule } from "@/lib/api";
import { useAuth } from "@/context/auth-context";
import { toast } from "sonner";
import { Upload, FileText, CheckCircle, X, Loader2 } from "lucide-react";
import { Offre } from "@/lib/supabase";

interface Props {
  offre: Offre;
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function CandidatureModal({ offre, open, onClose, onSuccess }: Props) {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File | null | undefined) => {
    if (!f) return;
    if (f.type !== "application/pdf") { toast.error("Seuls les fichiers PDF sont acceptés"); return; }
    if (f.size > 5 * 1024 * 1024) { toast.error("Fichier trop grand (max 5 Mo)"); return; }
    setFile(f);
  };

  const handleSubmit = async () => {
    if (!file || !user) return;
    setLoading(true);
    try {
      const { data: existing } = await checkDejaPostule(user.id, offre.id);
      if (existing) { toast.error("Vous avez déjà postulé à cette offre"); return; }

      const { url, error: upErr } = await uploadCV(user.id, file);
      if (upErr || !url) throw upErr || new Error("Upload échoué");

      const { error: postErr } = await postuler(user.id, offre.id, url);
      if (postErr) throw postErr;

      toast.success("Candidature envoyée avec succès ! 🎉");
      onSuccess?.();
      onClose();
    } catch (err: any) {
      toast.error(err?.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Postuler à l'offre</DialogTitle>
          <DialogDescription>{offre.titre} · {offre.entreprise || "Entreprise confidentielle"}</DialogDescription>
        </DialogHeader>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
          onClick={() => fileRef.current?.click()}
          className={`mt-2 cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${
            dragOver ? "border-primary bg-primary/5"
            : file ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20"
            : "border-border hover:border-primary/50 hover:bg-secondary/50"
          }`}
        >
          <input ref={fileRef} type="file" accept=".pdf" className="sr-only"
            onChange={(e) => handleFile(e.target.files?.[0])} />

          {file ? (
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="h-10 w-10 text-emerald-500" />
              <p className="font-semibold text-emerald-700 dark:text-emerald-400 text-sm">{file.name}</p>
              <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} Ko · Cliquer pour changer</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <Upload className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="font-semibold text-sm">Glissez votre CV ici</p>
              <p className="text-xs text-muted-foreground">ou cliquez pour parcourir · PDF uniquement · max 5 Mo</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-2">
          <Button variant="outline" className="flex-1" onClick={onClose} disabled={loading}>Annuler</Button>
          <Button className="flex-1" onClick={handleSubmit} disabled={loading || !file}>
            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Envoi…</> : <><FileText className="mr-2 h-4 w-4" />Envoyer</>}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
