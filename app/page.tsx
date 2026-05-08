import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { JobListings } from "@/components/job-listings";
import { Companies } from "@/components/companies";
import { Features } from "@/components/features";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <JobListings />
        <Companies />
        <Features />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
