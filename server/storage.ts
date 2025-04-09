import { 
  users, type User, type InsertUser,
  serviceCategories, type ServiceCategory, type InsertServiceCategory,
  serviceProviders, type ServiceProvider, type InsertServiceProvider,
  providerServices, type ProviderService, type InsertProviderService,
  bookings, type Booking, type InsertBooking,
  chatMessages, type ChatMessage, type InsertChatMessage
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Service category operations
  getServiceCategories(): Promise<ServiceCategory[]>;
  getServiceCategory(id: number): Promise<ServiceCategory | undefined>;
  createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory>;
  
  // Service provider operations
  getServiceProviders(): Promise<ServiceProvider[]>;
  getServiceProvider(id: number): Promise<ServiceProvider | undefined>;
  getNearbyServiceProviders(latitude: number, longitude: number, categoryId?: number): Promise<ServiceProvider[]>;
  createServiceProvider(provider: InsertServiceProvider): Promise<ServiceProvider>;
  
  // Provider services operations
  getProviderServices(providerId: number): Promise<ProviderService[]>;
  getProvidersForCategory(categoryId: number): Promise<number[]>;
  createProviderService(providerService: InsertProviderService): Promise<ProviderService>;
  
  // Booking operations
  getBookings(userId: number): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: number, status: string): Promise<Booking | undefined>;
  
  // Chat operations
  getChatMessages(userId: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private serviceCategories: Map<number, ServiceCategory>;
  private serviceProviders: Map<number, ServiceProvider>;
  private providerServices: Map<number, ProviderService>;
  private bookings: Map<number, Booking>;
  private chatMessages: Map<number, ChatMessage>;
  
  // User ID counter
  private userIdCounter: number;
  private categoryIdCounter: number;
  private providerIdCounter: number;
  private providerServiceIdCounter: number;
  private bookingIdCounter: number;
  private chatMessageIdCounter: number;

  constructor() {
    this.users = new Map();
    this.serviceCategories = new Map();
    this.serviceProviders = new Map();
    this.providerServices = new Map();
    this.bookings = new Map();
    this.chatMessages = new Map();
    
    this.userIdCounter = 1;
    this.categoryIdCounter = 1;
    this.providerIdCounter = 1;
    this.providerServiceIdCounter = 1;
    this.bookingIdCounter = 1;
    this.chatMessageIdCounter = 1;
    
    // Initialize with sample data
    this.initSampleData();
  }

  // Initialize sample data
  private initSampleData() {
    // Add service categories
    const categories = [
      { name: "Battery", icon: "car-battery" },
      { name: "Towing", icon: "truck-pickup" },
      { name: "Fuel", icon: "oil-can" },
      { name: "Repairs", icon: "cog" },
      { name: "Tire", icon: "ring" },
      { name: "Locksmith", icon: "key" }
    ];
    
    categories.forEach(category => {
      this.createServiceCategory(category);
    });

    // Add service providers
    const providers = [
      { 
        name: "Quick Fix Auto", 
        imageUrl: "https://images.unsplash.com/photo-1599256621730-535171e28e50?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80", 
        rating: 4.8, 
        distance: 0.8, 
        eta: 10, 
        latitude: 37.7749, 
        longitude: -122.4194, 
        phoneNumber: "555-123-4567", 
        address: "123 Fix St, San Francisco, CA" 
      },
      { 
        name: "Road Heroes", 
        imageUrl: "https://images.unsplash.com/photo-1666919643134-d97687c1826c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80", 
        rating: 4.6, 
        distance: 1.2, 
        eta: 15, 
        latitude: 37.7739, 
        longitude: -122.4312, 
        phoneNumber: "555-987-6543", 
        address: "456 Hero Ave, San Francisco, CA" 
      },
      { 
        name: "City Towing", 
        imageUrl: "https://images.unsplash.com/photo-1541800658-33f2082351c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80", 
        rating: 4.5, 
        distance: 2.0, 
        eta: 20, 
        latitude: 37.7833, 
        longitude: -122.4167, 
        phoneNumber: "555-555-5555", 
        address: "789 Tow Blvd, San Francisco, CA" 
      }
    ];
    
    providers.forEach(provider => {
      this.createServiceProvider(provider);
    });

    // Link providers to service categories
    const providerServices = [
      { providerId: 1, categoryId: 1 }, // Quick Fix Auto - Battery
      { providerId: 1, categoryId: 2 }, // Quick Fix Auto - Towing
      { providerId: 1, categoryId: 4 }, // Quick Fix Auto - Repairs
      { providerId: 2, categoryId: 2 }, // Road Heroes - Towing
      { providerId: 2, categoryId: 3 }, // Road Heroes - Fuel
      { providerId: 2, categoryId: 5 }, // Road Heroes - Tire
      { providerId: 3, categoryId: 2 }, // City Towing - Towing
      { providerId: 3, categoryId: 3 }  // City Towing - Fuel
    ];
    
    providerServices.forEach(service => {
      this.createProviderService(service);
    });
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userIdCounter++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Service category operations
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return Array.from(this.serviceCategories.values());
  }

  async getServiceCategory(id: number): Promise<ServiceCategory | undefined> {
    return this.serviceCategories.get(id);
  }

  async createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory> {
    const id = this.categoryIdCounter++;
    const newCategory: ServiceCategory = { ...category, id };
    this.serviceCategories.set(id, newCategory);
    return newCategory;
  }

  // Service provider operations
  async getServiceProviders(): Promise<ServiceProvider[]> {
    return Array.from(this.serviceProviders.values());
  }

  async getServiceProvider(id: number): Promise<ServiceProvider | undefined> {
    return this.serviceProviders.get(id);
  }

  async getNearbyServiceProviders(latitude: number, longitude: number, categoryId?: number): Promise<ServiceProvider[]> {
    let providers = Array.from(this.serviceProviders.values());
    
    if (categoryId) {
      // Get provider IDs for the specified category
      const providerIds = await this.getProvidersForCategory(categoryId);
      providers = providers.filter(provider => providerIds.includes(provider.id));
    }
    
    // Sort by distance - in a real app, we would calculate the actual distance based on lat/long
    // For this mock, we'll just use the pre-set distance field
    return providers.sort((a, b) => a.distance - b.distance);
  }

  async createServiceProvider(provider: InsertServiceProvider): Promise<ServiceProvider> {
    const id = this.providerIdCounter++;
    
    // Ensure all fields are correctly typed with null values where appropriate
    const newProvider: ServiceProvider = { 
      ...provider, 
      id,
      phoneNumber: provider.phoneNumber ?? null,
      imageUrl: provider.imageUrl ?? null,
      address: provider.address ?? null
    };
    
    this.serviceProviders.set(id, newProvider);
    return newProvider;
  }

  // Provider services operations
  async getProviderServices(providerId: number): Promise<ProviderService[]> {
    return Array.from(this.providerServices.values()).filter(
      service => service.providerId === providerId
    );
  }

  async getProvidersForCategory(categoryId: number): Promise<number[]> {
    return Array.from(this.providerServices.values())
      .filter(service => service.categoryId === categoryId)
      .map(service => service.providerId);
  }

  async createProviderService(providerService: InsertProviderService): Promise<ProviderService> {
    const id = this.providerServiceIdCounter++;
    const newProviderService: ProviderService = { ...providerService, id };
    this.providerServices.set(id, newProviderService);
    return newProviderService;
  }

  // Booking operations
  async getBookings(userId: number): Promise<Booking[]> {
    return Array.from(this.bookings.values())
      .filter(booking => booking.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const id = this.bookingIdCounter++;
    const newBooking: Booking = { 
      ...booking, 
      id, 
      createdAt: new Date(),
      address: booking.address ?? null,
      price: booking.price ?? null,
      description: booking.description ?? null
    };
    this.bookings.set(id, newBooking);
    return newBooking;
  }

  async updateBookingStatus(id: number, status: string): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;
    
    const updatedBooking: Booking = { ...booking, status };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }

  // Chat operations
  async getChatMessages(userId: number): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.userId === userId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = this.chatMessageIdCounter++;
    const newMessage: ChatMessage = { 
      ...message, 
      id, 
      createdAt: new Date()
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Service category operations
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return await db.select().from(serviceCategories);
  }

  async getServiceCategory(id: number): Promise<ServiceCategory | undefined> {
    const [category] = await db.select().from(serviceCategories).where(eq(serviceCategories.id, id));
    return category || undefined;
  }

  async createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory> {
    const [newCategory] = await db.insert(serviceCategories).values(category).returning();
    return newCategory;
  }

  // Service provider operations
  async getServiceProviders(): Promise<ServiceProvider[]> {
    return await db.select().from(serviceProviders);
  }

  async getServiceProvider(id: number): Promise<ServiceProvider | undefined> {
    const [provider] = await db.select().from(serviceProviders).where(eq(serviceProviders.id, id));
    return provider || undefined;
  }

  async getNearbyServiceProviders(latitude: number, longitude: number, categoryId?: number): Promise<ServiceProvider[]> {
    let providers = await db.select().from(serviceProviders);
    
    if (categoryId) {
      // Get provider IDs for the specified category
      const providerIds = await this.getProvidersForCategory(categoryId);
      providers = providers.filter(provider => providerIds.includes(provider.id));
    }
    
    // Sort by distance - in a real app, we would calculate the actual distance based on lat/long
    // For this mock, we'll just use the pre-set distance field
    return providers.sort((a, b) => a.distance - b.distance);
  }

  async createServiceProvider(provider: InsertServiceProvider): Promise<ServiceProvider> {
    const [newProvider] = await db.insert(serviceProviders).values(provider).returning();
    return newProvider;
  }

  // Provider services operations
  async getProviderServices(providerId: number): Promise<ProviderService[]> {
    return await db
      .select()
      .from(providerServices)
      .where(eq(providerServices.providerId, providerId));
  }

  async getProvidersForCategory(categoryId: number): Promise<number[]> {
    const results = await db
      .select({ providerId: providerServices.providerId })
      .from(providerServices)
      .where(eq(providerServices.categoryId, categoryId));
      
    return results.map(r => r.providerId);
  }

  async createProviderService(providerService: InsertProviderService): Promise<ProviderService> {
    const [newProviderService] = await db.insert(providerServices).values(providerService).returning();
    return newProviderService;
  }

  // Booking operations
  async getBookings(userId: number): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.userId, userId))
      .orderBy(desc(bookings.createdAt));
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db
      .insert(bookings)
      .values({ ...booking, createdAt: new Date() })
      .returning();
    return newBooking;
  }

  async updateBookingStatus(id: number, status: string): Promise<Booking | undefined> {
    const [updatedBooking] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return updatedBooking;
  }

  // Chat operations
  async getChatMessages(userId: number): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.userId, userId))
      .orderBy(asc(chatMessages.createdAt));
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [newMessage] = await db
      .insert(chatMessages)
      .values({ ...message, createdAt: new Date() })
      .returning();
    return newMessage;
  }
}

