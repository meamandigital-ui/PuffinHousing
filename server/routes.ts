import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Properties
  app.get(api.properties.list.path, async (req, res) => {
    const filters = {
      type: req.query.type as string,
      status: req.query.status as string,
      purpose: req.query.purpose as string,
      location: req.query.location as string,
    };
    const properties = await storage.getProperties(filters);
    res.json(properties);
  });

  app.get(api.properties.get.path, async (req, res) => {
    const property = await storage.getProperty(Number(req.params.id));
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  });

  app.post(api.properties.create.path, async (req, res) => {
    try {
      const input = api.properties.create.input.parse(req.body);
      const property = await storage.createProperty(input);
      res.status(201).json(property);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Inquiries
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProperties = await storage.getProperties();
  if (existingProperties.length === 0) {
    const properties = [
      {
        title: "Luxury 3BHK Apartment in Whitefield",
        description: "Spacious 3 bedroom apartment with modern amenities, located in the heart of Whitefield. Close to IT parks and international schools.",
        type: "Apartment",
        status: "Ready to Move",
        purpose: "Self-Use",
        price: 150, // 1.5 Cr
        priceDisplay: "₹1.5 Cr",
        location: "Whitefield, Bangalore",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        bedrooms: 3,
        bathrooms: 3,
        area: "1850 sqft",
        features: ["Swimming Pool", "Gym", "Clubhouse", "24x7 Security"],
        isFeatured: true
      },
      {
        title: "Premium Villa in Sarjapur Road",
        description: "Elegant 4BHK villa with private garden and terrace. Gated community with world-class facilities.",
        type: "Villa",
        status: "Under Construction",
        purpose: "Self-Use",
        price: 250, // 2.5 Cr
        priceDisplay: "₹2.5 Cr",
        location: "Sarjapur Road, Bangalore",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
        bedrooms: 4,
        bathrooms: 4,
        area: "3200 sqft",
        features: ["Private Garden", "Home Theater", "Smart Home", "Solar Power"],
        isFeatured: true
      },
      {
        title: "Commercial Office Space in Indiranagar",
        description: "Prime office space suitable for startups and consultancies. High visibility and excellent connectivity.",
        type: "Commercial",
        status: "Ready to Move",
        purpose: "Investment",
        price: 450, // 4.5 Cr
        priceDisplay: "₹4.5 Cr",
        location: "Indiranagar, Bangalore",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
        bedrooms: 0,
        bathrooms: 2,
        area: "2500 sqft",
        features: ["Central AC", "Power Backup", "Cafeteria", "Parking"],
        isFeatured: false
      },
      {
        title: "Investment Plot in North Bangalore",
        description: "High-appreciation potential plot near the airport. BIAAPA approved layout.",
        type: "Plot",
        status: "Ready to Move",
        purpose: "Investment",
        price: 60, // 60 Lakhs
        priceDisplay: "₹60 L",
        location: "Devanahalli, Bangalore",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
        bedrooms: 0,
        bathrooms: 0,
        area: "1200 sqft",
        features: ["Gated Community", "Water Connection", "Electricity", "Wide Roads"],
        isFeatured: true
      },
      {
        title: "2BHK Budget Home in Electronic City",
        description: "Affordable 2BHK apartment perfect for first-time homebuyers. Near major tech hubs.",
        type: "Apartment",
        status: "Ready to Move",
        purpose: "Self-Use",
        price: 45, // 45 Lakhs
        priceDisplay: "₹45 L",
        location: "Electronic City, Bangalore",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        bedrooms: 2,
        bathrooms: 2,
        area: "1050 sqft",
        features: ["Children's Play Area", "Community Hall", "Security", "Lift"],
        isFeatured: false
      }
    ];

    for (const prop of properties) {
      await storage.createProperty(prop);
    }
  }
}
