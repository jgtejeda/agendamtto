"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const DAYS = ["Lunes 20", "Martes 21", "Miércoles 22", "Jueves 23", "Viernes 24"];

export default function Home() {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [selectedDay, setSelectedDay] = useState("");
  const [slots, setSlots] = useState<any[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get("token") || urlParams.get("id");
    if (id) {
      setToken(id);
      fetchUser(id);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async (t: string) => {
    try {
      const res = await fetch(`/api/me?token=${t}`);
      if (!res.ok) throw new Error("Token inválido");
      const data = await res.json();
      setUser(data);
      if (data.estatus === "AGENDADO") setSuccess(true);
    } catch {
      setToken("");
    } finally {
      setLoading(false);
    }
  };

  const fetchSlots = async (day: string) => {
    setSlotsLoading(true);
    setSelectedSlot(null);
    try {
      const res = await fetch(`/api/citas?day=${encodeURIComponent(day)}`);
      const data = await res.json();
      setSlots(data);
    } catch {
      setSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleDaySelect = (day: string) => {
    setSelectedDay(day);
    fetchSlots(day);
  };

  const handleBook = async () => {
    if (!selectedSlot) return;
    setBooking(true);
    setError("");
    try {
      const res = await fetch("/api/citas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, citaId: selectedSlot.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al agendar");
      setUser((u: any) => ({ ...u, estatus: "AGENDADO" }));
      setSuccess(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
          <p className="text-slate-400">Cargando tu espacio...</p>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="flex h-screen items-center justify-center p-4">
        <div className="glass max-w-md w-full p-8 rounded-3xl text-center space-y-6">
          <AlertCircle className="w-16 h-16 text-rose-400 mx-auto" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
            Acceso no válido
          </h1>
          <p className="text-slate-400">
            Por favor, usa el enlace personalizado que enviamos a tu correo institucional.
          </p>
        </div>
      </div>
    );
  }

  if (success) {
    const cita = user?.citas?.[0];
    return (
      <div className="flex h-screen items-center justify-center p-4">
        <div className="glass max-w-md w-full p-10 rounded-[2rem] text-center space-y-6">
          <CheckCircle className="w-20 h-20 text-emerald-400 mx-auto animate-bounce" />
          <div className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
            SECTURI • Mantenimiento 2026
          </div>
          <h2 className="text-3xl font-bold">¡Listo, {user?.nombre?.split(" ")[0]}!</h2>
          <p className="text-slate-400">Tu cita quedó agendada. Te enviamos los detalles a tu correo.</p>
          {cita && (
            <div className="bg-white/5 rounded-2xl p-5 space-y-3 text-left">
              <div className="flex items-center gap-3">
                <Calendar className="text-cyan-400 w-5 h-5 flex-shrink-0" />
                <span className="font-semibold">{cita.fecha} de Abril, 2026</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-cyan-400 w-5 h-5 flex-shrink-0" />
                <span className="font-semibold">{cita.hora} hrs</span>
              </div>
            </div>
          )}
          <p className="text-slate-500 text-sm">Preséntate puntualmente en la oficina de soporte.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl min-h-screen flex flex-col items-center justify-center">
      <div className="glass w-full p-8 md:p-12 rounded-[2.5rem] shadow-2xl space-y-10">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-4">
            <img 
              src="https://sectur.guanajuato.gob.mx/wp-content/uploads/2024/09/logo-turismoeidentidad-gto-300x103.png" 
              alt="SECTUR Guanajuato" 
              className="h-24 md:h-28 object-contain drop-shadow-2xl"
            />
          </div>
          <div className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium uppercase tracking-widest">
            Soporte Técnico • Mantenimiento 2026
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            Hola, {user?.nombre?.split(" ")[0] ?? "Usuario"} 👋
          </h1>
          <p className="text-slate-400 text-lg">
            Elige el día y horario ideal para el mantenimiento de tu equipo.
          </p>
        </div>

        {/* Selector de Días */}
        <div>
          <p className="text-xs uppercase text-slate-500 tracking-widest mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Selecciona un día
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {DAYS.map((day) => (
              <button
                key={day}
                onClick={() => handleDaySelect(day)}
                className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
                  selectedDay === day
                    ? "bg-cyan-500 border-cyan-400 text-slate-950 font-bold shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                <div className="text-xs opacity-60 uppercase tracking-widest mb-1">Abril</div>
                <div className="font-semibold">{day}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selector de Horas */}
        {selectedDay && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <p className="text-xs uppercase text-slate-500 tracking-widest flex items-center gap-2">
              <Clock className="w-4 h-4" /> Selecciona un horario
            </p>
            {slotsLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {slots.map((slot) => {
                  const isOcupada = slot.ocupada;
                  const isSelected = selectedSlot?.id === slot.id;
                  return (
                    <button
                      key={slot.id}
                      disabled={isOcupada}
                      onClick={() => !isOcupada && setSelectedSlot(slot)}
                      className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                        isOcupada
                          ? "bg-slate-900 border-white/5 text-slate-600 cursor-not-allowed line-through"
                          : isSelected
                          ? "bg-cyan-500 border-cyan-400 text-slate-950 font-bold shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                          : "bg-white/5 border-white/10 hover:border-cyan-500/50 hover:bg-white/10 cursor-pointer"
                      }`}
                    >
                      {slot.hora}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Botón Confirmar */}
        <button
          onClick={handleBook}
          disabled={!selectedSlot || booking}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg shadow-xl hover:shadow-cyan-500/20 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-3"
        >
          {booking ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Agendando...
            </>
          ) : (
            "Confirmar Reservación"
          )}
        </button>
      </div>
    </main>
  );
}
