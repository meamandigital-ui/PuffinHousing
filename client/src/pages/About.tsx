import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Shield, Target, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-20 bg-slate-50 text-center px-4">
        <h1 className="text-5xl font-display font-bold mb-6">About Puffin Housing</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          We are on a mission to bring trust, transparency, and legality back to the real estate market.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <span className="text-primary font-bold uppercase tracking-wider text-sm">Our Story</span>
            <h2 className="text-4xl font-display font-bold mt-2 mb-6">Redefining Real Estate</h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Founded in 2024, Puffin Housing started with a simple observation: buying a home is often stressful, confusing, and full of hidden costs.
              </p>
              <p>
                We wanted to change that. We built a platform that prioritizes <strong className="text-foreground">Zero Brokerage</strong> and <strong className="text-foreground">100% Legal Verification</strong>. 
                We believe that finding your dream home should be a moment of joy, not anxiety.
              </p>
              <p>
                Today, we have helped over 2,000 families find their perfect homes without paying a single rupee in brokerage fees.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-[2rem] transform rotate-3" />
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" 
              alt="Team Meeting" 
              className="relative rounded-[2rem] shadow-xl w-full"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <ValueCard 
            icon={<Shield className="w-8 h-8" />}
            title="Trust & Safety"
            description="Every property listed on Puffin Housing undergoes a rigorous 50-point legal verification process."
          />
          <ValueCard 
            icon={<Target className="w-8 h-8" />}
            title="Customer First"
            description="We are not sales people. We are your partners. Your satisfaction is our only metric for success."
          />
          <ValueCard 
            icon={<Heart className="w-8 h-8" />}
            title="Zero Brokerage"
            description="We charge absolutely zero brokerage from buyers. Total transparency in pricing, always."
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-border/50 text-center hover:shadow-lg transition-shadow">
      <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-display mb-3">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
