import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100, "Name must be under 100 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number (digits only)"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
  service: z.string().trim().min(2, "Please select a service"),
  message: z
    .string()
    .trim()
    .max(1500, "Message must be under 1500 characters")
    .optional()
    .or(z.literal("")),
  // Honeypot field — bots often fill hidden fields named "website"
  website: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
