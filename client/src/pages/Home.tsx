import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Lock, TrendingUp, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur border-b border-border z-50">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg">Avileer BuildOS</span>
          </div>
          <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            Request Demo
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Your Construction
                <span className="text-accent"> Command Center</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Run your entire construction business from one secure, intuitive dashboard. Track projects, control costs, and manage operations with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Request Demo <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
                  Watch Video
                </Button>
              </div>
              <div className="flex gap-6 pt-4">
                <div>
                  <div className="text-2xl font-bold text-accent">500+</div>
                  <div className="text-sm text-muted-foreground">Contractors</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">$2B+</div>
                  <div className="text-sm text-muted-foreground">Projects Managed</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent rounded-2xl blur-3xl" />
              <img
                src="/manus-storage/youtube_hook_contractor_6abe1d9a.png"
                alt="Contractor with tablet"
                className="relative rounded-2xl shadow-2xl border border-accent/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed specifically for independent contractors
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: "Project Tracking", desc: "Real-time progress dashboards for all your projects" },
              { icon: Zap, title: "Cost Management", desc: "Track estimated vs actual costs with precision" },
              { icon: Users, title: "Contracts & Invoices", desc: "Create, manage, and track all contracts and payments" },
              { icon: Lock, title: "Field Operations", desc: "Keep your field team aligned with instant updates" },
              { icon: CheckCircle2, title: "Receipt Logging", desc: "Capture expenses instantly from your phone" },
              { icon: Lock, title: "The Vault", desc: "Uncompromised security for your critical data" },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-background border-border p-6 hover:border-accent/50 transition-colors">
                <feature.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">See It in Action</h2>
            <p className="text-xl text-muted-foreground">Watch how Avileer BuildOS transforms construction operations</p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-accent/20">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent pointer-events-none z-10" />
            <video
              controls
              className="w-full aspect-video bg-black"
              poster="/manus-storage/youtube_cta_screen_96f98b63.png"
            >
              <source src="/manus-storage/avileer_youtube_promo_8d5f310a.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Command Center Highlight */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img
              src="/manus-storage/explainer_command_center_de21b246.png"
              alt="Command Center Dashboard"
              className="rounded-2xl shadow-2xl border border-accent/20"
            />
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Your Command Center</h2>
              <p className="text-lg text-muted-foreground">
                Access all critical functions from one intuitive dashboard. Launch new projects, log expenses, and draft contracts in seconds.
              </p>
              <ul className="space-y-3">
                {["Centralized project management", "Quick-access action buttons", "Real-time data synchronization", "Secure field operations"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Project Health */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-4xl font-bold">Monitor Project Health</h2>
              <p className="text-lg text-muted-foreground">
                Real-time visibility into every project's progress, budget status, and timeline. Make informed decisions with accurate data.
              </p>
              <ul className="space-y-3">
                {["Live progress tracking", "Budget vs actual analysis", "Timeline management", "Client transparency"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img
              src="/manus-storage/explainer_project_health_6eca8633.png"
              alt="Project Health Dashboard"
              className="rounded-2xl shadow-2xl border border-accent/20 order-1 lg:order-2"
            />
          </div>
        </div>
      </section>

      {/* The Vault */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img
              src="/manus-storage/explainer_vault_ff6f7b83.png"
              alt="The Vault Security"
              className="rounded-2xl shadow-2xl border border-accent/20"
            />
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">The Vault: Uncompromised Security</h2>
              <p className="text-lg text-muted-foreground">
                Your critical project data, contracts, and financial records are protected in The Vault. Enterprise-grade security, contractor-friendly simplicity.
              </p>
              <ul className="space-y-3">
                {["End-to-end encryption", "Automatic cloud sync", "Access control & permissions", "Audit trails & compliance"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">Choose the plan that fits your business</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Starter", price: "Free", features: ["Basic project management", "Up to 3 projects", "Mobile app access"] },
              { name: "Pro", price: "$29", period: "/month", features: ["Full operations dashboard", "Unlimited projects", "Advanced reporting", "Priority support"], highlight: true },
              { name: "Business", price: "$79", period: "/month", features: ["White-label platform", "Custom integrations", "Dedicated account manager", "API access"] },
            ].map((plan, idx) => (
              <Card
                key={idx}
                className={`p-8 border ${plan.highlight ? "border-accent bg-accent/5" : "border-border"} relative`}
              >
                {plan.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">Most Popular</div>}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-accent">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.highlight ? "bg-accent hover:bg-accent/90 text-accent-foreground" : "border-accent text-accent hover:bg-accent/10"}`}
                  variant={plan.highlight ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-accent/10 via-transparent to-accent/10">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Smarter?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of independent contractors who are transforming their operations with Avileer BuildOS.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Request Your Free Demo <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-sm">A</span>
                </div>
                <span className="font-bold">Avileer BuildOS</span>
              </div>
              <p className="text-sm text-muted-foreground">The command center for modern construction companies.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Features</a></li>
                <li><a href="#" className="hover:text-accent transition">Pricing</a></li>
                <li><a href="#" className="hover:text-accent transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">About</a></li>
                <li><a href="#" className="hover:text-accent transition">Blog</a></li>
                <li><a href="#" className="hover:text-accent transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Privacy</a></li>
                <li><a href="#" className="hover:text-accent transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Avileer BuildOS. All rights reserved. | Powered by Avileer</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
