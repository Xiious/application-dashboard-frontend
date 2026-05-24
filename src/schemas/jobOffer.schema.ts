import { z } from "zod";

export const jobOfferSchema = z.object({
  userInput: z
    .string()
    .max(6000, "trop de caractères")
    .min(50, "50 caractères minimum"),
});

export type JobOfferData = z.infer<typeof jobOfferSchema>;

export const jobOfferReviewSchema = z.object({
  source_link: z.string().optional(),
  title: z.string().min(1, "Le titre est obligatoire"),
  description: z.string().optional(),
  contractType: z.string().optional(),
  location: z.string().optional(),
  technologies: z.string().optional(),
  salary: z.string().optional(),
});

export type JobOfferReviewData = z.infer<typeof jobOfferReviewSchema>;
