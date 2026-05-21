export type Platform = "whatsapp" | "instagram" | "messenger" | "booking" | "expedia" | "littlehotelier";

export const platformMeta: Record<Platform, { label: string; color: string; bg: string }> = {
  whatsapp:      { label: "WhatsApp",       color: "#25D366", bg: "rgba(37,211,102,0.12)" },
  instagram:     { label: "Instagram",      color: "#E1306C", bg: "rgba(225,48,108,0.12)" },
  messenger:     { label: "Messenger",      color: "#0084FF", bg: "rgba(0,132,255,0.12)" },
  booking:       { label: "Booking.com",    color: "#003580", bg: "rgba(0,53,128,0.18)" },
  expedia:       { label: "Expedia",        color: "#FFC72C", bg: "rgba(255,199,44,0.18)" },
  littlehotelier:{ label: "Little Hotelier",color: "#00A699", bg: "rgba(0,166,153,0.15)" },
};

export type Message = {
  id: string;
  from: "guest" | "agent";
  text: string;
  time: string;
};

export type Conversation = {
  id: string;
  guest: string;
  initials: string;
  platform: Platform;
  preview: string;
  time: string;
  unread: number;
  status: "Confirmada" | "Pendiente" | "Check-in" | "Cancelada";
  tags: string[];
  checkIn: string;
  checkOut: string;
  room?: string;
  notes: string;
  messages: Message[];
};

export const conversations: Conversation[] = [
  {
    id: "c1", guest: "Sofía Martínez", initials: "SM", platform: "whatsapp",
    preview: "¿Tienen habitación con vista al mar para el viernes?",
    time: "10:42", unread: 2, status: "Pendiente",
    tags: ["VIP", "Luna de miel"], checkIn: "2026-05-23", checkOut: "2026-05-27",
    room: "Suite 502",
    notes: "Cliente recurrente. Prefiere piso alto y almohadas de plumas.",
    messages: [
      { id: "m1", from: "guest", text: "¡Hola! Vi su hotel en Instagram, se ve increíble.", time: "10:30" },
      { id: "m2", from: "agent", text: "¡Hola Sofía! Muchas gracias 🙌 ¿En qué podemos ayudarte?", time: "10:32" },
      { id: "m3", from: "guest", text: "Quería saber si tienen disponibilidad para una suite con vista al mar este viernes.", time: "10:40" },
      { id: "m4", from: "guest", text: "Sería para 4 noches, somos 2 personas.", time: "10:42" },
    ],
  },
  {
    id: "c2", guest: "James Carter", initials: "JC", platform: "booking",
    preview: "Could you confirm the early check-in for tomorrow?",
    time: "10:18", unread: 1, status: "Confirmada",
    tags: ["Early check-in"], checkIn: "2026-05-22", checkOut: "2026-05-25",
    room: "Deluxe 312",
    notes: "Llega en vuelo BA245 a las 11:00. Solicita transporte.",
    messages: [
      { id: "m1", from: "guest", text: "Hi, I booked through Booking last week.", time: "09:55" },
      { id: "m2", from: "agent", text: "Hello James, we've got your reservation confirmed.", time: "10:02" },
      { id: "m3", from: "guest", text: "Could you confirm the early check-in for tomorrow?", time: "10:18" },
    ],
  },
  {
    id: "c3", guest: "Mariana López", initials: "ML", platform: "instagram",
    preview: "¡Gracias por la atención! Nos encantó.",
    time: "09:54", unread: 0, status: "Check-in",
    tags: ["Reseña positiva"], checkIn: "2026-05-19", checkOut: "2026-05-22",
    room: "Junior 208",
    notes: "Aniversario de bodas. Detalle de cortesía entregado.",
    messages: [
      { id: "m1", from: "guest", text: "¡Gracias por la atención! Nos encantó la cena en la terraza.", time: "09:54" },
      { id: "m2", from: "agent", text: "¡Nos alegra mucho, Mariana! Esperamos verlos pronto.", time: "09:58" },
    ],
  },
  {
    id: "c4", guest: "Alexei Romanov", initials: "AR", platform: "expedia",
    preview: "Is breakfast included in the package?",
    time: "Ayer", unread: 0, status: "Confirmada",
    tags: ["Paquete premium"], checkIn: "2026-06-02", checkOut: "2026-06-06",
    room: "Ocean Suite 701",
    notes: "",
    messages: [
      { id: "m1", from: "guest", text: "Is breakfast included in the package?", time: "Ayer 18:22" },
      { id: "m2", from: "agent", text: "Yes, full buffet breakfast is included for both guests.", time: "Ayer 18:40" },
    ],
  },
  {
    id: "c5", guest: "Camila Herrera", initials: "CH", platform: "messenger",
    preview: "¿Aceptan mascotas pequeñas?",
    time: "Ayer", unread: 3, status: "Pendiente",
    tags: ["Pet friendly"], checkIn: "2026-05-30", checkOut: "2026-06-01",
    notes: "Pregunta por política de mascotas.",
    messages: [
      { id: "m1", from: "guest", text: "Hola, vimos su anuncio.", time: "Ayer 16:10" },
      { id: "m2", from: "guest", text: "¿Aceptan mascotas pequeñas?", time: "Ayer 16:11" },
      { id: "m3", from: "guest", text: "Es un yorkshire de 4kg.", time: "Ayer 16:12" },
    ],
  },
  {
    id: "c6", guest: "Tomás Iglesias", initials: "TI", platform: "littlehotelier",
    preview: "Modifiqué la fecha de salida en el portal.",
    time: "Lun", unread: 0, status: "Confirmada",
    tags: ["Extensión"], checkIn: "2026-05-25", checkOut: "2026-05-29",
    room: "Standard 104", notes: "Extendió 2 noches por trabajo.",
    messages: [
      { id: "m1", from: "guest", text: "Modifiqué la fecha de salida en el portal.", time: "Lun 14:02" },
    ],
  },
  {
    id: "c7", guest: "Olivia Brown", initials: "OB", platform: "whatsapp",
    preview: "Thanks for the recommendation!",
    time: "Lun", unread: 0, status: "Cancelada",
    tags: ["Cancelación"], checkIn: "2026-05-20", checkOut: "2026-05-22",
    notes: "Reembolsada por motivo médico.",
    messages: [
      { id: "m1", from: "guest", text: "Thanks for the recommendation!", time: "Lun 11:30" },
    ],
  },
];

