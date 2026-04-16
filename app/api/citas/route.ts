import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendConfirmationMail } from '@/lib/mail';

// GET /api/citas?day=Lunes+20
export async function GET(req: NextRequest) {
  const day = req.nextUrl.searchParams.get('day');
  const where = day ? { fecha: day } : {};
  const citas = await prisma.cita.findMany({
    where,
    include: { usuario: true },
    orderBy: [{ fecha: 'asc' }, { hora: 'asc' }],
  });
  return NextResponse.json(citas);
}

// POST /api/citas → El usuario agenda una cita
// Body: { token, citaId }
export async function POST(req: NextRequest) {
  const { token, citaId } = await req.json();

  if (!token || !citaId) {
    return NextResponse.json({ error: 'Datos incompletos' }, { status: 400 });
  }

  const usuario = await prisma.usuario.findUnique({
    where: { token },
    include: { citas: true },
  });

  if (!usuario) {
    return NextResponse.json({ error: 'Token inválido' }, { status: 404 });
  }

  if (usuario.estatus === 'AGENDADO') {
    return NextResponse.json({ error: 'Ya tienes una cita agendada' }, { status: 409 });
  }

  const cita = await prisma.cita.findUnique({ where: { id: citaId } });

  if (!cita || cita.ocupada) {
    return NextResponse.json({ error: 'Horario no disponible' }, { status: 409 });
  }

  // Atomic update: marca cita como ocupada y vincula al usuario
  const [updatedCita, updatedUsuario] = await prisma.$transaction([
    prisma.cita.update({
      where: { id: citaId },
      data: { ocupada: true, usuarioId: usuario.id },
    }),
    prisma.usuario.update({
      where: { id: usuario.id },
      data: { estatus: 'AGENDADO' },
    }),
  ]);

  // Enviar correo de confirmación (background)
  try {
    await sendConfirmationMail(usuario.correo, usuario.nombre, updatedCita.fecha, updatedCita.hora);
  } catch (error) {
    console.error('Error enviando correo:', error);
  }

  return NextResponse.json({ cita: updatedCita, usuario: updatedUsuario });
}
