import { useRoute, Link } from "wouter";
import { useProperty } from "@/hooks/use-properties";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, BedDouble, Bath, Square, CheckCircle, ArrowLeft, Share2, Heart } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export default function PropertyDetails() {
  const [, params] = useRoute("/properties/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: property, isLoading } = useProperty(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="pt-32 pb-12 max-w-7xl mx-auto px-4">
          <div className="h-96 bg-gray-200 rounded-2xl animate-pulse mb-8" />
          <div className="h-12 w-2/3 bg-gray-200 rounded-lg animate-pulse mb-4" />
          <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <Link href="/properties">
            <Button>Back to Listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/properties" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Properties
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column: Images & Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-video shadow-lg">
                <img 
                  src={property.image} 
                  alt={property.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 flex gap-3">
                  <Badge className="px-4 py-1.5 text-sm bg-white/90 text-foreground backdrop-blur-sm">
                    {property.status}
                  </Badge>
                  {property.isFeatured && (
                    <Badge className="px-4 py-1.5 text-sm bg-primary/90 text-white backdrop-blur-sm">
                      Featured
                    </Badge>
                  )}
                </div>
              </div>

              {/* Title & Price */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <h1 className="text-3xl font-display font-bold text-foreground mb-2">{property.title}</h1>
                    <div className="flex items-center text-muted-foreground text-lg">
                      <MapPin className="w-5 h-5 mr-2 text-primary" />
                      {property.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">{property.priceDisplay}</p>
                    <p className="text-sm text-muted-foreground">{property.area}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-6 border-y border-border/50">
                  <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl">
                    <BedDouble className="w-6 h-6 text-primary mb-2" />
                    <span className="font-semibold text-lg">{property.bedrooms || '-'}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Bedrooms</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl">
                    <Bath className="w-6 h-6 text-primary mb-2" />
                    <span className="font-semibold text-lg">{property.bathrooms || '-'}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Bathrooms</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl">
                    <Square className="w-6 h-6 text-primary mb-2" />
                    <span className="font-semibold text-lg">{property.area}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Area</span>
                  </div>
                </div>

                <div className="mt-8">
                  <h2 className="text-xl font-bold font-display mb-4">Description</h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {property.description}
                  </p>
                </div>
              </div>

              {/* Features */}
              {property.features && property.features.length > 0 && (
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50">
                  <h2 className="text-xl font-bold font-display mb-6">Amenities & Features</h2>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {property.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/20 text-foreground font-medium">
                        <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-primary/10">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold font-display mb-2">Interested?</h3>
                    <p className="text-muted-foreground text-sm">Send us an inquiry and we'll get back to you shortly.</p>
                  </div>
                  <ContactForm propertyId={property.id} propertyTitle={property.title} />
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1">
                    <Share2 className="w-4 h-4 mr-2" /> Share
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Heart className="w-4 h-4 mr-2" /> Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
