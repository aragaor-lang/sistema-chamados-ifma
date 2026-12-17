import "dotenv/config";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/prisma";

async function createAccount(name: string, email: string, password: string, role: string) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) { await prisma.user.update({ where: { email }, data: { role } }); return; }
  await auth.api.signUpEmail({ body: { name, email, password } });
  await prisma.user.update({ where: { email }, data: { role } });
}

async function main() {
  await createAccount("Administrador", "admin@ifma.local", "Admin123!", "ADMIN");
  await createAccount("Técnico de Suporte", "tecnico@ifma.local", "Tecnico123!", "TECHNICIAN");
  console.log("Usuários iniciais criados/atualizados.");
  console.log("Admin: admin@ifma.local / Admin123!");
  console.log("Técnico: tecnico@ifma.local / Tecnico123!");
}

main().catch((error) => { console.error(error); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
