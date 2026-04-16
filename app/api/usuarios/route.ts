import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/usuarios → lista todos los usuarios
export async function GET() {
  const usuarios = await prisma.usuario.findMany({
    include: {
      citas: true,
    },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(usuarios);
}

// POST /api/usuarios → crea un nuevo usuario
export async function POST(req: NextRequest) {
  const { nombre, correo } = await req.json();

  if (!nombre || !correo) {
    return NextResponse.json({ error: 'Nombre y correo son requeridos' }, { status: 400 });
  }

  // Genera un token único
  const token = crypto.randomUUID();

  try {
    const usuario = await prisma.usuario.create({
      data: { nombre, correo, token },
    });
    return NextResponse.json(usuario, { status: 201 });
  } catch (e: any) {
    if (e.code === 'P2002') {
      return NextResponse.json({ error: 'El correo ya está registrado' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
