import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { updateTicket } from "@/actions/tickets";

export default async function EditTicketPage({ params }: { params: Promise<{id:string}> }) {
  const {id} = await params; const user = await requireUser();
  if (user.role === "REQUESTER") redirect("/chamados");
  const ticket = await prisma.ticket.findUnique({ where: { id } }); if (!ticket) notFound();
  if (user.role === "TECHNICIAN" && ticket.technicianId !== user.id) notFound();
  const technicians = user.role === "ADMIN" ? await prisma.user.findMany({ where: { role: "TECHNICIAN" }, orderBy: { name: "asc" } }) : [];
  return <AppShell><div className="mb-6"><h1 className="text-2xl font-bold">Editar chamado</h1><p className="mt-1 text-sm text-slate-500">Altere as informações necessárias.</p></div><Card className="max-w-2xl"><CardHeader><CardTitle>Informações</CardTitle></CardHeader><CardContent><form action={updateTicket.bind(null,id)} className="space-y-4"><div className="space-y-1"><label className="text-sm font-medium">Título</label><Input name="title" required minLength={4} defaultValue={ticket.title}/></div><div className="space-y-1"><label className="text-sm font-medium">Descrição</label><textarea name="description" required minLength={10} rows={5} defaultValue={ticket.description} className="w-full rounded-md border border-slate-300 bg-white p-3 text-sm"/></div><div className="space-y-1"><label className="text-sm font-medium">Prioridade</label><select name="priority" defaultValue={ticket.priority} className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="LOW">Baixa</option><option value="MEDIUM">Média</option><option value="HIGH">Alta</option></select></div>{user.role === "ADMIN"&&<div className="space-y-1"><label className="text-sm font-medium">Técnico responsável</label><select name="technicianId" defaultValue={ticket.technicianId||""} className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="">Não atribuído</option>{technicians.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div>}<div className="flex gap-2"><Button>Salvar alterações</Button><Button asChild variant="outline"><Link href={`/chamados/${id}`}>Cancelar</Link></Button></div></form></CardContent></Card></AppShell>;
}
