import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";
import { roleLabel } from "@/lib/utils";
import { changeUserRole } from "@/actions/users";

export default async function UsersPage({ searchParams }: { searchParams: Promise<{erro?:string}> }) {
  await requireRole(["ADMIN"]); const {erro} = await searchParams;
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return <AppShell><div className="mb-6"><h1 className="text-2xl font-bold">Usuários</h1><p className="mt-1 text-sm text-slate-500">Gerencie os perfis de acesso ao sistema.</p></div>
    {erro&&<p className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{erro}</p>}
    <Card><CardHeader><CardTitle>Contas cadastradas ({users.length})</CardTitle></CardHeader><CardContent><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-b text-xs uppercase text-slate-500"><tr><th className="pb-3">Nome</th><th className="pb-3">E-mail</th><th className="pb-3">Perfil atual</th><th className="pb-3">Alterar perfil</th></tr></thead><tbody>{users.map(u=><tr key={u.id} className="border-b last:border-0"><td className="py-3 font-medium">{u.name}</td><td className="py-3">{u.email}</td><td className="py-3">{roleLabel(u.role)}</td><td className="py-3"><form action={changeUserRole} className="flex items-center gap-2"><input type="hidden" name="userId" value={u.id}/><select name="role" defaultValue={u.role} className="h-9 rounded-md border border-slate-300 bg-white px-2 text-sm"><option value="REQUESTER">Solicitante</option><option value="TECHNICIAN">Técnico</option><option value="ADMIN">Administrador</option></select><Button size="sm" variant="outline">Salvar</Button></form></td></tr>)}</tbody></table></div></CardContent></Card>
    <p className="mt-4 text-xs text-slate-500">Novas contas são cadastradas como solicitantes. O administrador pode alterar o perfil nesta tela.</p>
  </AppShell>;
}
