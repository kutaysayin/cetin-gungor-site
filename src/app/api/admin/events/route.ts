/* Admin Etkinlik olusturma — POST /api/admin/events */
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod/v4";
import { trGirdiden } from "@/lib/utils";

const eventCreateSchema = z.object({
  title: z.string().min(1, "Başlık gereklidir"),
  slug: z.string().min(1, "Slug gereklidir"),
  description: z.string().min(1, "Açıklama gereklidir"),
  date: z.string().min(1, "Tarih gereklidir"),
  endDate: z.string().optional(),
  location: z.string().optional(),
  image: z.string().optional(),
  capacity: z.number().int().positive().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = eventCreateSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Geçersiz veri";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { title, slug, description, date, endDate, location, image, capacity } = parsed.data;

    // Slug benzersizlik kontrolu
    const existing = await prisma.event.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "Bu slug zaten kullanılıyor" }, { status: 409 });
    }

    const event = await prisma.event.create({
      data: {
        title,
        slug,
        description,
        date: trGirdiden(date),
        endDate: endDate ? trGirdiden(endDate) : null,
        location: location || null,
        image: image || null,
        capacity: capacity ?? null,
      },
    });

    return NextResponse.json({ success: true, event }, { status: 201 });
  } catch (error) {
    console.error("Etkinlik oluşturma hatası:", error);
    return NextResponse.json(
      { error: "Sunucu hatası oluştu" },
      { status: 500 }
    );
  }
}