// Initialize the database and seed data if needed
export const initializeDatabase = async () => {
  // Check if categories exist
  const existingCategories = await db.select().from(serviceCategories);
  
  // If no categories, seed with initial data
  if (existingCategories.length === 0) {
    const categories = [
      { name: "Battery", icon: "car-battery" },
      { name: "Towing", icon: "truck-pickup" },
      { name: "Fuel", icon: "oil-can" },
      { name: "Repairs", icon: "cog" },
      { name: "Tire", icon: "ring" },
      { name: "Locksmith", icon: "key" }
    ];
    
    for (const category of categories) {
      await db.insert(serviceCategories).values(category);
    }
    
    // Add service providers
    const providers = [
      { 
        name: "Quick Fix Auto", 
        imageUrl: "https://images.unsplash.com/photo-1599256621730-535171e28e50?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80", 
        rating: 4.8, 
        distance: 0.8, 
        eta: 10, 
        latitude: 37.7749, 
        longitude: -122.4194, 
        phoneNumber: "555-123-4567", 
        address: "123 Fix St, San Francisco, CA" 
      },
      { 
        name: "Road Heroes", 
        imageUrl: "https://images.unsplash.com/photo-1666919643134-d97687c1826c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80", 
        rating: 4.6, 
        distance: 1.2, 
        eta: 15, 
        latitude: 37.7739, 
        longitude: -122.4312, 
        phoneNumber: "555-987-6543", 
        address: "456 Hero Ave, San Francisco, CA" 
      },
      { 
        name: "City Towing", 
        imageUrl: "https://images.unsplash.com/photo-1541800658-33f2082351c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80", 
        rating: 4.5, 
        distance: 2.0, 
        eta: 20, 
        latitude: 37.7833, 
        longitude: -122.4167, 
        phoneNumber: "555-555-5555", 
        address: "789 Tow Blvd, San Francisco, CA" 
      }
    ];
    
    // Insert providers and save their IDs
    const providerIds = [];
    for (const provider of providers) {
      const [newProvider] = await db.insert(serviceProviders).values(provider).returning({ id: serviceProviders.id });
      providerIds.push(newProvider.id);
    }
    
    // Link providers to service categories
    const providerServicesList = [
      { providerId: providerIds[0], categoryId: 1 }, // Quick Fix Auto - Battery
      { providerId: providerIds[0], categoryId: 2 }, // Quick Fix Auto - Towing
      { providerId: providerIds[0], categoryId: 4 }, // Quick Fix Auto - Repairs
      { providerId: providerIds[1], categoryId: 2 }, // Road Heroes - Towing
      { providerId: providerIds[1], categoryId: 3 }, // Road Heroes - Fuel
      { providerId: providerIds[1], categoryId: 5 }, // Road Heroes - Tire
      { providerId: providerIds[2], categoryId: 2 }, // City Towing - Towing
      { providerId: providerIds[2], categoryId: 3 }  // City Towing - Fuel
    ];
    
    for (const service of providerServicesList) {
      await db.insert(providerServices).values({
        providerId: service.providerId,
        categoryId: service.categoryId
      });
    }
  }
};

// Export the database storage instance
export const storage = new DatabaseStorage();
