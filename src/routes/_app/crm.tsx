import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/app/TopBar";
import { PlatformIcon } from "@/components/app/PlatformIcon";
import { conversations, platformMeta } from "@/lib/mock-data";
import { MessageSquare, MapPin, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/crm")({ component: CRMPage });

const stages = ["Nuevo", "En conversación", "Cotizado", "Reservado"] as const;
const stageOf: Record<string, typeof stages[number]> = {
  Pendiente: "En conversación",
  Confirmada: "Reservado",
  "Check-in": "Reservado",
  Cancelada: "Nuevo",
};

function CRMPage() {
  return (
    <>
      <TopBar title="CRM de clientes" subtitle="Pipeline de prospectos, historial e información de huéspedes." />
      <div className="p-6 lg:p-8 space-y-6">
        {/* Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {stages.map((stage, idx) => {
            const items = conversations.filter((c) => stageOf[c.status] === stage);
            return (
              <div key={stage} className="bg-card border border-border rounded-2xl shadow-card flex flex-col min-h-[420px]">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full",
                      idx === 0 ? "bg-muted-foreground" : idx === 1 ? "bg-chart-1" : idx === 2 ? "bg-warning" : "bg-success"
                    )} />
                    <span className="text-sm font-medium">{stage}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">{items.length}</span>
                </div>
                <div className="p-3 space-y-2 flex-1 overflow-y-auto">
                  {items.map((c) => (
                    <div key={c.id} className="bg-background border border-border rounded-xl p-3 hover:shadow-card transition cursor-pointer">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-hero text-white flex items-center justify-center text-[11px] font-medium">
                          {c.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{c.guest}</div>
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <PlatformIcon platform={c.platform} size={9} />
                            {platformMeta[c.platform].label}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2.5 line-clamp-2">{c.preview}</p>
                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {c.tags.slice(0,2).map((t) => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent-foreground border border-accent/30">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground mt-3 pt-2 border-t border-border">
                        <span className="inline-flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {c.messages.length}</span>
                        <span>{c.checkIn}</span>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <div className="text-center text-[11px] text-muted-foreground py-8">Sin prospectos</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Top clients */}
        <div className="bg-card border border-border rounded-2xl shadow-card">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="font-display text-lg">Huéspedes destacados</h3>
            <p className="text-xs text-muted-foreground">Clientes recurrentes y de alto valor</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-5">
            {conversations.slice(0, 6).map((c) => (
              <div key={c.id} className="rounded-xl border border-border p-4 hover:shadow-card transition">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-hero text-white flex items-center justify-center text-sm font-medium">
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{c.guest}</div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3 h-3" /> {c.room ?? "Sin habitación asignada"}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] text-gold">
                    <Star className="w-3 h-3 fill-current" /> 4.{(Math.floor(Math.random()*9)+1)}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <KV label="Reservas" value={String(2 + (parseInt(c.id.slice(1)) % 5))} />
                  <KV label="Noches" value={String(8 + (parseInt(c.id.slice(1)) % 12))} />
                  <KV label="Gastado" value={`$${(1200 + parseInt(c.id.slice(1))*180).toLocaleString()}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function KV({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted/40 rounded-lg py-2">
      <div className="text-xs font-medium">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}