import { z } from 'zod';

export const bookingSchema = z.object({
  tourId: z.string().min(1, 'Tour is required'),
  requestedDate: z.string().min(1, 'Date is required'),
  numberOfPeople: z.coerce.number().min(1, 'At least 1 person required').max(20, 'Maximum 20 people'),

  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(8, 'Valid phone number is required'),
  country: z.string().min(2, 'Country is required'),

  specialRequests: z.string().optional(),
  dietaryRestrictions: z.string().optional(),

  agreedToTerms: z.boolean().refine((val) => val === true, 'You must agree to terms'),
  agreedToCancellation: z.boolean().refine((val) => val === true, 'You must agree to cancellation policy'),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
