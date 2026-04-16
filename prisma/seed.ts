const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const days = ["Lunes 20", "Martes 21", "Miércoles 22", "Jueves 23", "Viernes 24"];
  const times = ["10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30"];

  console.log("🌱 Iniciando siembra de horarios...");

  for (const day of days) {
    for (const time of times) {
      await prisma.cita.upsert({
        where: { fecha_hora: { fecha: day, hora: time } },
        update: {},
        create: {
          fecha: day,
          hora: time,
          ocupada: false,
        },
      });
    }
  }

  console.log("✅ Horarios creados satisfactoriamente.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
