import { z } from "zod";

export const SubscriptionSchema = z.object({
  id: z.string().uuid(),
  service: z.string().min(1),
  price: z.number().nonnegative(),
  currency: z.string().default("USD"),
  billingCycle: z.enum(["monthly","quarterly","yearly"]),
  startDate: z.string(),
  nextRenewalDate: z.string().nullable(),
});

export type Subscription = z.infer<typeof SubscriptionSchema>;
