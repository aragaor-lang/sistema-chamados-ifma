"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole, requireUser } from "@/lib/session";

const ticketSchema = z.object({ title: z.string().min(4, "Informe um título com pelo menos 4 caracteres."), description: z.string().min(10, "Descreva melhor o problema (mínimo de 10 caracteres)."), priority: z.enum(["LOW", "MEDIUM", "HIGH"]), technicianId: z.string().optional() });

export async function createTicket(formData: FormData) {
  const user = await requireUser();
  const parsed = ticketSchema.safeParse({ title: formData.get("title"), description: formData.get("description"), priority: formData.get("priority"), technicianId: formData.get("technicianId") || undefined });
  if (!parsed.success) redirect("/chamados/novo?erro=Confira+os+campos+informados");
  const technicianId = user.role === "ADMIN" ? parsed.data.technicianId : undefined;
  await prisma.ticket.create({ data: { title: parsed.data.title, description: parsed.data.description, priority: parsed.data.priority, requesterId: user.id, technicianId: technicianId || null } });
  revalidatePath("/dashboard"); revalidatePath("/chamados"); redirect("/chamados");
}

export async function updateTicket(id: string, formData: FormData) {
  const user = await requireUser();
  const ticket = await prisma.ticket.findUnique({ where: { id } });
  if (!ticket) redirect("/chamados");
  if (user.role === "REQUESTER" || (user.role === "TECHNICIAN" && ticket.technicianId !== user.id)) redirect("/chamados");
  const parsed = ticketSchema.safeParse({ title: formData.get("title"), description: formData.get("description"), priority: formData.get("priority"), technicianId: formData.get("technicianId") || undefined });
  if (!parsed.success) redirect(`/chamados/${id}/editar?erro=Confira+os+campos`);
  const data: {title:string;description:string;priority:string;technicianId?:string|null} = { title: parsed.data.title, description: parsed.data.description, priority: parsed.data.priority };
  if (user.role === "ADMIN") data.technicianId = parsed.data.technicianId || null;
  await prisma.ticket.update({ where: { id }, data });
  revalidatePath("/dashboard"); revalidatePath("/chamados"); revalidatePath(`/chamados/${id}`); redirect(`/chamados/${id}`);
}

export async function changeTicketStatus(id: string, formData: FormData) {
  const user = await requireRole(["ADMIN", "TECHNICIAN"]);
  const ticket = await prisma.ticket.findUnique({ where: { id } });
  if (!ticket || (user.role === "TECHNICIAN" && ticket.technicianId !== user.id)) redirect("/chamados");
  const status = String(formData.get("status"));
  if (!["OPEN", "IN_PROGRESS", "DONE"].includes(status)) redirect(`/chamados/${id}`);
  await prisma.ticket.update({ where: { id }, data: { status } });
  revalidatePath("/dashboard"); revalidatePath("/chamados"); revalidatePath(`/chamados/${id}`); redirect(`/chamados/${id}`);
}

export async function deleteTicket(formData: FormData) {
  const user = await requireRole(["ADMIN"]);
  const id = String(formData.get("id"));
  await prisma.ticket.delete({ where: { id } });
  revalidatePath("/dashboard"); revalidatePath("/chamados"); redirect("/chamados");
}
