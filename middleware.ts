import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export function middleware(request: NextRequest) {
  const ip = getClientIp(request);
  const pathname = request.nextUrl.pathname;

  // Rate Limiting estricto para APIs (máximo 15 peticiones por minuto por IP)
  if (pathname.startsWith("/api/")) {
    const rateCheck = checkRateLimit(`api_${ip}`, {
      limit: 15,
      windowMs: 60 * 1000,
    });

    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: "TOO_MANY_REQUESTS",
          message: "Demasiadas peticiones. Por favor intenta de nuevo en un minuto.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
            "X-RateLimit-Limit": rateCheck.limit.toString(),
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": new Date(rateCheck.resetTime).toISOString(),
          },
        }
      );
    }
  }

  // Rate Limiting para tráfico general de páginas (máximo 120 peticiones por minuto por IP)
  const globalCheck = checkRateLimit(`global_${ip}`, {
    limit: 120,
    windowMs: 60 * 1000,
  });

  if (!globalCheck.success) {
    return new NextResponse("Demasiadas peticiones. Intenta más tarde.", {
      status: 429,
      headers: { "Retry-After": "60" },
    });
  }

  // Encabezados de seguridad adicionales (Security Headers)
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images|audio).*)",
  ],
};
