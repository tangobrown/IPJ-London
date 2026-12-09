import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  phone: z.string().trim().min(1, 'Please enter your phone number.').max(40),
  company: z.string().trim().max(120).optional().default(''),
  enquiry: z.string().trim().max(5000).optional().default(''),
  // Honeypot — real users never fill this. Must be empty.
  website: z.string().max(0).optional().default(''),
})

export type ContactInput = z.infer<typeof contactSchema>

export const SUCCESS_MESSAGE = 'Thanks — we’ll be in touch shortly.'
