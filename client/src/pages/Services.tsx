import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Home, LineChart, ShieldCheck, FileText, Search, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />

      <div className="pt-32 pb-12 text-center px-4 bg-slate-50">
        <h1 className="text-5xl font-display font-bold mb-6">Our Services</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Comprehensive real estate solutions tailored to your needs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            icon={<Home className="w-7 h-7" />}
            title="Buy Property"
            description="Find your dream home from our curated list of verified properties. Zero brokerage, 100% transparency."
          />
          <ServiceCard 
            icon={<Key className="w-7 h-7" />}
            title="Sell Property"
            description="Get the best value for your property. We handle marketing, visits, and negotiations."
          />
          <ServiceCard 
            icon={<LineChart className="w-7 h-7" />}
            title="Investment Advice"
            description="Data-driven insights to help you make smart real estate investment decisions."
          />
          <ServiceCard 
            icon={<ShieldCheck className="w-7 h-7" />}
            title="Legal Verification"
            description="Rigorous legal checks on titles, approvals, and ownership to ensure a safe transaction."
          />
          <ServiceCard 
            icon={<FileText className="w-7 h-7" />}
            title="Documentation"
            description="End-to-end assistance with sale agreements, registration, and other legal paperwork."
          />
          <ServiceCard 
            icon={<Search className="w-7 h-7" />}
            title="Property Management"
            description="We manage your property, handle tenants, and ensure maintenance while you relax."
          />
        </div>

        <div className="mt-20 p-12 bg-primary rounded-3xl text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Need a custom solution?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Talk to our experts about your specific requirements and we'll create a plan just for you.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="px-8 text-lg rounded-full font-bold shadow-xl">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
