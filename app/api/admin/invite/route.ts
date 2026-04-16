import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendInvitationMail } from '@/lib/mail';

// POST /api/admin/invite
// Body: { userId } o { all: true }
export async function POST(req: NextRequest) {
  try {
    const { userId, all } = await req.json();

    if (all) {
      const pendingUsers = await prisma.usuario.findMany({
        where: { estatus: 'PENDIENTE' }
      });

      for (const user of pendingUsers) {
        await sendInvitationMail(user.correo, user.nombre, user.token);
      }
      return NextResponse.json({ message: `${pendingUsers.length} invitaciones enviadas` });
    }

    const user = await prisma.usuario.findUnique({ where: { id: userId } });
    if (!user) return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });

    await sendInvitationMail(user.correo, user.nombre, user.token);
    return NextResponse.json({ message: 'Invitación enviada' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
