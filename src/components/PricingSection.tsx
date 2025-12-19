import { Check } from 'lucide-react';

const PricingSection = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple pricing.<br />
              <span className="text-muted-foreground">Standout designs.</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Subscription</span>
              </div>
              <p className="text-xs text-muted-foreground">A predictable flat-rate payment you're in complete control of, any time.</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Flexible</span>
              </div>
              <p className="text-xs text-muted-foreground">Design work whenever you need it. No contracts, cancel any time.</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Fixed Rate</span>
              </div>
              <p className="text-xs text-muted-foreground">A predictable fee according to your budget.</p>
            </div>
          </div>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Hire me today card */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="bg-primary text-primary-foreground rounded-xl p-4 mb-6">
              <p className="text-sm font-medium mb-1">Need unlimited design work? Let me know ↗</p>
              <p className="text-xs opacity-80">I offer a subscription model for companies that need ongoing design support.</p>
            </div>
            
            <h3 className="text-xl font-bold text-foreground mb-2">Hire me today</h3>
            <p className="text-sm text-muted-foreground mb-6">
              I'm available for hire. Let's discuss your project and see how I can help.
            </p>
            
            <button className="w-full bg-primary text-primary-foreground rounded-full py-3 text-sm font-medium hover:opacity-90 transition-opacity">
              Book a call
            </button>
          </div>
          
          {/* Unlimited Design card */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">Popular</span>
            </div>
            
            <h3 className="text-xl font-bold text-foreground mb-2">Unlimited Design</h3>
            <p className="text-sm text-muted-foreground mb-4">
              One monthly subscription. Unlimited design requests. Pause or cancel anytime.
            </p>
            
            <div className="mb-6">
              <span className="text-4xl font-bold text-foreground">$8,000</span>
              <span className="text-muted-foreground text-sm">/month</span>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-foreground" />
                <span className="text-sm text-foreground">Unlimited design requests</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-foreground" />
                <span className="text-sm text-foreground">Unlimited revisions</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-foreground" />
                <span className="text-sm text-foreground">Pause or cancel anytime</span>
              </div>
            </div>
            
            <button className="w-full bg-primary text-primary-foreground rounded-full py-3 text-sm font-medium hover:opacity-90 transition-opacity">
              Get started
            </button>
          </div>
        </div>
        
        {/* Single Project Card */}
        <div className="mt-6 bg-card border border-border rounded-2xl p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Single Project</h3>
              <p className="text-sm text-muted-foreground">
                Need a one-time project? Let's discuss your needs and I'll provide a custom quote.
              </p>
            </div>
            <button className="bg-secondary text-foreground rounded-full px-6 py-3 text-sm font-medium hover:bg-secondary/80 transition-colors whitespace-nowrap">
              Get a quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
