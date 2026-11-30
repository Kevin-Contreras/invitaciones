import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { rsvpSchema } from "@/lib/validators";
import { sanitizeName, sanitizeMessage } from "@/lib/sanitize";

// In-memory store fallback for serverless environments
let memoryRsvps: Array<{
  timestamp: string;
  name: string;
  attendance: string;
  guestCount: number;
  message: string;
  userAgent: string;
}> = [];

async function getRsvpFilePath(): Promise<string> {
  const localPath = path.join(process.cwd(), "data", "rsvps.json");
  try {
    await fs.access(localPath);
    return localPath;
  } catch {
    return path.join("/tmp", "rsvps.json");
  }
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.json();

    const parsed = rsvpSchema.safeParse({
      name: sanitizeName(rawBody.name || ""),
      attendance: rawBody.attendance,
      guestCount: Number(rawBody.guestCount) || 1,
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

    const newEntry = {
      timestamp: new Date().toISOString(),
      name: parsed.data.name,
      attendance: parsed.data.attendance,
      guestCount: parsed.data.guestCount,
      message: parsed.data.message || "",
      userAgent: rawBody.userAgent || "unknown",
    };

    memoryRsvps.push(newEntry);

    // Persist to file if possible
    try {
      const filePath = await getRsvpFilePath();
      let entries = [];
      try {
        const fileContent = await fs.readFile(filePath, "utf-8");
        entries = JSON.parse(fileContent);
      } catch {
        entries = [...memoryRsvps];
      }
      entries.push(newEntry);
      await fs.writeFile(filePath, JSON.stringify(entries, null, 2), "utf-8");
    } catch {
      // In read-only serverless environment, memory store is kept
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
            action: "rsvp",
            ...newEntry,
          }),
        }).catch(() => {});
      } catch {
        // Silently continue
      }
    }

    return NextResponse.json({
      success: true,
      message: "¡Confirmación registrada con éxito!",
      data: {},
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Error al procesar la confirmación",
        error: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const filePath = await getRsvpFilePath();
    let entries = [];
    try {
      const fileContent = await fs.readFile(filePath, "utf-8");
      entries = JSON.parse(fileContent);
    } catch {
      entries = memoryRsvps;
    }
    return NextResponse.json({
      success: true,
      data: { entries, total: entries.length },
    });
  } catch {
    return NextResponse.json({
      success: true,
      data: { entries: memoryRsvps, total: memoryRsvps.length },
    });
  }
}
