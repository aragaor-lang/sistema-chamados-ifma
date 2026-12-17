import { AuthForm } from "@/components/auth-form";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default async function RegisterPage() { if (await getCurrentUser()) redirect("/dashboard"); return <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4"><Card className="w-full max-w-md"><CardHeader><p className="text-sm font-semibold text-blue-700">IFMA · Suporte técnico</p><CardTitle className="text-2xl">Criar uma conta</CardTitle><p className="text-sm text-slate-500">Novas contas começam como solicitante.</p></CardHeader><CardContent><AuthForm mode="register"/></CardContent></Card></div>; }
