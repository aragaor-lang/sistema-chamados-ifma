import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function statusLabel(status: string) { return ({ OPEN: "Aberto", IN_PROGRESS: "Em andamento", DONE: "Concluído" } as Record<string,string>)[status] ?? status; }
export function priorityLabel(priority: string) { return ({ LOW: "Baixa", MEDIUM: "Média", HIGH: "Alta" } as Record<string,string>)[priority] ?? priority; }
export function roleLabel(role: string) { return ({ ADMIN: "Administrador", TECHNICIAN: "Técnico", REQUESTER: "Solicitante" } as Record<string,string>)[role] ?? role; }
