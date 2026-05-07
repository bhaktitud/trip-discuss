import { z } from 'zod';

export const payPaymentSchema = z.object({
  params: z.object({
    paymentId: z.string().uuid(),
  }),
});
