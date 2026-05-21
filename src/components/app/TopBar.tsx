import React, { useState } from "react";
import { Search, Bell, Plus, X } from "lucide-react";

type TopBarProps = {
  title: string;
  subtitle?: string;
  searchTerm?: string;
  setSearchTerm?: React.Dispatch<React.SetStateAction<string>>;
};

export function TopBar({
  title,
  subtitle,
  searchTerm = "",
  setSearchTerm,
}: TopBarProps) {
  const [openReservation, setOpenReservation] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);

  return (
    <>
      {/* TOPBAR */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-6 lg:px-8 py-5 border-b border-border bg-background">

        {/* LEFT */}
        <div className="min-w-0">
          <h1 className="font-display text-2xl lg:text-3xl text-foreground">
            {title}
          </h1>

          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">
              {subtitle}
            </p>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">

          {/* SEARCH */}
          <div className="hidden md:flex items-center gap-2 w-72 px-3 py-2 rounded-xl border border-border bg-muted/40">

            <Search className="w-4 h-4 text-muted-foreground shrink-0" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm?.(e.target.value)}
              placeholder="Buscar huéspedes o reservas..."
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>

          {/* NOTIFICATIONS */}
          <div className="relative">

            <button
              onClick={() => setOpenNotifications(!openNotifications)}
              className="relative w-10 h-10 rounded-xl border border-border hover:bg-muted/50 flex items-center justify-center transition"
            >
              <Bell className="w-4 h-4 text-foreground" />

              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-yellow-400" />
            </button>

            {/* DROPDOWN */}
            {openNotifications && (
              <div className="absolute right-0 top-14 w-96 rounded-2xl border border-border bg-background shadow-2xl overflow-hidden z-50">

                <div className="px-5 py-4 border-b border-border">
                  <h3 className="text-lg font-semibold text-foreground">
                    Notificaciones
                  </h3>

                  <p className="text-sm text-muted-foreground mt-1">
                    Actividad reciente del hotel
                  </p>
                </div>

                <div className="max-h-[400px] overflow-y-auto">

                  <NotificationItem
                    title="Nueva reservación pendiente"
                    text="Armando Rodríguez solicitó una habitación vía WhatsApp."
                  />

                  <NotificationItem
                    title="Mensaje sin responder"
                    text="Cliente esperando respuesta desde Booking."
                  />

                  <NotificationItem
                    title="Check-in próximo"
                    text="Reserva programada para hoy a las 3:00 PM."
                  />

                </div>

                <div className="px-5 py-3 border-t border-border bg-muted/20">
                  <button className="text-sm text-yellow-500 hover:underline">
                    Ver todas las notificaciones
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* NEW RESERVATION */}
          <button
            onClick={() => setOpenReservation(true)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-gold text-gold-foreground text-sm font-medium shadow-gold hover:opacity-95 transition"
          >
            <Plus className="w-4 h-4" />
            Nueva reserva
          </button>

          {/* PROFILE */}
          <div className="w-10 h-10 rounded-full bg-gradient-hero text-white flex items-center justify-center text-sm font-medium">
            AR
          </div>

        </div>
      </header>

      {/* NOTIFICATION OVERLAY */}
      {openNotifications && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpenNotifications(false)}
        />
      )}

      {/* RESERVATION MODAL */}
      {openReservation && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="w-full max-w-2xl rounded-2xl border border-border bg-background shadow-2xl overflow-hidden">

            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">

              <div>
                <h2 className="text-2xl font-semibold text-foreground">
                  Nueva Reserva
                </h2>

                <p className="text-sm text-muted-foreground mt-1">
                  Registra una nueva reservación para un huésped.
                </p>
              </div>

              <button
                onClick={() => setOpenReservation(false)}
                className="w-10 h-10 rounded-lg hover:bg-muted/60 flex items-center justify-center transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* FORM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">

              <Input
                label="Nombre del huésped"
                placeholder="Ej. Armando Rodríguez"
              />

              <Input
                label="Teléfono"
                placeholder="+52 473..."
              />

              <Input
                label="Check-in"
                type="date"
              />

              <Input
                label="Check-out"
                type="date"
              />

              <Select
                label="Plataforma"
                options={[
                  "WhatsApp",
                  "Instagram",
                  "Messenger",
                  "Booking",
                  "Expedia",
                  "Little Hotelier",
                ]}
              />

              <Select
                label="Habitación"
                options={[
                  "Suite Deluxe",
                  "Habitación Ejecutiva",
                  "Junior Suite",
                  "Master Suite",
                ]}
              />

              <div className="md:col-span-2">
                <label className="text-sm text-muted-foreground">
                  Notas adicionales
                </label>

                <textarea
                  rows={4}
                  placeholder="Agregar observaciones..."
                  className="mt-2 w-full rounded-xl border border-border bg-muted/30 px-4 py-3 outline-none focus:ring-2 focus:ring-gold resize-none"
                />
              </div>

            </div>

            {/* FOOTER */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">

              <button
                onClick={() => setOpenReservation(false)}
                className="px-4 py-2 rounded-xl border border-border hover:bg-muted/50 transition"
              >
                Cancelar
              </button>

              <button
                onClick={() => setOpenReservation(false)}
                className="px-5 py-2 rounded-xl bg-gradient-gold text-gold-foreground font-medium shadow-gold hover:opacity-95 transition"
              >
                Guardar reserva
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

/* COMPONENTS */

function NotificationItem({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="px-5 py-4 border-b border-border hover:bg-muted/40 transition cursor-pointer">

      <p className="text-sm font-medium text-foreground">
        {title}
      </p>

      <p className="text-xs text-muted-foreground mt-1">
        {text}
      </p>

    </div>
  );
}

function Input({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-sm text-muted-foreground">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-border bg-muted/30 px-4 py-3 outline-none focus:ring-2 focus:ring-gold"
      />
    </div>
  );
}

function Select({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <div>
      <label className="text-sm text-muted-foreground">
        {label}
      </label>

      <select className="mt-2 w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 outline-none focus:ring-2 focus:ring-gold">

        {options.map((option) => (
          <option
            key={option}
            className="bg-background text-foreground"
          >
            {option}
          </option>
        ))}

      </select>
    </div>
  );
}