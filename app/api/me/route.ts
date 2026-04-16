import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/me?token=xxx → returns user info + cita
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token');
  if (!token) return NextResponse.json({ error: 'Token requerido' }, { status: 400 });

  const usuario = await prisma.usuario.findUnique({
    where: { token },
    include: { citas: true },
  });

  if (!usuario) return NextResponse.json({ error: 'No encontrado' }, { status: 404 });

  return NextResponse.json(usuario);
}
