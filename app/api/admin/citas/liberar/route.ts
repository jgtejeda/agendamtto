import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/admin/citas/liberar
export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'Usuario ID requerido' }, { status: 400 });
    }

    // Buscar el usuario y su cita
    const usuario = await prisma.usuario.findUnique({
      where: { id: userId },
      include: { citas: true }
    });

    if (!usuario) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
    }

    const cita = usuario.citas[0];
    if (!cita) {
      return NextResponse.json({ error: 'El usuario no tiene una cita agendada' }, { status: 400 });
    }

    // Transacción para liberar cita y resetear estatus de usuario
    await prisma.$transaction([
      prisma.cita.update({
        where: { id: cita.id },
        data: {
          ocupada: false,
          usuarioId: null
        }
      }),
      prisma.usuario.update({
        where: { id: userId },
        data: {
          estatus: 'PENDIENTE'
        }
      })
    ]);

    return NextResponse.json({ message: 'Cita liberada exitosamente' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
