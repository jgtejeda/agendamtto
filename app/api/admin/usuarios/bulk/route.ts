import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

// POST /api/admin/usuarios/bulk
export async function POST(req: NextRequest) {
  try {
    const { data } = await req.json();
    if (!data) return NextResponse.json({ error: 'No hay datos' }, { status: 400 });

    const lines = data.split('\n').filter((l: string) => l.trim() !== '');
    const results = [];

    for (const line of lines) {
      const [correo, nombre] = line.split(',').map((s: string) => s.trim());
      if (!correo || !nombre) continue;

      const token = crypto.randomUUID();
      const user = await prisma.usuario.upsert({
        where: { correo },
        update: { nombre },
        create: { correo, nombre, token }
      });
      results.push(user);
    }

    return NextResponse.json({ message: `${results.length} usuarios procesados`, count: results.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
