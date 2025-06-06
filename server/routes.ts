import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContactSubmission(validatedData);
      
      res.json({ 
        success: true, 
        message: "Ви благодариме! Вашата порака е успешно испратена. Ќе ви одговориме наскоро.",
        id: contact.id 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Ве молиме пополнете ги сите задолжителни полиња правилно.",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Настана грешка при испраќањето. Ве молиме обидете се повторно." 
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
