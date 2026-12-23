/* Proxy — portal ve admin route'larini korur, tanitim surumunde veri degisikligini engeller (Next.js 16) */
import { withAuth, type NextRequestWithAuth } from "next-auth/middleware";
import { NextResponse, type NextFetchEvent } from "next/server";
import { DEMO_MESAJI, demodaKapali } from "@/lib/demo";

const oturumGerekli = withAuth(
  function (req) {
    const token = req.nextauth.token;
    const isAdmin = req.nextUrl.pathname.startsWith("/admin");

    if (isAdmin && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/portal", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/giris",
    },
  }
);

export function proxy(req: NextRequestWithAuth, event: NextFetchEvent) {
  const yol = req.nextUrl.pathname;
  if (!yol.startsWith("/api/")) return oturumGerekli(req, event);

  if (demodaKapali(yol, req.method)) {
    // Admin ekranlari "error", sitedeki formlar "message" alanini gosteriyor
    return NextResponse.json(
      { success: false, error: DEMO_MESAJI, message: DEMO_MESAJI },
      { status: 403 }
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*", "/admin/:path*", "/api/:path*"],
};
