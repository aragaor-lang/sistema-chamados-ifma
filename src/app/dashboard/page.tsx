import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { priorityLabel, statusLabel } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const where = user.role === "ADMIN" ? {} : user.role === "TECHNICIAN" ? { technicianId: user.id } : { requesterId: user.id };
  const [total, open, progress, done, recent] = await Promise.all([
    prisma.ticket.count({ where }), prisma.ticket.count({ where: { ...where, status: "OPEN" } }),
    prisma.ticket.count({ where: { ...where, status: "IN_PROGRESS" } }), prisma.ticket.count({ where: { ...where, status: "DONE" } }),
    prisma.ticket.findMany({ where, include: { requester: true, technician: true }, orderBy: { createdAt: "desc" }, take: 5 }),
  ]);
  const stats = [{label:"Total de chamados",value:total},{label:"Abertos",value:open},{label:"Em andamento",value:progress},{label:"Concluídos",value:done}];
  return <AppShell><div className="mb-7 flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Dashboard</h1><p className="mt-1 text-sm text-slate-500">Resumo dos chamados do sistema.</p></div><Button asChild><Link href="/chamados/novo">+ Novo chamado</Link></Button></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(s=><Card key={s.label}><CardHeader className="pb-2"><p className="text-sm text-slate-500">{s.label}</p><CardTitle className="text-3xl">{s.value}</CardTitle></CardHeader></Card>)}</div>
    <Card className="mt-7"><CardHeader className="flex-row items-center justify-between"><CardTitle>Chamados recentes</CardTitle><Link className="text-sm font-medium text-blue-700 hover:underline" href="/chamados">Ver todos</Link></CardHeader><CardContent><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="border-b text-xs uppercase text-slate-500"><tr><th className="pb-3">Título</th><th className="pb-3">Solicitante</th><th className="pb-3">Prioridade</th><th className="pb-3">Status</th></tr></thead><tbody>{recent.map(t=><tr key={t.id} className="border-b last:border-0"><td className="py-3"><Link className="font-medium text-blue-700 hover:underline" href={`/chamados/${t.id}`}>{t.title}</Link></td><td className="py-3">{t.requester.name}</td><td className="py-3">{priorityLabel(t.priority)}</td><td className="py-3">{statusLabel(t.status)}</td></tr>)}{recent.length===0&&<tr><td colSpan={4} className="py-8 text-center text-slate-500">Nenhum chamado cadastrado ainda.</td></tr>}</tbody></table></div></CardContent></Card>
  </AppShell>;
}
