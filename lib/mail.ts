import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true, // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendConfirmationMail = async (email: string, nombre: string, fecha: string, hora: string) => {
  const mailOptions = {
    from: `"Oficina SECTURI" <${process.env.SMTP_USER}>`,
    to: email,
    subject: "✅ Cita Confirmada - Mantenimiento Preventivo",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; border: 1px solid #ddd; border-radius: 12px; padding: 20px;">
        <h2 style="color: #3b82f6;">¡Hola ${nombre}!</h2>
        <p>Tu cita de mantenimiento ha quedado agendada con éxito.</p>
        <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0;">📅 <b>Fecha:</b> ${fecha} de Abril</p>
          <p style="margin: 5px 0 0 0;">⏰ <b>Hora:</b> ${hora}</p>
        </div>
        <p style="font-size: 14px; color: #666;">Te esperamos puntualmente en la oficina.</p>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

export const sendInvitationMail = async (email: string, nombre: string, token: string) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}?token=${token}`;
  
  const mailOptions = {
    from: `"Oficina SECTURI" <${process.env.SMTP_USER}>`,
    to: email,
    subject: "📅 Agenda tu Mantenimiento Preventivo 2026",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; border: 1px solid #ddd; border-radius: 20px; padding: 30px; background-color: #ffffff;">
        <div style="text-align: center; margin-bottom: 25px;">
          <span style="background: #e0f2fe; color: #0369a1; padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: bold; text-transform: uppercase;">SECTURI • Soporte Técnico</span>
        </div>
        <h2 style="color: #1e293b; margin-top: 0;">¡Hola, ${nombre.split(' ')[0]}! 👋</h2>
        <p style="color: #475569; line-height: 1.6;">Es momento de programar el mantenimiento preventivo de tu equipo de cómputo para este periodo 2026.</p>
        <p style="color: #475569; line-height: 1.6;">Por favor, haz clic en el siguiente botón para elegir el día y la hora que mejor te convenga:</p>
        
        <div style="text-align: center; margin: 35px 0;">
          <a href="${url}" style="background: linear-gradient(to right, #06b6d4, #2563eb); color: white; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-weight: bold; box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);">
            Agendar mi Cita aquí
          </a>
        </div>
        
        <p style="color: #64748b; font-size: 13px; text-align: center; margin-top: 30px;">
          Este es un enlace único y personal. No lo compartas con nadie más.
        </p>
        <div style="border-top: 1px solid #f1f5f9; margin-top: 30px; padding-top: 20px; text-align: center; color: #94a3b8; font-size: 12px;">
          Gobierno del Estado de Guanajuato
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};
