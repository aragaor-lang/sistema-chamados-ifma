"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export async function changeUserRole(formData: FormData) {
  const admin = await requireRole(["ADMIN"]);
  const userId = String(formData.get("userId"));
  const role = String(formData.get("role"));
  if (!userId || !["ADMIN", "TECHNICIAN", "REQUESTER"].includes(role)) redirect("/usuarios");
  if (userId === admin.id && role !== "ADMIN") redirect("/usuarios?erro=Você+não+pode+remover+seu+próprio+acesso+de+administrador");
  await prisma.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/usuarios"); revalidatePath("/dashboard"); redirect("/usuarios");
}
