import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/db";
import { leads } from "@/db/schema";

export const runtime = "nodejs";

// Garante que a tabela exista (mesma estrutura de src/db/schema.ts). Roda uma vez por instância.
let leadsTableReady: Promise<unknown> | null = null;

function ensureLeadsTable() {
  leadsTableReady ??= getDb()
    .execute(sql`
      create table if not exists leads (
        id serial primary key,
        name varchar(120) not null,
        email varchar(254) not null,
        phone varchar(40),
        service varchar(100),
        message text not null,
        source varchar(80) not null default 'website',
        created_at timestamp with time zone not null default now()
      )
    `)
    .catch((error) => {
      leadsTableReady = null;
      throw error;
    });
  return leadsTableReady;
}

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// Limite simples por IP (por instância do servidor): 5 envios a cada 10 minutos.
// Para proteção forte em produção, complemente com uma regra de rate limit no firewall da Vercel.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

async function notifyNewLead(lead: { name: string; email: string; phone: string; service: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_TO;
  if (!apiKey || !to) return;

  const rows = [
    ["Nome", lead.name],
    ["E-mail", lead.email],
    ["WhatsApp", lead.phone || "—"],
    ["Serviço", lead.service || "—"],
  ]
    .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
    .join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_NOTIFY_FROM ?? "TideCode <onboarding@resend.dev>",
        to: to.split(",").map((address) => address.trim()),
        reply_to: lead.email,
        subject: `Novo contato pelo site: ${lead.name}`,
        html: `${rows}<p><strong>Mensagem:</strong></p><p style="white-space:pre-wrap">${escapeHtml(lead.message)}</p>`,
      }),
    });
    if (!response.ok) console.error("Lead notification failed", response.status, await response.text());
  } catch (error) {
    console.error("Lead notification failed", error);
  }
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, error: "Muitas tentativas. Aguarde alguns minutos ou fale pelo WhatsApp." },
      { status: 429 },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Envie os dados do formulário em formato válido." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json(
      { success: false, error: "Os dados enviados são inválidos." },
      { status: 400 },
    );
  }

  const body = payload as Record<string, unknown>;
  const website = readString(body.website);

  // Honeypot: bots recebem uma resposta positiva, sem criar um registro.
  if (website) {
    return NextResponse.json({ success: true });
  }

  const name = readString(body.name).replace(/\s+/g, " ");
  const email = readString(body.email).toLowerCase();
  const phone = readString(body.phone);
  const service = readString(body.service);
  const message = readString(body.message);

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { success: false, error: "Informe seu nome (entre 2 e 120 caracteres)." },
      { status: 400 },
    );
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { success: false, error: "Confira o endereço de e-mail informado." },
      { status: 400 },
    );
  }

  if (phone.length > 40 || service.length > 100) {
    return NextResponse.json(
      { success: false, error: "Revise os campos de telefone e serviço." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { success: false, error: "A mensagem deve ter entre 10 e 4.000 caracteres." },
      { status: 400 },
    );
  }

  try {
    await ensureLeadsTable();
    await getDb().insert(leads).values({
      name,
      email,
      phone: phone || null,
      service: service || null,
      message,
      source: "website",
    });

    await notifyNewLead({ name, email, phone, service, message });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to store contact lead", error);
    return NextResponse.json(
      { success: false, error: "Não foi possível enviar agora. Tente novamente em instantes." },
      { status: 500 },
    );
  }
}
