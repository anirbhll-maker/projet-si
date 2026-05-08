import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 sm:px-12 sm:py-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          </div>
          
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Prêt à booster votre carrière ?
            </h2>
            <p className="mt-4 text-pretty text-primary-foreground/80">
              Join thousands of professionals who found their dream jobs through HireFlow.
              Get personalized job recommendations delivered to your inbox.
            </p>

            <form className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-12 bg-primary-foreground text-foreground placeholder:text-muted-foreground sm:w-80"
              />
              <Button variant="secondary" size="lg" className="h-12">
                Get Started
              </Button>
            </form>

            <p className="mt-4 text-xs text-primary-foreground/60">
              By subscribing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
