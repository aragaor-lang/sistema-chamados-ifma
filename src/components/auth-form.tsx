"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const router = useRouter();
  async function submit(e: React.FormEvent) { e.preventDefault(); setError(""); setLoading(true);
    try {
      const result = mode === "login" ? await authClient.signIn.email({ email, password }) : await authClient.signUp.email({ name, email, password });
      if (result.error) setError(result.error.message || "Não foi possível realizar a operação."); else router.push("/dashboard");
    } catch { setError("Ocorreu um erro. Tente novamente."); } finally { setLoading(false); }
  }
  return <form onSubmit={submit} className="space-y-4">
    {mode === "register" && <div className="space-y-1"><label className="text-sm font-medium">Nome completo</label><Input required value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome" /></div>}
    <div className="space-y-1"><label className="text-sm font-medium">E-mail</label><Input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="seu@email.com" /></div>
    <div className="space-y-1"><label className="text-sm font-medium">Senha</label><Input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mínimo de 8 caracteres" /></div>
    {error && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <Button className="w-full" disabled={loading}>{loading ? "Aguarde..." : mode === "login" ? "Entrar" : "Criar conta"}</Button>
    <p className="text-center text-sm text-slate-600">{mode === "login" ? "Ainda não tem conta? " : "Já possui uma conta? "}<Link className="font-medium text-blue-700 hover:underline" href={mode === "login" ? "/cadastro" : "/login"}>{mode === "login" ? "Cadastre-se" : "Fazer login"}</Link></p>
  </form>;
}
