import Link from "next/link";
import { ClipboardList, LayoutDashboard, Users, PlusCircle } from "lucide-react";
import { requireUser } from "@/lib/session";
import { roleLabel } from "@/lib/utils";
import { LogoutButton } from "@/components/logout-button";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <div className="min-h-screen md:flex">
    <aside className="w-full border-b border-slate-200 bg-white md:min-h-screen md:w-60 md:border-b-0 md:border-r">
      <div className="border-b border-slate-200 px-5 py-5"><p className="text-lg font-bold text-blue-800">Chamados IFMA</p><p className="mt-1 text-xs text-slate-500">Suporte técnico</p></div>
      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
        <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/dashboard"><LayoutDashboard size={17}/>Dashboard</Link>
        <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/chamados"><ClipboardList size={17}/>Chamados</Link>
        <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/chamados/novo"><PlusCircle size={17}/>Novo chamado</Link>
        {user.role === "ADMIN" && <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-slate-100" href="/usuarios"><Users size={17}/>Usuários</Link>}
      </nav>
      <div className="hidden border-t border-slate-200 p-4 md:block"><p className="truncate text-sm font-medium">{user.name}</p><p className="mb-3 text-xs text-slate-500">{roleLabel(user.role)}</p><LogoutButton/></div>
    </aside>
    <div className="min-w-0 flex-1"><header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 md:px-8"><div><p className="text-sm font-medium">Sistema de chamados</p><p className="text-xs text-slate-500">Instituto Federal do Maranhão</p></div><div className="flex items-center gap-3"><span className="hidden text-sm text-slate-600 sm:inline">{user.name} · {roleLabel(user.role)}</span><div className="md:hidden"><LogoutButton/></div></div></header><main className="mx-auto max-w-6xl p-5 md:p-8">{children}</main></div>
  </div>;
}
