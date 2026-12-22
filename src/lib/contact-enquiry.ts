import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().min(1, "Please enter your phone number.").max(30)
    .regex(/^\+?[0-9 ()-]+$/, "Please enter a valid phone number.")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Please enter a valid phone number."),
  service: z.enum(["Music Promotion", "Artist Management", "Events Management", "Stage Management", "Tours & Travel", "Commercial Cleaning", "Garment Design & Branding", "Product Promotion", "Buy Music"]),
  message: z.string().trim().min(1, "Please enter your message.").max(2000),
});