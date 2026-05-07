import { z } from 'zod';

export const createDepartureSchema = z.object({
  body: z.object({
    departureDate: z.string().datetime(),
    minParticipants: z.number().int().positive(),
    maxParticipants: z.number().int().positive(),
    status: z.enum(["draft", 'open', 'confirmed', 'full', 'cancelled']).optional(),
  }),
  params: z.object({
    tripId: z.string().uuid(),
  }),
});

export const updateDepartureSchema = z.object({
  body: z.object({
    departureDate: z.string().datetime().optional(),
    minParticipants: z.number().int().positive().optional(),
    maxParticipants: z.number().int().positive().optional(),
    status: z.enum(["draft",'open', 'confirmed', 'full', 'cancelled']).optional(),
  }),
  params: z.object({
    departureId: z.string().uuid(),
  }),
});

export const joinDepartureSchema = z.object({
  params: z.object({
    departureId: z.string().uuid(),
  }),
});
