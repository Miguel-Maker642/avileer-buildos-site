import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Check, Users, Briefcase, FileText, DollarSign, Bell, Settings, Zap, ArrowRight, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl text-primary hidden sm:inline">Avileer BuildOS</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-accent transition text-sm">Features</a>
            <a href="#how-it-works" className="text-foreground hover:text-accent transition text-sm">How It Works</a>
            <a href="#pricing" className="text-foreground hover:text-accent transition text-sm">Pricing</a>
            <a href="#faq" className="text-foreground hover:text-accent transition text-sm">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="hidden sm:inline-flex border-foreground text-foreground hover:bg-muted">
              Login
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Start Free Trial
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-primary/5 via-transparent to-transparent">
        <div className="container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-primary">
                The Simple Business Command Center for Contractors
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Manage estimates, invoices, projects, customers, and payment follow-ups in one easy-to-use system built for small construction and home improvement businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10" onClick={() => setShowVideoModal(true)}>
                  Watch Demo
                </Button>
              </div>
              <p className="text-sm text-muted-foreground pt-4">No credit card required. 14-day free trial.</p>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/114330094/VHscnP97uM9cmH6KYriLp4/contractor_hero_image-fCgRxyjoPQxC8P4diYXv9B.webp"
                alt="Contractor with tablet"
                className="rounded-2xl shadow-lg border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-white">
              <h3 className="text-2xl font-bold text-primary">Avileer BuildOS Demo</h3>
              <button onClick={() => setShowVideoModal(false)} className="text-muted-foreground hover:text-foreground transition">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <video
                controls
                className="w-full aspect-video bg-black rounded-lg"
                poster="https://d2xsxph8kpxj0f.cloudfront.net/114330094/VHscnP97uM9cmH6KYriLp4/youtube_cta_screen_96f98b63.png"
              >
                <source src="/manus-storage/avileer_youtube_promo_a301961f.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <p className="mt-6 text-muted-foreground">
                Watch how Avileer BuildOS helps contractors manage their entire business from one simple dashboard. See how to track projects, manage invoices, and never miss a payment reminder.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Mockup */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Your Dashboard at a Glance</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See all your business metrics, projects, and reminders in one place. Everything a contractor needs to stay organized.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/114330094/VHscnP97uM9cmH6KYriLp4/dashboard_mockup-ckknyhyXgXWcnGxuPCFmyW.webp"
              alt="Avileer BuildOS Dashboard"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="container max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold text-primary mb-8">Still running your business from texts, notebooks, and missed calls?</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 font-bold">✕</span>
                </div>
                <p className="text-lg text-muted-foreground">Customers calling with questions about their project status</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 font-bold">✕</span>
                </div>
                <p className="text-lg text-muted-foreground">Forgetting to send invoices or follow up on unpaid bills</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 font-bold">✕</span>
                </div>
                <p className="text-lg text-muted-foreground">Losing track of project timelines and budgets</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 font-bold">✕</span>
                </div>
                <p className="text-lg text-muted-foreground">Spending hours on paperwork instead of running your business</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-16 text-center">Everything your contracting business needs in one simple dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: "Customer Management", desc: "Keep all customer info, contact details, and project history in one place" },
              { icon: Briefcase, title: "Project Tracking", desc: "Track project status, timelines, and progress with simple visual indicators" },
              { icon: FileText, title: "Estimate Builder", desc: "Create professional estimates in minutes with customizable templates" },
              { icon: DollarSign, title: "Invoice Management", desc: "Generate invoices, track payments, and manage payment draws automatically" },
              { icon: Bell, title: "Automatic Payment Reminders", desc: "Never miss a payment—automated reminders keep cash flowing" },
              { icon: Settings, title: "Team & Company Setup", desc: "Invite team members, set permissions, and manage your company settings" },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 border-border hover:shadow-lg transition-shadow">
                <feature.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-lg font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Feature */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-primary">AI Business Assistant</h2>
              <p className="text-lg text-muted-foreground">
                Let AI handle the follow-ups. Our smart assistant sends reminders, suggests next steps, and helps you stay on top of your business without lifting a finger.
              </p>
              <ul className="space-y-3">
                {["Smart payment reminders", "Automatic follow-up suggestions", "Project milestone alerts", "Revenue insights"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
              <p className="text-sm text-muted-foreground mb-4">AI Assistant Suggestion</p>
              <p className="text-lg text-foreground font-semibold mb-4">
                "You have 3 unpaid invoices totaling $4,250. Send a friendly reminder to your customers?"
              </p>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-full">
                Send Reminders
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* No Tech Skills Needed */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary mb-6">No tech skills needed</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Avileer BuildOS is built for contractors who want simple buttons and plain English. No confusing menus, no learning curves, no IT department needed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {["Simple, intuitive interface", "Plain English instructions", "One-click actions"].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Check className="w-6 h-6 text-accent" />
                  </div>
                  <p className="font-semibold text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-primary/5">
        <div className="container max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-16 text-center">How It Works</h2>
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/114330094/VHscnP97uM9cmH6KYriLp4/how_it_works_illustration-bEW2KP3TPEbNURPAiFXTLH.webp"
            alt="How It Works"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Built For */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Built for contractors like you</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {["Handymen", "Remodelers", "Roofers", "Painters", "Landscapers", "General Contractors", "Home Improvement Businesses", "Electricians", "Plumbers"].map((type, idx) => (
              <div key={idx} className="bg-primary/5 rounded-lg p-4 text-center border border-border hover:bg-accent/5 transition">
                <p className="font-semibold text-foreground">{type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-primary/5">
        <div className="container max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-4 text-center">Simple, transparent pricing</h2>
          <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            No hidden fees. No surprises. Choose the plan that fits your business.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { name: "Starter", price: "$29", period: "/month", features: ["Up to 5 customers", "Basic project tracking", "Estimate builder", "Invoice management", "Email support"] },
              { name: "Pro", price: "$79", period: "/month", features: ["Unlimited customers", "Advanced project tracking", "Payment reminders", "Team members (up to 3)", "AI Business Assistant", "Priority support"], highlight: true },
              { name: "Business", price: "$149", period: "/month", features: ["Everything in Pro", "Unlimited team members", "Custom branding", "Advanced reporting", "API access", "Dedicated support"] },
            ].map((plan, idx) => (
              <Card key={idx} className={`p-8 border-2 ${plan.highlight ? "border-accent bg-accent/5" : "border-border"} relative`}>
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-accent">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.highlight ? "bg-accent hover:bg-accent/90 text-accent-foreground" : "border-2 border-primary text-primary hover:bg-primary/10"}`}
                  variant={plan.highlight ? "default" : "outline"}
                >
                  Start Free Trial
                </Button>
              </Card>
            ))}
          </div>
          <Card className="p-8 bg-white border-2 border-border">
            <h3 className="text-2xl font-bold text-primary mb-4">Done-for-You Setup (Optional)</h3>
            <p className="text-lg text-muted-foreground mb-4">
              Let our team set up your company, customers, and first projects for you. Save time and get running faster.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-accent">$299 one-time</span>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Add to Plan
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Founding User Program */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-7xl mx-auto">
          <Card className="p-12 bg-gradient-to-r from-primary to-primary/80 text-white border-0">
            <h2 className="text-4xl font-bold mb-6">Founding User Program</h2>
            <p className="text-xl mb-8 text-white/90">
              Be part of our early community and get exclusive benefits.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {["Early Access", "Guided Setup", "Discounted Pricing", "Priority Support"].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Check className="w-6 h-6 flex-shrink-0" />
                  <span className="font-semibold">{benefit}</span>
                </div>
              ))}
            </div>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Join Founding Users
            </Button>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 bg-primary/5">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Is there a free trial?", a: "Yes! You get a 14-day free trial with full access to all features. No credit card required." },
              { q: "Can I cancel anytime?", a: "Absolutely. You can cancel your subscription at any time with no penalties or long-term contracts." },
              { q: "How do I import my existing data?", a: "Our team can help you import your customers, projects, and invoices. Contact support for assistance." },
              { q: "Is my data secure?", a: "Yes. We use enterprise-grade encryption and comply with industry security standards to protect your data." },
              { q: "Do you offer phone support?", a: "Yes, our Pro and Business plans include priority phone support. Starter plan has email support." },
              { q: "Can I add team members?", a: "Yes. Pro and Business plans allow you to add team members and set their permissions." },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-border hover:shadow-md transition-shadow cursor-pointer">
                <h3 className="font-semibold text-foreground text-lg mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-accent">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-accent-foreground mb-6">Start organizing your contracting business today</h2>
          <p className="text-xl text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of contractors who are saving time, getting paid faster, and growing their business with Avileer BuildOS.
          </p>
          <Button size="lg" className="bg-white hover:bg-gray-100 text-accent font-semibold">
            Start Your Free 14-Day Trial <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-accent-foreground/80 mt-4">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 bg-white">
        <div className="container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">A</span>
                </div>
                <span className="font-bold text-primary">Avileer BuildOS</span>
              </div>
              <p className="text-sm text-muted-foreground">Simple business management for contractors.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Features</a></li>
                <li><a href="#" className="hover:text-accent transition">Pricing</a></li>
                <li><a href="#" className="hover:text-accent transition">How It Works</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">About</a></li>
                <li><a href="#" className="hover:text-accent transition">Blog</a></li>
                <li><a href="#" className="hover:text-accent transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Privacy</a></li>
                <li><a href="#" className="hover:text-accent transition">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Help Center</a></li>
                <li><a href="#" className="hover:text-accent transition">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Avileer BuildOS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
