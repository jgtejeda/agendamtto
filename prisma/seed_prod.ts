const { PrismaClient } = require('@prisma/client');
const crypto = require('crypto');
const prisma = new PrismaClient();

async function main() {
  const days = ["Lunes 20", "Martes 21", "Miércoles 22", "Jueves 23", "Viernes 24"];
  const times = ["10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30"];

  console.log("🌱 [1/2] Sembrando horarios...");
  for (const day of days) {
    for (const time of times) {
      await prisma.cita.upsert({
        where: { fecha_hora: { fecha: day, hora: time } },
        update: {},
        create: { fecha: day, hora: time, ocupada: false },
      });
    }
  }

  const usuarios = [
    { correo: "david.gonzalez@guanajuato.gob.mx", nombre: "DAVID CHARLIE GONZÁLEZ IBARRA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "INTENDENTE /A" },
    { correo: "bmartinez@guanajuato.gob.mx", nombre: "BRENDA BIBIANA MARTÍNEZ AGUADO", area: "DIRECCIÓN DE RELACIONES PÚBLICAS", puesto: "JEFE/A DE EVENTOS DE PROMOCIÓN TURÍSTICA" },
    { correo: "tcalderonc@guanajuato.gob.mx", nombre: "TANIA ALEJANDRINA CALDERÓN CARMONA", area: "DIRECCIÓN GENERAL DE COMPETITIVIDAD TURÍSTICA", puesto: "AUXILIAR DE LA COMISIÓN DE ALIMENTOS FIC" },
    { correo: "edgar.hernandezm@guanajuato.gob.mx", nombre: "EDGAR HERNÁNDEZ MARTÍNEZ", area: "SECRETARÍA PARTICULAR", puesto: "ENCARGADO/A DE LOGISTICA DE EVENTOS" },
    { correo: "mascencio@guanajuato.gob.mx", nombre: "MARÍA YOSSELÍN ASCENCIO VÁZQUEZ", area: "DIRECCIÓN GENERAL DE DIFUSIÓN E IMAGEN", puesto: "JEFE/A DE PROMOCIÓN" },
    { correo: "s.noriegam@guanajuato.gob.mx", nombre: "SERGIO NORIEGA MARTÍNEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "csoto@guanajuato.gob.mx", nombre: "CARLOS GUSTAVO SOTO OROZCO", area: "DIRECCIÓN DE INNOVACIÓN DEL PRODUCTO TURÍSTICO", puesto: "JEFE/A DE PRODUCTOS Y RUTAS" },
    { correo: "jmazavala@guanajuato.gob.mx", nombre: "JUAN MANUEL ÁLVAREZ ZAVALA", area: "DIRECCIÓN GENERAL DE DIFUSIÓN E IMAGEN", puesto: "AUXILIAR DE EVENTOS" },
    { correo: "maruizv@guanajuato.gob.mx", nombre: "MA. ELENA RUÍZ VELÁZQUEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR ADMINISTRATIVO /A" },
    { correo: "jramirezp@guanajuato.gob.mx", nombre: "JOSÉ DE JESÚS RAMÍREZ PADRÓN", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "JEFE/A DE SERVICIOS GENERALES" },
    { correo: "jmoralesh@guanajuato.gob.mx", nombre: "JESÚS JAVIER MORALES HERNÁNDEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "alfloresv@guanajuato.gob.mx", nombre: "ALBERTO FLORES VELÁZQUEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "jrmartinezy@guanajuato.gob.mx", nombre: "JOSÉ ROSARIO MARTÍNEZ YEBRA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "alopezma@guanajuato.gob.mx", nombre: "ALEJANDRA LÓPEZ MARTÍNEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "mfloress@guanajuato.gob.mx", nombre: "MANUEL FLORES SALAZAR", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "jmedinam@guanajuato.gob.mx", nombre: "JUANA MEDINA MUÑOZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "lguerrero@guanajuato.gob.mx", nombre: "LETICIA GUERRERO LARA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "jsanchezl@guanajuato.gob.mx", nombre: "JUAN ALFONSO SÁNCHEZ LÓPEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "INTENDENTE /A" },
    { correo: "vgarciat@guanajuato.gob.mx", nombre: "VÍCTOR MANUEL GARCÍA TORRES", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "AUXILIAR DE SERVICIOS GENERALES" },
    { correo: "mgonzalez@guanajuato.gob.mx", nombre: "MIGUEL GONZÁLEZ GONZÁLEZ", area: "SECRETARÍA TURISMO", puesto: "CHOFER GENERAL" },
    { correo: "jalopez@guanajuato.gob.mx", nombre: "JOSÉ ÁNGEL LÓPEZ RAMÍREZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "jsolis@guanajuato.gob.mx", nombre: "JUAN CARLOS SOLÍS LUNA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "erodriguezr@guanajuato.gob.mx", nombre: "ESTEBAN RODRÍGUEZ RAMÍREZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "vlopez@guanajuato.gob.mx", nombre: "VÍCTOR MANUEL LÓPEZ MEZA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "jmtorres@guanajuato.gob.mx", nombre: "JUAN MANUEL TORRES PALOMARES", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "eandrade@guanajuato.gob.mx", nombre: "EDUARDO ANDRADE MÉNDEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "mmartinezl@guanajuato.gob.mx", nombre: "MARTÍN MARTÍNEZ LÓPEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "fmanzano@guanajuato.gob.mx", nombre: "FERNANDO MANZANO VALTIERRA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "sbarrientos@guanajuato.gob.mx", nombre: "SALVADOR BARRIENTOS HERNÁNDEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "mgallegos@guanajuato.gob.mx", nombre: "MARTÍN GALLEGOS GÓMEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "rmoreno@guanajuato.gob.mx", nombre: "RODRIGO MORENO FLORES", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "lguillen@guanajuato.gob.mx", nombre: "LUIS ALBERTO GUILLÉN LÓPEZ", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "hmartinezv@guanajuato.gob.mx", nombre: "HÉCTOR MARTÍNEZ VALTIERRA", area: "DIRECCIÓN GENERAL ADMINISTRATIVA", puesto: "CHOFER GENERAL" },
    { correo: "jgtejeda@guanajuato.gob.mx", nombre: "GIBRANN TEJEDA", area: "SOPORTE TÉCNICO", puesto: "ADMIN" }
  ];

  console.log("👥 [2/2] Importando usuarios...");
  for (const u of usuarios) {
    await prisma.usuario.upsert({
      where: { correo: u.correo },
      update: { nombre: u.nombre, area: u.area, puesto: u.puesto },
      create: { ...u, token: crypto.randomUUID() },
    });
  }

  console.log("✅ Producción preparada satisfactoriamente.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
