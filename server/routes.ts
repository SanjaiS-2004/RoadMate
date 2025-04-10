import express, { type Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertBookingSchema, 
  insertChatMessageSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  const apiRouter = express.Router();
  app.use("/api", apiRouter);

  // Service Categories endpoints
  apiRouter.get("/categories", async (req: Request, res: Response) => {
    try {
      const categories = await storage.getServiceCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service categories" });
    }
  });

  // Service Providers endpoints
  apiRouter.get("/providers", async (req: Request, res: Response) => {
    try {
      const latitude = Number(req.query.latitude || 37.7749);
      const longitude = Number(req.query.longitude || -122.4194);
      const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
      
      const providers = await storage.getNearbyServiceProviders(latitude, longitude, categoryId);
      res.json(providers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service providers" });
    }
  });

  apiRouter.get("/providers/:id", async (req: Request, res: Response) => {
    try {
      const providerId = parseInt(req.params.id);
      const provider = await storage.getServiceProvider(providerId);
      
      if (!provider) {
        return res.status(404).json({ message: "Service provider not found" });
      }
      
      // Get the categories for this provider
      const providerServices = await storage.getProviderServices(providerId);
      const categoryIds = providerServices.map(service => service.categoryId);
      const categories = await Promise.all(
        categoryIds.map(id => storage.getServiceCategory(id))
      );
      
      res.json({
        ...provider,
        categories: categories.filter(Boolean)
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service provider" });
    }
  });

  // Bookings endpoints
  apiRouter.get("/bookings", async (req: Request, res: Response) => {
    try {
      const userId = Number(req.query.userId);
      
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }
      
      const bookings = await storage.getBookings(userId);
      
      // Enrich bookings with provider and category info
      const enrichedBookings = await Promise.all(bookings.map(async (booking) => {
        const provider = await storage.getServiceProvider(booking.providerId);
        const category = await storage.getServiceCategory(booking.categoryId);
        return {
          ...booking,
          provider,
          category
        };
      }));
      
      res.json(enrichedBookings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  apiRouter.post("/bookings", async (req: Request, res: Response) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create booking" });
    }
  });

  apiRouter.patch("/bookings/:id/status", async (req: Request, res: Response) => {
    try {
      const bookingId = parseInt(req.params.id);
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }
      
      const updatedBooking = await storage.updateBookingStatus(bookingId, status);
      
      if (!updatedBooking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      
      res.json(updatedBooking);
    } catch (error) {
      res.status(500).json({ message: "Failed to update booking status" });
    }
  });

  // Chat endpoints
  apiRouter.get("/chat/:userId", async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      const messages = await storage.getChatMessages(userId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  apiRouter.post("/chat", async (req: Request, res: Response) => {
    try {
      const messageData = insertChatMessageSchema.parse(req.body);
      const message = await storage.createChatMessage(messageData);
      
      // Create a bot response
      if (messageData.isUserMessage) {
        try {
          const botResponse = generateBotResponse(messageData.content);
          const botMessage = await storage.createChatMessage({
            userId: messageData.userId,
            isUserMessage: false,
            content: botResponse
          });
          
          return res.status(201).json({
            userMessage: message,
            botMessage
          });
        } catch (botError) {
          console.error('Bot response error:', botError);
          // Still return the user message even if bot fails
          return res.status(201).json({ userMessage: message });
        }
      }
      
      res.status(201).json({ userMessage: message });
    } catch (error) {
      console.error('Chat error:', error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid message data", errors: error.errors });
      }
      if (error instanceof Error) {
        return res.status(500).json({ message: error.message });
      }
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // User endpoints
  apiRouter.post("/users", async (req: Request, res: Response) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByUsername(userData.username);
      
      if (existingUser) {
        return res.status(409).json({ message: "Username already exists" });
      }
      
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid user data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create user" });
    }
  });

  apiRouter.get("/users/:id", async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Location endpoint (mock for demo purposes)
  apiRouter.get("/location", (req: Request, res: Response) => {
    res.json({
      latitude: 37.7749,
      longitude: -122.4194,
      address: "123 Main Street, San Francisco, CA"
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to generate AI responses
function generateBotResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();
  
  if (message.includes("battery") || message.includes("car won't start")) {
    return "It sounds like you might be having battery issues. Here are some steps to diagnose the problem:\n\n1. Check if your headlights and dashboard lights work\n2. Listen for a clicking sound when you turn the key\n3. Look for corrosion on battery terminals\n\nWould you like me to help you find a nearby battery service?";
  }
  
  if (message.includes("flat") || message.includes("tire") || message.includes("puncture")) {
    return "I see you're having tire problems. If you have a flat tire, you have a few options:\n\n1. Use your spare tire if available\n2. Use a tire repair kit if you have one\n3. Call a mobile tire repair service\n\nWould you like me to locate the nearest tire service for you?";
  }
  
  if (message.includes("fuel") || message.includes("gas") || message.includes("petrol") || message.includes("ran out")) {
    return "Running out of fuel can be frustrating. Don't worry, I can help:\n\n1. Verify your fuel gauge is actually reading empty\n2. Put your vehicle in park or neutral\n3. Stay in a safe location away from traffic\n\nWould you like me to find a fuel delivery service nearby?";
  }
  
  if (message.includes("tow") || message.includes("towing")) {
    return "If you need towing service, I can assist you right away. Please make sure to:\n\n1. Move your vehicle to a safe location if possible\n2. Turn on your hazard lights\n3. Stay with your vehicle if it's safe to do so\n\nShall I search for towing services near your location?";
  }
  
  if (message.includes("help") || message.includes("assistance")) {
    return "I'm here to help you with any roadside issues. Please tell me what problem you're experiencing with your vehicle, and I'll suggest the best course of action.";
  }
  
  return "I'm not sure I understand your request. Could you please provide more details about the issue you're experiencing with your vehicle? I can help with battery problems, flat tires, fuel delivery, towing, and general troubleshooting.";
}
