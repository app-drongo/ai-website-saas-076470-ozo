// Pricing Component
// Generated: 2025-08-29T09:34:36.328Z
// Template: pricing-c001
// Context: Homepage
// Position: pages.0.sections.4

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, BarChart3, Database, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const plans = [
    {
      name: "Essentials",
      description: "Perfect for small teams starting their data journey",
      price: "$99",
      period: "/month",
      badge: null,
      features: [
        "Up to 5 data sources",
        "10 interactive dashboards",
        "Real-time data refresh",
        "Standard visualizations",
        "Email support",
        "5GB data storage",
        "Basic user management",
        "Export to PDF/Excel"
      ],
      cta: "Start 14-Day Trial",
      popular: false,
      icon: BarChart3
    },
    {
      name: "Professional",
      description: "Advanced analytics for growing enterprises",
      price: "$299",
      period: "/month",
      badge: "Most Popular",
      features: [
        "Unlimited data sources",
        "50 interactive dashboards",
        "Real-time streaming analytics",
        "Advanced ML insights",
        "Priority support & training",
        "100GB data storage",
        "Advanced user permissions",
        "Custom branding",
        "API access & webhooks",
        "Automated reporting",
        "Data governance tools"
      ],
      cta: "Request Demo",
      popular: true,
      icon: Database
    },
    {
      name: "Enterprise",
      description: "Complete solution for large-scale data operations",
      price: "Custom",
      period: "",
      badge: "White Glove Service",
      features: [
        "Everything in Professional",
        "Unlimited storage & compute",
        "24/7 dedicated support",
        "Custom integrations",
        "Advanced security & compliance",
        "SLA guarantees (99.9% uptime)",
        "Dedicated customer success manager",
        "On-premise deployment options",
        "Custom training programs",
        "Advanced audit logging",
        "Multi-tenant architecture"
      ],
      cta: "Schedule Consultation",
      popular: false,
      icon: TrendingUp
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20">
            <Database className="size-3 mr-2" />
            Pricing Plans
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Scale Your Analytics
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Investment
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Choose the right plan to unlock your data's potential. Transparent pricing 
            with no hidden costs. Scale up or down as your business intelligence needs evolve.
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Monthly Billing
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Annual Billing
              <Badge variant="secondary" className="ml-2 text-xs bg-primary/10 text-primary">
                Save 25%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10 scale-105" 
                  : "border-border/50 hover:border-primary/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit border-accent/30 text-accent">
                    {plan.badge}
                  </Badge>
                )}
                
                <div className="mb-4">
                  <plan.icon className={cn(
                    "size-8 mx-auto",
                    plan.popular ? "text-primary" : "text-secondary"
                  )} />
                </div>
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  )}
                </div>
                {plan.name === "Essentials" && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Per user, billed monthly
                  </p>
                )}
                {plan.name === "Professional" && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Up to 25 users included
                  </p>
                )}
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className={cn(
                        "size-5 rounded-full flex items-center justify-center flex-shrink-0",
                        plan.popular ? "bg-primary/10" : "bg-secondary/10"
                      )}>
                        <Check className={cn(
                          "size-3",
                          plan.popular ? "text-primary" : "text-secondary"
                        )} />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={cn(
                    "w-full text-base py-6",
                    plan.popular 
                      ? "bg-primary hover:bg-primary/90" 
                      : ""
                  )}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === "Essentials" && (
                  <p className="text-center text-sm text-muted-foreground">
                    14-day free trial • No setup fees
                  </p>
                )}
                {plan.name === "Professional" && (
                  <p className="text-center text-sm text-muted-foreground">
                    Free migration assistance • Dedicated onboarding
                  </p>
                )}
                {plan.name === "Enterprise" && (
                  <p className="text-center text-sm text-muted-foreground">
                    Custom deployment • Volume discounts available
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            Need a custom analytics solution?
          </h3>
          <p className="text-muted-foreground mb-6">
            Our enterprise team specializes in building tailored business intelligence 
            platforms for complex data environments. Let's discuss your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="border-primary/20 hover:bg-primary/5">
              View Feature Comparison
            </Button>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Talk to Sales Team
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-border/50">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              SOC 2 Type II Certified
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              GDPR Compliant
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              99.9% Uptime SLA
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              24/7 Support Available
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}