import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TopBar } from "@/components/app/TopBar";
import { PlatformIcon } from "@/components/app/PlatformIcon";
import { conversations as initialConvs, platformMeta, quickReplies, type Platform, type Conversation } from "@/lib/mock-data";
import { Search, Send, Paperclip, Smile, MoreVertical, Tag, CalendarCheck, StickyNote, Phone, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/inbox")({ component: InboxPage });

const filters: { key: "all" | Platform; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "instagram", label: "Instagram" },
  { key: "messenger", label: "Messenger" },
  { key: "booking", label: "Booking" },
  { key: "expedia", label: "Expedia" },
  { key: "littlehotelier", label: "Little Hotelier" },
];

function InboxPage() {
  const [convs, setConvs] = useState<Conversation[]>(initialConvs);
  const [activeId, setActiveId] = useState(convs[0].id);
  const [filter, setFilter] = useState<"all" | Platform>("all");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");

  const filtered = useMemo(
    () => convs.filter((c) =>
      (filter === "all" || c.platform === filter) &&
      (search === "" || c.guest.toLowerCase().includes(search.toLowerCase()))
    ),
    [convs, filter, search]
  );

  const active = convs.find((c) => c.id === activeId) ?? convs[0];

  const send = (text?: string) => {
    const value = (text ?? draft).trim();
    if (!value) return;
    setConvs((cs) =>
      cs.map((c) =>
        c.id === active.id
          ? { ...c, messages: [...c.messages, { id: crypto.randomUUID(), from: "agent", text: value, time: "ahora" }], preview: value, time: "ahora" }
          : c
      )
    );
    setDraft("");
    toast.success("Mensaje enviado");
  };

  return (
    <>
<TopBar
  title="Inbox unificado"
  subtitle="Todas las conversaciones de tus huéspedes en un solo lugar."
  searchTerm={search}
  setSearchTerm={setSearch}
/>
      <div className="flex-1 flex min-h-0 p-4 lg:p-6 gap-4">
        {/* Conversations list */}
        <aside className="w-80 shrink-0 bg-card border border-border rounded-2xl flex flex-col overflow-hidden shadow-card">
          <div className="p-4 border-b border-border">
            
            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {filters.map((f) => (
                <button key={f.key} onClick={() => setFilter(f.key)}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap border transition",
                    filter === f.key
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted/40 text-muted-foreground border-border hover:text-foreground"
                  )}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map((c) => (
              <button key={c.id} onClick={() => setActiveId(c.id)}
                className={cn(
                  "w-full text-left flex gap-3 px-4 py-3 border-b border-border/60 transition-colors",
                  active.id === c.id ? "bg-muted/60" : "hover:bg-muted/30"
                )}>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-hero text-white flex items-center justify-center text-xs font-medium">
                    {c.initials}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5">
                    <PlatformIcon platform={c.platform} size={10} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm truncate">{c.guest}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">{c.time}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground truncate">{c.preview}</span>
                    {c.unread > 0 && (
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-gold text-gold-foreground shrink-0">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="p-8 text-center text-xs text-muted-foreground">Sin conversaciones para este filtro</div>
            )}
          </div>
        </aside>

        {/* Chat */}
        <section className="flex-1 min-w-0 bg-card border border-border rounded-2xl flex flex-col overflow-hidden shadow-card">
          <header className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-hero text-white flex items-center justify-center text-xs font-medium">
                {active.initials}
              </div>
              <div>
                <div className="font-medium text-sm flex items-center gap-2">
                  {active.guest}
                  <PlatformIcon platform={active.platform} size={11} />
                </div>
                <div className="text-[11px] text-muted-foreground">{platformMeta[active.platform].label} · en línea hace 5 min</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="w-9 h-9 rounded-lg hover:bg-muted/60 flex items-center justify-center text-muted-foreground"><Phone className="w-4 h-4" /></button>
              <button className="w-9 h-9 rounded-lg hover:bg-muted/60 flex items-center justify-center text-muted-foreground"><Star className="w-4 h-4" /></button>
              <button className="w-9 h-9 rounded-lg hover:bg-muted/60 flex items-center justify-center text-muted-foreground"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] [background-size:18px_18px]">
            {active.messages.map((m) => (
              <div key={m.id} className={cn("flex", m.from === "agent" ? "justify-end" : "justify-start")}>
                <div className={cn(
                  "max-w-[70%] px-4 py-2.5 rounded-2xl text-sm shadow-sm",
                  m.from === "agent"
                    ? "bg-gradient-gold text-gold-foreground rounded-br-md"
                    : "bg-card border border-border rounded-bl-md"
                )}>
                  <div>{m.text}</div>
                  <div className={cn("text-[10px] mt-1", m.from === "agent" ? "text-gold-foreground/70" : "text-muted-foreground")}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 pt-3 border-t border-border flex gap-1.5 overflow-x-auto">
            {quickReplies.map((q) => (
              <button key={q} onClick={() => send(q)}
                className="text-[11px] whitespace-nowrap px-2.5 py-1 rounded-full bg-muted/60 border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition">
                {q.length > 48 ? q.slice(0, 45) + "…" : q}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-4 flex items-center gap-2">
            <button type="button" className="w-10 h-10 rounded-lg hover:bg-muted/60 text-muted-foreground flex items-center justify-center"><Paperclip className="w-4 h-4" /></button>
            <button type="button" className="w-10 h-10 rounded-lg hover:bg-muted/60 text-muted-foreground flex items-center justify-center"><Smile className="w-4 h-4" /></button>
            <input
              value={draft} onChange={(e) => setDraft(e.target.value)}
              placeholder="Escribe un mensaje…"
              className="flex-1 px-4 py-2.5 rounded-lg bg-muted/40 border border-border text-sm outline-none focus:border-gold/60 transition"
            />
            <button type="submit" className="px-4 h-10 inline-flex items-center gap-2 rounded-lg bg-gradient-gold text-gold-foreground text-sm font-medium shadow-gold hover:opacity-95">
              Enviar <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </section>

        {/* Guest panel */}
        <aside className="hidden xl:flex w-80 shrink-0 bg-card border border-border rounded-2xl flex-col overflow-hidden shadow-card">
          <div className="p-5 border-b border-border text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-hero text-white flex items-center justify-center text-lg font-medium mx-auto">
              {active.initials}
            </div>
            <div className="mt-3 font-display text-lg">{active.guest}</div>
            <div className="text-xs text-muted-foreground flex items-center justify-center gap-1.5 mt-1">
              <PlatformIcon platform={active.platform} size={10} />
              {platformMeta[active.platform].label}
            </div>
            <StatusBadge status={active.status} />
          </div>

          <div className="p-5 space-y-5 overflow-y-auto">
            <Section icon={CalendarCheck} title="Reservación">
              <Row label="Habitación" value={active.room ?? "—"} />
              <Row label="Check-in" value={active.checkIn} />
              <Row label="Check-out" value={active.checkOut} />
            </Section>

            <Section icon={Tag} title="Etiquetas">
              <div className="flex flex-wrap gap-1.5">
                {active.tags.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-accent/20 text-accent-foreground border border-accent/30">
                    {t}
                  </span>
                ))}
              </div>
            </Section>

            <Section icon={StickyNote} title="Notas internas">
              <p className="text-xs text-muted-foreground leading-relaxed">{active.notes || "Sin notas"}</p>
            </Section>
          </div>
        </aside>
      </div>
    </>
  );
}

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground mb-2">
        <Icon className="w-3.5 h-3.5" /> {title}
      </div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
function StatusBadge({ status }: { status: Conversation["status"] }) {
  const map: Record<Conversation["status"], string> = {
    Confirmada: "bg-success/10 text-success border-success/30",
    Pendiente: "bg-warning/10 text-warning border-warning/30",
    "Check-in": "bg-chart-1/10 text-chart-1 border-chart-1/30",
    Cancelada: "bg-destructive/10 text-destructive border-destructive/30",
  };
  return <span className={cn("inline-block mt-3 text-[11px] px-2.5 py-0.5 rounded-full border", map[status])}>{status}</span>;
}