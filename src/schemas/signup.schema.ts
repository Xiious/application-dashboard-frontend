import { z } from "zod";

export const signupSchema = z
  .object({
    firstname: z
      .string()
      .optional()
      .transform((val) => (val === "" ? undefined : val)),
    lastname: z
      .string()
      .optional()
      .transform((val) => (val === "" ? undefined : val)),
    email: z
      .string()
      .min(1, "L'email est requis")
      .email("Format d'email invalide"),
    password: z
      .string()
      .min(1, "Le mot de passe est requis")
      .min(8, "Le mot de passe doit faire au moins 8 caractères")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        "Le mot de passe doit avoir au moins une majuscule, une minuscule, un nombre et un caractère spécial",
      ),
    confirmPassword: z.string().min(1, "La confirmation est requise"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;
