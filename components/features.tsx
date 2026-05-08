import { Card, CardContent } from "@/components/ui/card";
import { Search, Bell, FileText, Users } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Job Search",
    description:
      "Advanced filters and AI-powered recommendations to find the perfect match for your skills.",
  },
  {
    icon: Bell,
    title: "Instant Alerts",
    description:
      "Get notified immediately when new jobs matching your criteria are posted.",
  },
  {
    icon: FileText,
    title: "Easy Applications",
    description:
      "Apply to multiple jobs with one click using your saved profile and resume.",
  },
  {
    icon: Users,
    title: "Direct Connect",
    description:
      "Connect directly with hiring managers and recruiters from top companies.",
  },
];

export function Features() {
  return (
    <section className="bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Pourquoi TalentDZ ?</h2>
          <p className="mt-2 text-muted-foreground">
            Tout ce dont vous avez besoin pour trouver votre emploi
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border-0 bg-transparent shadow-none">
              <CardContent className="p-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <feature.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
