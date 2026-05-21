import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/app/TopBar";
import { PlatformIcon } from "@/components/app/PlatformIcon";
import { conversations, bookingActivity, platformDistribution, platformMeta } from "@/lib/mock-data";
import { MessageSquare, Clock, CalendarCheck, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

const kpis = [
  { label: "Mensajes pendientes", value: "24", delta: "+8%", up: true, icon: MessageSquare, hint: "vs ayer" },
  { label: "Tiempo prom. respuesta", value: "3m 12s", delta: "−18%", up: true, icon: Clock, hint: "más rápido" },
  { label: "Reservaciones del día", value: "18", delta: "+12%", up: true, icon: CalendarCheck, hint: "vs ayer" },
  { label: "Tasa de conversión", value: "32.6%", delta: "−1.4%", up: false, icon: TrendingUp, hint: "esta semana" },
];

function Dashboard() {
  return (
    <>
      <TopBar title="Buenos días, Armando" subtitle="Esto es lo que pasa hoy en Hotel Paseo de la Presa." />
      <div className="p-6 lg:p-8 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="bg-card rounded-2xl p-5 border border-border shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`inline-flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full ${k.up ? "text-success bg-success/10" : "text-destructive bg-destructive/10"}`}>
                    {k.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {k.delta}
                  </span>
                </div>
                <div className="mt-5">
                  <div className="font-display text-3xl">{k.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{k.label}</div>
                  <div className="text-[11px] text-muted-foreground/70 mt-2">{k.hint}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border shadow-card">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display text-lg">Actividad de reservaciones</h3>
                <p className="text-xs text-muted-foreground">Últimos 7 días</p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <Legend dot="oklch(0.55 0.18 260)" label="Reservas" />
                <Legend dot="oklch(0.78 0.12 75)" label="Ingresos" />
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={bookingActivity}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.55 0.18 260)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="oklch(0.55 0.18 260)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.78 0.12 75)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.78 0.12 75)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="reservas" stroke="oklch(0.55 0.18 260)" strokeWidth={2.5} fill="url(#g1)" />
                  <Area type="monotone" dataKey="ingresos" stroke="oklch(0.78 0.12 75)" strokeWidth={2.5} fill="url(#g2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border shadow-card">
            <h3 className="font-display text-lg">Distribución por plataforma</h3>
            <p className="text-xs text-muted-foreground">Mensajes esta semana</p>
            <div className="h-52 mt-2">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={platformDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3} stroke="none">
                    {platformDistribution.map((p) => (
                      <Cell key={p.key} fill={platformMeta[p.key].color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {platformDistribution.map((p) => (
                <div key={p.key} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: platformMeta[p.key].color }} />
                    <span className="text-foreground/80">{p.name}</span>
                  </div>
                  <span className="text-muted-foreground">{p.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent conversations */}
        <div className="bg-card rounded-2xl border border-border shadow-card">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div>
              <h3 className="font-display text-lg">Conversaciones recientes</h3>
              <p className="text-xs text-muted-foreground">Actualizadas en tiempo real</p>
            </div>
            <Link to="/inbox" className="text-xs text-gold hover:underline">Ver todo →</Link>
          </div>
          <div className="divide-y divide-border">
            {conversations.slice(0, 5).map((c) => (
              <Link to="/inbox" key={c.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/40 transition">
                <div className="w-10 h-10 rounded-full bg-gradient-hero text-white flex items-center justify-center text-xs font-medium shrink-0">
                  {c.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{c.guest}</span>
                    <PlatformIcon platform={c.platform} size={12} />
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{platformMeta[c.platform].label}</span>
                  </div>
                  <div className="text-xs text-muted-foreground truncate mt-0.5">{c.preview}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] text-muted-foreground">{c.time}</div>
                  {c.unread > 0 && (
                    <span className="inline-block mt-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-gold text-gold-foreground">
                      {c.unread}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: dot }} /> {label}
    </span>
  );
}