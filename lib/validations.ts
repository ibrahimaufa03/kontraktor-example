import { z } from "zod";
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().optional(),
  service: z.string().min(1, "Choose a service."),
  details: z.string().trim().min(20, "Describe your project in at least 20 characters.").max(1500, "Keep it under 1,500 characters."),
});
export type InquiryInput = z.infer<typeof inquirySchema>;
