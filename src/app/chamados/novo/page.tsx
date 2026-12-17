import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createTicket } from "@/actions/tickets";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function NewTicketPage({ searchParams }: { searchParams: Promise<{erro?:string}> }) {
  const user = await requireUser(); const {erro} = await searchParams;
  const technicians = user.role === "ADMIN" ? await prisma.user.findMany({ where: { role: "TECHNICIAN" }, orderBy: { name: "asc" } }) : [];
  return <AppShell><div className="mb-6"><h1 className="text-2xl font-bold">Novo chamado</h1><p className="mt-1 text-sm text-slate-500">Descreva o problema para a equipe de suporte.</p></div><Card className="max-w-2xl"><CardHeader><CardTitle>Informações do chamado</CardTitle></CardHeader><CardContent><form action={createTicket} className="space-y-4">{erro&&<p className="rounded bg-red-50 p-3 text-sm text-red-700">{erro}</p>}<div className="space-y-1"><label className="text-sm font-medium">Título</label><Input name="title" required minLength={4} placeholder="Ex.: Computador não liga"/></div><div className="space-y-1"><label className="text-sm font-medium">Descrição</label><textarea name="description" required minLength={10} rows={5} placeholder="Explique o que aconteceu..." className="w-full rounded-md border border-slate-300 bg-white p-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"/></div><div className="space-y-1"><label className="text-sm font-medium">Prioridade</label><select name="priority" defaultValue="MEDIUM" className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="LOW">Baixa</option><option value="MEDIUM">Média</option><option value="HIGH">Alta</option></select></div>{user.role === "ADMIN"&&<div className="space-y-1"><label className="text-sm font-medium">Atribuir técnico (opcional)</label><select name="technicianId" className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"><option value="">Não atribuir agora</option>{technicians.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div>}<div className="flex gap-2 pt-2"><Button type="submit">Criar chamado</Button><Button asChild variant="outline"><Link href="/chamados">Cancelar</Link></Button></div></form></CardContent></Card></AppShell>;
}
