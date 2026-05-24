import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Hotel, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("recepcion@hotelcostadelsol.com");
  const [password, setPassword] = useState("hotelflow");
  const [loading, setLoading] = useState(false);

 const submit = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  setLoading(false);

  if (error) {
    toast.error("Correo o contraseña incorrectos");
    return;
  }

  toast.success("Bienvenido a HotelFlow");

  navigate({ to: "/dashboard" });
};

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-hero flex items-center justify-center p-4">
      {/* Decorative orbs */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-gold/20 blur-3xl animate-float" />
      <div className="absolute -bottom-32 -right-20 w-[420px] h-[420px] rounded-full bg-chart-1/30 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.08),transparent_60%)]" />

      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Brand side */}
        <div className="text-white space-y-6 hidden lg:block">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-xs tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-gold" /> Plataforma SaaS hotelera
          </div>
          <h1 className="font-display text-5xl xl:text-6xl leading-[1.05]">
            Toda la conversación con tus huéspedes,
            <span className="block text-gradient-gold mt-2">en un solo lugar.</span>
          </h1>
          <p className="text-white/70 text-base max-w-md">
            HotelFlow centraliza WhatsApp, Instagram, Messenger, Booking, Expedia y Little Hotelier
            en una experiencia premium diseñada para hoteleros.
          </p>
          <div className="flex items-center gap-6 pt-4">
            {["WhatsApp", "Booking", "Instagram", "Expedia", "Messenger"].map((p) => (
              <span key={p} className="text-xs text-white/50 tracking-widest uppercase">{p}</span>
            ))}
          </div>
        </div>

        {/* Glass card */}
        <div className="glass-dark rounded-3xl p-8 sm:p-10 shadow-elegant">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold">
              <Hotel className="w-5 h-5 text-gold-foreground" />
            </div>
            <div className="text-white">
              <div className="font-display text-xl leading-none">HotelFlow</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/50 mt-1">Acceso al staff</div>
            </div>
          </div>

          <h2 className="font-display text-2xl text-white mb-1">Bienvenido de nuevo</h2>
          <p className="text-sm text-white/60 mb-7">Ingresa con tu cuenta corporativa del hotel.</p>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="text-[11px] uppercase tracking-wider text-white/60">Email</span>
              <div className="mt-1.5 flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 focus-within:border-gold/60 transition">
                <Mail className="w-4 h-4 text-white/50" />
                <input
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent flex-1 text-sm text-white placeholder:text-white/30 outline-none"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-wider text-white/60">Contraseña</span>
              <div className="mt-1.5 flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 focus-within:border-gold/60 transition">
                <Lock className="w-4 h-4 text-white/50" />
                <input
                  type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="bg-transparent flex-1 text-sm text-white placeholder:text-white/30 outline-none"
                />
              </div>
            </label>

            <div className="flex items-center justify-between text-xs text-white/60">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="accent-[oklch(0.78_0.12_75)]" defaultChecked /> Recordarme
              </label>
              <a href="#" className="hover:text-gold transition">¿Olvidaste tu contraseña?</a>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-gold text-gold-foreground font-medium shadow-gold hover:opacity-95 transition disabled:opacity-60"
            >
              {loading ? "Ingresando…" : "Entrar al dashboard"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[11px] text-center text-white/40 mt-6">
            Acceso restringido al personal del hotel · v2.4.1
          </p>
        </div>
      </div>
    </div>
  );
}