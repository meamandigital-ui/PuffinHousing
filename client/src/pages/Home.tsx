import { motion } from "framer-motion";
import { Link } from "wouter";
import { Search, ArrowRight, ShieldCheck, Home as HomeIcon, LineChart, Key, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { ServiceCard } from "@/components/ServiceCard";
import { useProperties } from "@/hooks/use-properties";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: properties, isLoading } = useProperties();
  const featuredProperties = properties?.filter(p => p.isFeatured).slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 hero-pattern z-0" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent z-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold mb-6">
                <ShieldCheck className="w-4 h-4" /> 100% Legal & Verified Properties
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-foreground leading-[1.1] mb-6">
                Your Trusted <br />
                <span className="text-gradient">Property Partner</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Experience zero brokerage and complete peace of mind. We help you find your dream home with 100% transparency.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/properties">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
                    Find Property
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-secondary/50 hover:text-secondary-foreground hover:-translate-y-1 transition-all">
                    Talk to Expert
                  </Button>
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold font-display text-foreground">2k+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-3xl font-bold font-display text-foreground">500+</p>
                  <p className="text-sm text-muted-foreground">Verified Listings</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-3xl font-bold font-display text-foreground">0%</p>
                  <p className="text-sm text-muted-foreground">Brokerage Fee</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20 border-8 border-white">
                {/* Modern luxury home exterior */}
                <img 
                  src="https://pixabay.com/get/gf4e5bc94d1da8e56975feff3005d51b2177e575d58f6dbba94e4889269eacc39513f7ae535c3db3feff5bc13417a42537a50005af4e4e9bc914cd4879587ebf5_1280.jpg" 
                  alt="Modern House" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-border/50 max-w-xs"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Key className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Ready to Move</p>
                    <p className="text-sm text-muted-foreground">Get keys instantly</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-semibold tracking-wide uppercase text-sm">Our Expertise</span>
            <h2 className="text-4xl font-display font-bold mt-2 mb-4">Everything You Need</h2>
            <p className="text-muted-foreground text-lg">
              We provide comprehensive real estate services designed to make your journey smooth and hassle-free.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<HomeIcon className="w-7 h-7" />}
              title="Buy a Home"
              description="Explore a vast range of ready-to-move and under-construction properties verified for you."
            />
            <ServiceCard 
              icon={<LineChart className="w-7 h-7" />}
              title="Investment"
              description="High-yield investment opportunities in emerging locations with great appreciation potential."
            />
            <ServiceCard 
              icon={<ShieldCheck className="w-7 h-7" />}
              title="Legal Services"
              description="Complete legal verification, documentation support, and registration assistance."
            />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold mb-4">Featured Properties</h2>
              <p className="text-muted-foreground text-lg">Handpicked properties just for you.</p>
            </div>
            <Link href="/properties">
              <Button variant="ghost" className="hidden sm:flex text-primary hover:text-primary hover:bg-primary/10">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-gray-200 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center sm:hidden">
            <Link href="/properties">
              <Button className="w-full">View All Properties</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to find your dream home?</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Get in touch with our experts today for a personalized consultation and legal verification.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="h-14 px-8 text-lg rounded-full text-primary font-bold shadow-lg">
                Contact Us Now
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full text-white border-white hover:bg-white hover:text-primary">
                <Phone className="w-5 h-5 mr-2" /> +91 987 654 3210
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
