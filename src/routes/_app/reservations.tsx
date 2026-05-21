import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/app/TopBar";
import { PlatformIcon } from "@/components/app/PlatformIcon";
import { reservations, platformMeta, type Platform } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Filter, Download } from "lucide-react";

export const Route = createFileRoute("/_app/reservations")({ component: ReservationsPage });

const statusStyle: Record<string, string> = {
  Confirmada: "bg-success/10 text-success border-success/30",
  Pendiente: "bg-warning/15 text-warning border-warning/30",
  "Check-in": "bg-chart-1/10 text-chart-1 border-chart-1/30",
  Cancelada: "bg-destructive/10 text-destructive border-destructive/30",
};

function ReservationsPage() {
  return (
    <>
      <TopBar title="Reservaciones" subtitle="Gestiona todas las reservas, asignación de habitaciones y estados." />
      <div className="p-6 lg:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {["Todas", "Hoy", "Esta semana", "Pendientes", "Confirmadas"].map((t, i) => (
              <button key={t} className={cn(
                "text-xs px-3 py-1.5 rounded-full border transition",
                i === 0 ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border text-muted-foreground hover:text-foreground"
              )}>{t}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-muted/60 inline-flex items-center gap-2"><Filter className="w-3.5 h-3.5" /> Filtrar</button>
            <button className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-muted/60 inline-flex items-center gap-2"><Download className="w-3.5 h-3.5" /> Exportar</button>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground bg-muted/40">
                  <th className="px-5 py-3 font-medium">Reserva</th>
                  <th className="px-5 py-3 font-medium">Huésped</th>
                  <th className="px-5 py-3 font-medium">Canal</th>
                  <th className="px-5 py-3 font-medium">Habitación</th>
                  <th className="px-5 py-3 font-medium">Check-in</th>
                  <th className="px-5 py-3 font-medium">Check-out</th>
                  <th className="px-5 py-3 font-medium">Huéspedes</th>
                  <th className="px-5 py-3 font-medium">Estado</th>
                  <th className="px-5 py-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reservations.map((r) => (
                  <tr key={r.id} className="hover:bg-muted/30 transition">
                    <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">{r.id}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-hero text-white flex items-center justify-center text-[11px] font-medium">
                          {r.guest.split(" ").map(n=>n[0]).slice(0,2).join("")}
                        </div>
                        <span className="font-medium">{r.guest}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 text-xs">
                        <PlatformIcon platform={r.platform as Platform} size={10} />
                        <span className="text-muted-foreground">{platformMeta[r.platform as Platform].label}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">{r.room}</td>
                    <td className="px-5 py-3.5">{r.checkIn}</td>
                    <td className="px-5 py-3.5">{r.checkOut}</td>
                    <td className="px-5 py-3.5">{r.guests}</td>
                    <td className="px-5 py-3.5">
                      <span className={cn("text-[11px] px-2.5 py-0.5 rounded-full border", statusStyle[r.status])}>{r.status}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium">{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}