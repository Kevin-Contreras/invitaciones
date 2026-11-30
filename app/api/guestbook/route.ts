import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { guestbookSchema } from "@/lib/validators";
import { sanitizeName, sanitizeMessage } from "@/lib/sanitize";

interface GuestbookEntry {
  timestamp: string;
  name: string;
  message: string;
}

const defaultEntries: GuestbookEntry[] = [
  {
    "timestamp": "2026-11-20T10:00:00.000Z",
    "name": "Familia Morales",
    "message": "¡Muchas felicidades en tus XV años, hermosa Valeria! Que Dios colme tu vida de bendiciones, salud y muchos éxitos."
  },
  {
    "timestamp": "2026-11-22T14:30:00.000Z",
    "name": "Andrea y Carlos",
    "message": "¡Qué emoción verte cumplir tus 15 primaveras! Te deseamos una noche mágica e inolvidable. ¡A disfrutar al máximo!"
  }
];

let memoryEntries: GuestbookEntry[] = [...defaultEntries];

async function getGuestbookFilePath(): Promise<string> {
  const localPath = path.join(process.cwd(), "data", "guestbook.json");
  try {
    await fs.access(localPath);
    return localPath;
  } catch {
    return path.join("/tmp", "guestbook.json");
  }
}

async function loadEntries(): Promise<GuestbookEntry[]> {
  try {
    const filePath = await getGuestbookFilePath();
    const content = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to memory
  }
  return memoryEntries;
}

export async function GET() {
  try {
    const entries = await loadEntries();
    return NextResponse.json({
      success: true,
      message: "Berhasil",
      data: {
        entries,
        total: entries.length,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Error al cargar mensajes",
        error: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.json();

    const parsed = guestbookSchema.safeParse({
      name: sanitizeName(rawBody.name || ""),
      message: sanitizeMessage(rawBody.message || ""),
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Datos no válidos",
          error: "VALIDATION_ERROR",
        },
        { status: 400 }
      );
    }

    const newEntry: GuestbookEntry = {
      timestamp: new Date().toISOString(),
      name: parsed.data.name,
      message: parsed.data.message,
    };

    memoryEntries.unshift(newEntry);

    try {
      const filePath = await getGuestbookFilePath();
      let entries: GuestbookEntry[] = [];
      try {
        const content = await fs.readFile(filePath, "utf-8");
        entries = JSON.parse(content);
      } catch {
        entries = [...memoryEntries];
      }
      entries.unshift(newEntry);
      await fs.writeFile(filePath, JSON.stringify(entries, null, 2), "utf-8");
    } catch {
      // Memory fallback
    }

    // Forward to Apps Script if configured
    const appsScriptUrl =
      process.env.APPS_SCRIPT_URL || process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    if (appsScriptUrl) {
      try {
        fetch(appsScriptUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({
            action: "guestbook",
            userAgent: rawBody.userAgent || "unknown",
            ...newEntry,
          }),
        }).catch(() => {});
      } catch {
        // Silently continue
      }
    }

    return NextResponse.json({
      success: true,
      message: "¡Mensaje publicado con éxito!",
      data: {},
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Error al publicar mensaje",
        error: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}
