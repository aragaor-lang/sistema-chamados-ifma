import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { priorityLabel, statusLabel } from "@/lib/utils";

export default async function TicketsPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; priority?: string }> }) {
  const user = await requireUser(); const params = await searchParams;
  const scope = user.role === "ADMIN" ? {} : user.role === "TECHNICIAN" ? { technicianId: user.id } : { requesterId: user.id };
  const tickets = await prisma.ticket.findMany({ where: { ...scope, ...(params.q ? { title: { contains: params.q } } : {}), ...(params.status ? { status: params.status } : {}), ...(params.priority ? { priority: params.priority } : {}) }, include: { requester: true, technician: true }, orderBy: { createdAt: "desc" } });
  return <AppShell><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Chamados</h1><p className="mt-1 text-sm text-slate-500">Consulte e acompanhe as solicitações.</p></div><Button asChild><Link href="/chamados/novo">+ Novo chamado</Link></Button></div>
    <Card className="mb-5"><CardContent className="pt-5"><form className="grid gap-3 md:grid-cols-4"><Input name="q" defaultValue={params.q} placeholder="Pesquisar pelo título"/><select name="status" defaultValue={params.status||""} className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="">Todos os status</option><option value="OPEN">Aberto</option><option value="IN_PROGRESS">Em andamento</option><option value="DONE">Concluído</option></select><select name="priority" defaultValue={params.priority||""} className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="">Todas as prioridades</option><option value="LOW">Baixa</option><option value="MEDIUM">Média</option><option value="HIGH">Alta</option></select><div className="flex gap-2"><Button className="flex-1">Filtrar</Button><Button asChild variant="outline"><Link href="/chamados">Limpar</Link></Button></div></form></CardContent></Card>
    <Card><CardContent className="pt-5"><div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="border-b text-xs uppercase text-slate-500"><tr><th className="pb-3">Título</th><th className="pb-3">Solicitante</th><th className="pb-3">Técnico</th><th className="pb-3">Prioridade</th><th className="pb-3">Status</th><th className="pb-3">Ação</th></tr></thead><tbody>{tickets.map(t=><tr key={t.id} className="border-b last:border-0"><td className="py-3 font-medium">{t.title}</td><td className="py-3">{t.requester.name}</td><td className="py-3">{t.technician?.name||"Não atribuído"}</td><td className="py-3">{priorityLabel(t.priority)}</td><td className="py-3">{statusLabel(t.status)}</td><td className="py-3"><Link className="font-medium text-blue-700 hover:underline" href={`/chamados/${t.id}`}>Detalhes</Link></td></tr>)}{tickets.length===0&&<tr><td colSpan={6} className="py-10 text-center text-slate-500">Nenhum chamado encontrado.</td></tr>}</tbody></table></div></CardContent></Card>
  </AppShell>;
}
