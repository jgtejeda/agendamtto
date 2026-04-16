import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// DELETE /api/admin/usuarios/[id]
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id)) return NextResponse.json({ error: 'ID inválido' }, { status: 400 });

  try {
    // 1. Libera la cita vinculada (si existe) para que el horario vuelva a estar disponible
    await prisma.cita.updateMany({
      where: { usuarioId: id },
      data: {
        ocupada: false,
        usuarioId: null
      }
    });

    // 2. Elimina al usuario
    await prisma.usuario.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Usuario eliminado exitosamente' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Error al eliminar usuario' }, { status: 500 });
  }
}
