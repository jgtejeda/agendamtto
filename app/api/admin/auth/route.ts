import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

// POST /api/admin/auth
export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Credenciales hardcoded por petición del usuario
    if (email === "jgtejeda@guanajuato.gob.mx" && password === "Hol@9753") {
      // Establecer cookie de sesión (simple para este caso)
      // En un entorno de producción real, esto debería ser un JWT firmado
      cookies().set("admin_session", "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24, // 1 día
        path: "/",
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}

// DELETE /api/admin/auth (Logout)
export async function DELETE() {
  cookies().delete("admin_session");
  return NextResponse.json({ success: true });
}
