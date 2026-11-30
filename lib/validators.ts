import { z } from "zod";
import {
  MAX_NAME_LENGTH,
  MAX_MESSAGE_LENGTH,
  MIN_GUEST_COUNT,
  MAX_GUEST_COUNT,
} from "@/lib/constants";

export const rsvpSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(MAX_NAME_LENGTH, `El nombre no puede exceder ${MAX_NAME_LENGTH} caracteres`)
    .regex(/^[a-zA-Z\s\u00C0-\u024F\u1E00-\u1EFF'-]+$/, "Ingresa un nombre válido"),
  attendance: z.enum(["attending", "not_attending", "maybe"], {
    errorMap: () => ({ message: "Selecciona tu asistencia" }),
  }),
  guestCount: z
    .number()
    .int()
    .min(MIN_GUEST_COUNT, `Mínimo ${MIN_GUEST_COUNT} invitado`)
    .max(MAX_GUEST_COUNT, `Máximo ${MAX_GUEST_COUNT} invitados`),
  message: z
    .string()
    .max(MAX_MESSAGE_LENGTH, `El mensaje no puede exceder ${MAX_MESSAGE_LENGTH} caracteres`)
    .optional()
    .default(""),
});

export const guestbookSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(MAX_NAME_LENGTH, `El nombre no puede exceder ${MAX_NAME_LENGTH} caracteres`)
    .regex(/^[a-zA-Z\s\u00C0-\u024F\u1E00-\u1EFF'-]+$/, "Ingresa un nombre válido"),
  message: z
    .string()
    .min(5, "El mensaje debe tener al menos 5 caracteres")
    .max(MAX_MESSAGE_LENGTH, `El mensaje no puede exceder ${MAX_MESSAGE_LENGTH} caracteres`),
});

export type RsvpFormValues = z.infer<typeof rsvpSchema>;
export type GuestbookFormValues = z.infer<typeof guestbookSchema>;