export const reservations = [
  { id: "R-10481", guest: "Sofía Martínez",  platform: "whatsapp",   room: "Suite 502",      checkIn: "23 May", checkOut: "27 May", guests: 2, status: "Pendiente",  total: "$1,840" },
  { id: "R-10480", guest: "James Carter",    platform: "booking",    room: "Deluxe 312",     checkIn: "22 May", checkOut: "25 May", guests: 1, status: "Confirmada", total: "$960" },
  { id: "R-10479", guest: "Mariana López",   platform: "instagram",  room: "Junior 208",     checkIn: "19 May", checkOut: "22 May", guests: 2, status: "Check-in",   total: "$720" },
  { id: "R-10478", guest: "Alexei Romanov",  platform: "expedia",    room: "Ocean Suite 701",checkIn: "02 Jun", checkOut: "06 Jun", guests: 2, status: "Confirmada", total: "$2,240" },
  { id: "R-10477", guest: "Tomás Iglesias",  platform: "littlehotelier", room: "Standard 104", checkIn: "25 May", checkOut: "29 May", guests: 1, status: "Confirmada", total: "$540" },
  { id: "R-10476", guest: "Camila Herrera",  platform: "messenger",  room: "—",              checkIn: "30 May", checkOut: "01 Jun", guests: 2, status: "Pendiente",  total: "$420" },
  { id: "R-10475", guest: "Olivia Brown",    platform: "whatsapp",   room: "—",              checkIn: "20 May", checkOut: "22 May", guests: 1, status: "Cancelada",  total: "$0" },
  { id: "R-10474", guest: "Daniel Pérez",    platform: "booking",    room: "Family 405",     checkIn: "10 Jun", checkOut: "15 Jun", guests: 4, status: "Confirmada", total: "$2,100" },
] as const;

export const bookingActivity = [
  { day: "Lun", reservas: 12, ingresos: 4800 },
  { day: "Mar", reservas: 18, ingresos: 6200 },
  { day: "Mié", reservas: 14, ingresos: 5100 },
  { day: "Jue", reservas: 22, ingresos: 7900 },
  { day: "Vie", reservas: 28, ingresos: 10400 },
  { day: "Sáb", reservas: 32, ingresos: 12100 },
  { day: "Dom", reservas: 24, ingresos: 8800 },
];

export const platformDistribution = [
  { name: "WhatsApp", value: 38, key: "whatsapp" as Platform },
  { name: "Booking", value: 24, key: "booking" as Platform },
  { name: "Instagram", value: 14, key: "instagram" as Platform },
  { name: "Expedia", value: 10, key: "expedia" as Platform },
  { name: "Messenger", value: 8, key: "messenger" as Platform },
  { name: "Little Hotelier", value: 6, key: "littlehotelier" as Platform },
];

export const quickReplies = [
  "¡Gracias por contactarnos! ¿En qué podemos ayudarte?",
  "Tenemos disponibilidad para esas fechas, ¿deseas que te envíe las tarifas?",
  "Tu reservación ha sido confirmada ✅",
  "Te enviamos los detalles de check-in por correo.",
];