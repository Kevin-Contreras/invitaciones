"use client";

import type {
  GuestbookApiResponse,
  RsvpApiResponse,
  GuestbookSubmitResponse,
} from "@/types/api";
import type { RsvpPayload, GuestbookPayload } from "@/types/invitation";
import { sanitizeName, sanitizeMessage } from "@/lib/sanitize";

export async function submitRsvp(
  payload: RsvpPayload
): Promise<RsvpApiResponse> {
  const sanitized = {
    name: sanitizeName(payload.name),
    attendance: payload.attendance,
    guestCount: payload.guestCount,
    message: sanitizeMessage(payload.message),
    userAgent:
      typeof navigator !== "undefined"
        ? navigator.userAgent.slice(0, 200)
        : "unknown",
  };

  const response = await fetch("/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sanitized),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `Error ${response.status}: No se pudo procesar la confirmación.`
    );
  }

  const data: RsvpApiResponse = await response.json();
  return data;
}

export async function submitGuestbook(
  payload: GuestbookPayload
): Promise<GuestbookSubmitResponse> {
  const sanitized = {
    name: sanitizeName(payload.name),
    message: sanitizeMessage(payload.message),
    userAgent:
      typeof navigator !== "undefined"
        ? navigator.userAgent.slice(0, 200)
        : "unknown",
  };

  const response = await fetch("/api/guestbook", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sanitized),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `Error ${response.status}: No se pudo publicar el mensaje.`
    );
  }

  const data: GuestbookSubmitResponse = await response.json();
  return data;
}

export async function fetchGuestbook(): Promise<GuestbookApiResponse> {
  const response = await fetch("/api/guestbook", {
    method: "GET",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: No se pudieron cargar los mensajes`);
  }

  const data: GuestbookApiResponse = await response.json();
  return data;
}
