// test-db.ts
import { prisma } from "./src/lib/prisma";

async function main() {
  console.log("🔍 Iniciando prueba de conexión y operaciones CRUD...");

  // 1. Crear un usuario
  const user = await prisma.user.create({
    data: {
      email: "yeiler@example.com",
      name: "Yeiler Montes",
    },
  });
  console.log("✅ Usuario creado:", user);

  // 2. Crear un template
  const template = await prisma.template.create({
    data: {
      name: "Reporte diario - Desarrollo",
      description: "Plantilla para reportes diarios de desarrollo",
      structure: [
        { title: "Resumen Ejecutivo", prompt: "Redacta un resumen en primera persona." },
        { title: "Actividades Realizadas", prompt: "Lista tus actividades con viñetas reales (●)." }
      ],
      userId: user.id,
    },
  });
  console.log("✅ Template creado:", template);

  // 3. Crear un reporte
  const report = await prisma.report.create({
    data: {
      userId: user.id,
      templateId: template.id,
      tasks: [
        { time: "08:00", description: "Reunión diaria" },
        { time: "09:30", description: "Revisión de PRs" }
      ],
      content: "Resumen Ejecutivo\nHoy comencé con la reunión diaria...\n\nActividades Realizadas\n● 08:00: Reunión diaria\n● 09:30: Revisión de PRs",
    },
  });
  console.log("✅ Reporte creado:", report);

  // 4. Leer usuario con templates y reports
  const userWithRelations = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      templates: true,
      reports: true,
    },
  });
  console.log("\n📊 Usuario con relaciones:");
  console.log(JSON.stringify(userWithRelations, null, 2));

  console.log("\n✅ ¡Prueba completada con éxito!");
}

main()
  .catch((e) => {
    console.error("❌ Error en la prueba:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });