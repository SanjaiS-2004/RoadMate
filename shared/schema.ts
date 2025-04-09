import { pgTable, text, serial, integer, boolean, timestamp, doublePrecision, primaryKey } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// User schema
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  phoneNumber: text("phone_number").notNull(),
  fullName: text("full_name").notNull()
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  phoneNumber: true,
  fullName: true,
});

// Service category schema
export const serviceCategories = pgTable("service_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
});

export const insertServiceCategorySchema = createInsertSchema(serviceCategories).pick({
  name: true,
  icon: true,
});

// Service provider schema
export const serviceProviders = pgTable("service_providers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  imageUrl: text("image_url"),
  rating: doublePrecision("rating").notNull(),
  distance: doublePrecision("distance").notNull(),
  eta: integer("eta").notNull(), // In minutes
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  phoneNumber: text("phone_number"),
  address: text("address"),
});

export const insertServiceProviderSchema = createInsertSchema(serviceProviders).pick({
  name: true,
  imageUrl: true,
  rating: true,
  distance: true,
  eta: true,
  latitude: true,
  longitude: true,
  phoneNumber: true,
  address: true,
});

// Provider services schema - many-to-many relationship
export const providerServices = pgTable("provider_services", {
  id: serial("id").primaryKey(),
  providerId: integer("provider_id").notNull().references(() => serviceProviders.id),
  categoryId: integer("category_id").notNull().references(() => serviceCategories.id),
});

export const insertProviderServiceSchema = createInsertSchema(providerServices).pick({
  providerId: true,
  categoryId: true,
});

// Service booking schema
export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  providerId: integer("provider_id").notNull().references(() => serviceProviders.id),
  categoryId: integer("category_id").notNull().references(() => serviceCategories.id),
  status: text("status").notNull(), // pending, active, completed, cancelled
  price: doublePrecision("price"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  address: text("address"),
});

export const insertBookingSchema = createInsertSchema(bookings).pick({
  userId: true,
  providerId: true,
  categoryId: true,
  status: true,
  price: true,
  description: true,
  latitude: true,
  longitude: true,
  address: true,
});

// Chatbot messages schema
export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  isUserMessage: boolean("is_user_message").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).pick({
  userId: true,
  isUserMessage: true,
  content: true,
});

// Define relations
export const usersRelations = relations(users, ({ many }) => ({
  bookings: many(bookings),
  chatMessages: many(chatMessages),
}));

export const serviceCategoriesRelations = relations(serviceCategories, ({ many }) => ({
  providerServices: many(providerServices),
  bookings: many(bookings),
}));

export const serviceProvidersRelations = relations(serviceProviders, ({ many }) => ({
  providerServices: many(providerServices),
  bookings: many(bookings),
}));

export const providerServicesRelations = relations(providerServices, ({ one }) => ({
  provider: one(serviceProviders, {
    fields: [providerServices.providerId],
    references: [serviceProviders.id],
  }),
  category: one(serviceCategories, {
    fields: [providerServices.categoryId],
    references: [serviceCategories.id],
  }),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
  provider: one(serviceProviders, {
    fields: [bookings.providerId],
    references: [serviceProviders.id],
  }),
  category: one(serviceCategories, {
    fields: [bookings.categoryId],
    references: [serviceCategories.id],
  }),
}));

export const chatMessagesRelations = relations(chatMessages, ({ one }) => ({
  user: one(users, {
    fields: [chatMessages.userId],
    references: [users.id],
  }),
}));

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type InsertServiceCategory = z.infer<typeof insertServiceCategorySchema>;

export type ServiceProvider = typeof serviceProviders.$inferSelect;
export type InsertServiceProvider = z.infer<typeof insertServiceProviderSchema>;

export type ProviderService = typeof providerServices.$inferSelect;
export type InsertProviderService = z.infer<typeof insertProviderServiceSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
