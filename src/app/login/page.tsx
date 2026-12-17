import { AuthForm } from "@/components/auth-form";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default async function LoginPage() { if (await getCurrentUser()) redirect("/dashboard"); return <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4"><Card className="w-full max-w-md"><CardHeader><p className="text-sm font-semibold text-blue-700">IFMA · Suporte técnico</p><CardTitle className="text-2xl">Acessar o sistema</CardTitle><p className="text-sm text-slate-500">Entre com seu e-mail e senha.</p></CardHeader><CardContent><AuthForm mode="login"/></CardContent></Card></div>; }
