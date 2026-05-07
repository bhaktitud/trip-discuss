import { z } from 'zod';

export const createTripSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    minParticipants: z.number().int().positive(),
    maxParticipants: z.number().int().positive(),
    status: z.enum(['draft', 'open', 'confirmed', 'full', 'cancelled']).optional(),
  }),
  params: z.object({}),
});
