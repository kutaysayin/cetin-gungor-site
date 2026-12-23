/* Admin Etkinlik guncelleme/silme — PUT/DELETE /api/admin/events/[id] */
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod/v4";
import { trGirdiden } from "@/lib/utils";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });
    }

    const { id } = await params;
    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        registrations: {
          include: {
            user: {
              select: { id: true, name: true, email: true, companyName: true },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!event) {
      return NextResponse.json({ error: "Etkinlik bulunamadı" }, { status: 404 });
    }

    return NextResponse.json({ event });
  } catch (error) {
    console.error("Etkinlik getirme hatası:", error);
    return NextResponse.json({ error: "Sunucu hatası oluştu" }, { status: 500 });
  }
}

const eventUpdateSchema = z.object({
  title: z.string().min(1, "Başlık gereklidir"),
  slug: z.string().min(1, "Slug gereklidir"),
  description: z.string().min(1, "Açıklama gereklidir"),
  date: z.string().min(1, "Tarih gereklidir"),
  endDate: z.string().optional(),
  location: z.string().optional(),
  image: z.string().optional(),
  capacity: z.number().int().positive().optional(),
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const parsed = eventUpdateSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Geçersiz veri";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { title, slug, description, date, endDate, location, image, capacity } = parsed.data;

    // Slug benzersizlik kontrolu (kendi id'si haric)
    const existingSlug = await prisma.event.findUnique({ where: { slug } });
    if (existingSlug && existingSlug.id !== id) {
      return NextResponse.json({ error: "Bu slug zaten kullanılıyor" }, { status: 409 });
    }

    const event = await prisma.event.update({
      where: { id },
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

    return NextResponse.json({ success: true, event });
  } catch (error) {
    console.error("Etkinlik güncelleme hatası:", error);
    return NextResponse.json(
      { error: "Sunucu hatası oluştu" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });
    }

    const { id } = await params;

    // Once kayitlari sil, sonra etkinligi
    await prisma.eventRegistration.deleteMany({ where: { eventId: id } });
    await prisma.event.delete({ where: { id } });

    return NextResponse.json({ success: true, message: "Etkinlik başarıyla silindi" });
  } catch (error) {
    console.error("Etkinlik silme hatası:", error);
    return NextResponse.json(
      { error: "Sunucu hatası oluştu" },
      { status: 500 }
    );
  }
}
