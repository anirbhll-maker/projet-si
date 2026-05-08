import { Card, CardContent } from "@/components/ui/card";

const companies = [
  { name: "TechCorp", logo: "TC", jobs: 45 },
  { name: "DesignStudio", logo: "DS", jobs: 23 },
  { name: "DataFlow", logo: "DF", jobs: 38 },
  { name: "CloudScale", logo: "CS", jobs: 52 },
  { name: "StartupX", logo: "SX", jobs: 19 },
  { name: "WebAgency", logo: "WA", jobs: 31 },
  { name: "InnovateLab", logo: "IL", jobs: 27 },
  { name: "GrowthHub", logo: "GH", jobs: 41 },
];

export function Companies() {
  return (
    <section id="companies" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Top Companies Hiring</h2>
          <p className="mt-2 text-muted-foreground">
            Join industry leaders and innovative startups
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {companies.map((company) => (
            <Card
              key={company.name}
              className="group cursor-pointer transition-all hover:shadow-md"
            >
              <CardContent className="flex flex-col items-center p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-lg font-bold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {company.logo}
                </div>
                <h3 className="mt-3 text-sm font-medium">{company.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{company.jobs} jobs</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
