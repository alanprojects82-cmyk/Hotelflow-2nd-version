import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, Inbox, CalendarCheck, Users, Settings, LogOut, Hotel, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/lib/theme";

const links = [
  { to: "/dashboard",    label: "Dashboard",     icon: LayoutDashboard },
  { to: "/inbox",        label: "Inbox unificado", icon: Inbox, badge: 6 },
  { to: "/reservations", label: "Reservaciones", icon: CalendarCheck },
  { to: "/crm",          label: "CRM Clientes",  icon: Users },
] as const;

export function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="px-5 py-5 flex items-center gap-3 border-b border-sidebar-border">
        <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold">
          <Hotel className="w-5 h-5 text-gold-foreground" />
        </div>
        <div>
          <div className="font-display text-lg leading-tight">HotelFlow</div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-sidebar-foreground/60">Guest Experience</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {links.map((l) => {
          const active = path === l.to || path.startsWith(l.to + "/");
          const Icon = l.icon;
          return (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/60",
              )}
            >
              <span className={cn("w-1 h-6 rounded-full transition-all", active ? "bg-gold" : "bg-transparent")} />
              <Icon className="w-4 h-4" />
              <span className="flex-1">{l.label}</span>
              {"badge" in l && l.badge ? (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-gold text-gold-foreground">
                  {l.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-4 space-y-2">
        <div className="glass-dark rounded-xl p-4">
          <div className="text-xs text-sidebar-foreground/70">Plan Premium</div>
          <div className="text-sm font-medium mt-1">Hotel Paseo de la Presa.</div>
          <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-gradient-gold" style={{ width: "68%" }} />
          </div>
          <div className="mt-2 text-[11px] text-sidebar-foreground/60">680 / 1000 mensajes</div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={toggle}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs text-sidebar-foreground/80 hover:bg-sidebar-accent/60 transition"
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {theme === "dark" ? "Claro" : "Oscuro"}
          </button>
          <Link
            to="/dashboard"
            className="flex items-center justify-center px-3 py-2 rounded-lg text-sidebar-foreground/80 hover:bg-sidebar-accent/60 transition"
          >
            <Settings className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => { try { localStorage.removeItem("hf-auth"); } catch {} navigate({ to: "/login" }); }}
            className="flex items-center justify-center px-3 py-2 rounded-lg text-sidebar-foreground/80 hover:bg-sidebar-accent/60 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}