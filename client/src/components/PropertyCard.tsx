import { Link } from "wouter";
import { BedDouble, Bath, Square, MapPin, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Property } from "@shared/schema";
import { motion } from "framer-motion";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-white/90 text-foreground hover:bg-white backdrop-blur-sm shadow-sm font-medium">
            {property.status}
          </Badge>
          {property.isFeatured && (
            <Badge className="bg-primary/90 text-white hover:bg-primary backdrop-blur-sm shadow-sm font-medium">
              Featured
            </Badge>
          )}
        </div>
        <button className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-red-500 transition-colors">
          <Heart className="w-4 h-4" />
        </button>
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
          <p className="text-white font-bold text-lg">{property.priceDisplay}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
            {property.type}
          </Badge>
        </div>

        <Link href={`/properties/${property.id}`}>
          <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-1 hover:text-primary transition-colors">
            {property.title}
          </h3>
        </Link>
        
        <div className="flex items-center text-muted-foreground text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 mr-1.5 shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>

        <div className="flex items-center justify-between py-4 border-t border-border">
          {property.bedrooms !== null && (
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms !== null && (
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{property.bathrooms} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">{property.area}</span>
          </div>
        </div>
        
        <Link href={`/properties/${property.id}`}>
          <button className="w-full mt-2 py-2.5 rounded-xl border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all duration-300">
            View Details
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
