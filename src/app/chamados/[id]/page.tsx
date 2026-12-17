import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { priorityLabel, statusLabel } from "@/lib/utils";
import { changeTicketStatus, deleteTicket } from "@/actions/tickets";

export default async function TicketDetailPage({ params }: { params: Promise<{id:string}> }) {
  const {id} = await params; const user = await requireUser();
  const ticket = await prisma.ticket.findUnique({ where: { id }, include: { requester: true, technician: true } });
  if (!ticket) notFound();
  if (user.role === "REQUESTER" && ticket.requesterId !== user.id) notFound();
  if (user.role === "TECHNICIAN" && ticket.technicianId !== user.id) notFound();
  const canManage = user.role === "ADMIN" || user.role === "TECHNICIAN";
  return <AppShell><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-slate-500">Chamado</p><h1 className="text-2xl font-bold">{ticket.title}</h1></div><div className="flex gap-2">{(user.role === "ADMIN" || user.role === "TECHNICIAN")&&<Button asChild variant="outline"><Link href={`/chamados/${id}/editar`}>Editar</Link></Button>}<Button asChild variant="outline"><Link href="/chamados">Voltar</Link></Button></div></div>
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]"><Card><CardHeader><CardTitle>Descrição do problema</CardTitle></CardHeader><CardContent><p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{ticket.description}</p><div className="mt-7 grid gap-4 border-t pt-5 sm:grid-cols-2"><div><p className="text-xs text-slate-500">Solicitante</p><p className="text-sm font-medium">{ticket.requester.name}</p></div><div><p className="text-xs text-slate-500">Técnico responsável</p><p className="text-sm font-medium">{ticket.technician?.name||"Não atribuído"}</p></div><div><p className="text-xs text-slate-500">Criado em</p><p className="text-sm">{ticket.createdAt.toLocaleString("pt-BR")}</p></div><div><p className="text-xs text-slate-500">Última atualização</p><p className="text-sm">{ticket.updatedAt.toLocaleString("pt-BR")}</p></div></div></CardContent></Card>
    <div className="space-y-5"><Card><CardHeader><CardTitle>Resumo</CardTitle></CardHeader><CardContent className="space-y-3 text-sm"><div className="flex justify-between"><span className="text-slate-500">Status</span><strong>{statusLabel(ticket.status)}</strong></div><div className="flex justify-between"><span className="text-slate-500">Prioridade</span><strong>{priorityLabel(ticket.priority)}</strong></div></CardContent></Card>
    {canManage&&<Card><CardHeader><CardTitle>Atualizar status</CardTitle></CardHeader><CardContent><form action={changeTicketStatus.bind(null,id)} className="space-y-3"><select name="status" defaultValue={ticket.status} className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="OPEN">Aberto</option><option value="IN_PROGRESS">Em andamento</option><option value="DONE">Concluído</option></select><Button className="w-full">Salvar status</Button></form></CardContent></Card>}
    {user.role === "ADMIN"&&<form action={deleteTicket}><input type="hidden" name="id" value={id}/><Button variant="destructive" className="w-full">Excluir chamado</Button></form>}</div></div>
  </AppShell>;
}
