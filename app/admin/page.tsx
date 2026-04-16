"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  Mail, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Loader2, 
  Send,
  Upload,
  UserPlus,
  Trash2,
  CalendarX,
  LogOut
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [invitingAll, setInvitingAll] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [bulkData, setBulkData] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/usuarios");
      const data = await res.json();
      setUsers(data);
    } catch (e) {
      console.error("Error al cargar usuarios", e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleLiberar = async (userId: number) => {
    if (!confirm("¿Estás seguro de liberar este horario? El usuario volverá a estatus PENDIENTE.")) return;
    setActionLoading(userId);
    try {
      const res = await fetch("/api/admin/citas/liberar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      if (res.ok) {
        alert("Cita liberada y horario disponible nuevamente");
        fetchUsers();
      } else {
        const data = await res.json();
        throw new Error(data.error);
      }
    } catch (e: any) {
      alert("Error: " + e.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm("¿ESTÁS SEGURO? Esta acción es irreversible y eliminará al usuario y su cita si la tiene.")) return;
    setActionLoading(userId);
    try {
      const res = await fetch(`/api/admin/usuarios/${userId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Usuario eliminado correctamente");
        fetchUsers();
      } else {
        const data = await res.json();
        throw new Error(data.error);
      }
    } catch (e: any) {
      alert("Error: " + e.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleInvite = async (userId: number | null = null) => {
    if (userId === null) setInvitingAll(true);
    else setActionLoading(userId);

    try {
      const res = await fetch("/api/admin/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userId ? { userId } : { all: true }),
      });
      if (res.ok) alert("Invitación(es) enviada(s) con éxito");
      else throw new Error("Error al enviar");
    } catch (e) {
      alert("Error al enviar correos");
    } finally {
      if (userId === null) setInvitingAll(false);
      else setActionLoading(null);
    }
  };

  const handleBulkImport = async () => {
    try {
      const res = await fetch("/api/admin/usuarios/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: bulkData }),
      });
      const result = await res.json();
      if (res.ok) {
        alert(result.message);
        setBulkData("");
        setShowBulk(false);
        fetchUsers();
      } else throw new Error(result.error);
    } catch (e: any) {
      alert("Error: " + e.message);
    }
  };

  const stats = {
    total: users.length,
    agendados: users.filter(u => u.estatus === "AGENDADO").length,
    pendientes: users.filter(u => u.estatus === "PENDIENTE").length,
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Admin */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <img 
              src="https://sectur.guanajuato.gob.mx/wp-content/uploads/2024/09/logo-turismoeidentidad-gto-300x103.png" 
              alt="SECTUR" 
              className="h-16 object-contain"
            />
            <div className="w-px h-12 bg-white/10 hidden md:block" />
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Panel Administrativo
              </h1>
              <p className="text-slate-400">Gestiona los usuarios y monitorea el avance del mantenimiento.</p>
            </div>
          </div>
          <div className="flex gap-3 text-sm">
            <button 
              onClick={() => setShowBulk(!showBulk)}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Upload className="w-4 h-4" /> Importar Usuarios
            </button>
            <button 
              onClick={() => handleInvite()}
              disabled={invitingAll}
              className="px-6 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              {invitingAll ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
              Enviar Todas las Invitaciones
            </button>
            <button 
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-all ml-2"
              title="Cerrar Sesión"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard icon={<Users className="text-blue-400" />} label="Total Usuarios" value={stats.total} borderColor="border-l-blue-500" />
          <StatCard icon={<CheckCircle className="text-emerald-400" />} label="Agendados" value={stats.agendados} borderColor="border-l-emerald-500" />
          <StatCard icon={<Clock className="text-amber-400" />} label="Pendientes" value={stats.pendientes} borderColor="border-l-amber-500" />
        </div>

        {/* Bulk Import Section */}
        {showBulk && (
          <div className="glass p-8 rounded-[3xl] space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <UserPlus className="text-cyan-400" /> Carga Masiva
              </h3>
              <button onClick={() => setShowBulk(false)} className="text-slate-500 hover:text-white">✕</button>
            </div>
            <p className="text-sm text-slate-400">Pega tu lista del Excel: <b>"Correo, Nombre"</b> (uno por línea)</p>
            <textarea 
              value={bulkData}
              onChange={(e) => setBulkData(e.target.value)}
              placeholder="david.gonzalez@guanajuato.gob.mx, DAVID CHARLIE GONZÁLEZ IBARRA"
              className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-mono focus:ring-2 focus:ring-cyan-500 outline-none"
            />
            <button 
              onClick={handleBulkImport}
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold transition-all shadow-lg shadow-blue-500/20"
            >
              Procesar e Importar
            </button>
          </div>
        )}

        {/* Search & Filter (To be added) */}

        {/* Users Table */}
        <div className="glass rounded-[2rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-6 py-4 text-xs uppercase tracking-wider text-slate-500 font-bold">Usuario</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-wider text-slate-500 font-bold">Estatus</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-wider text-slate-500 font-bold">Cita</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-wider text-slate-500 font-bold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-semibold">{user.nombre}</div>
                      <div className="text-xs text-slate-500">{user.correo}</div>
                      <div className="text-[10px] text-slate-600 mt-1">{user.area || 'Sin área'}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        user.estatus === "AGENDADO" 
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {user.estatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {user.citas?.[0] ? (
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-1"><Calendar className="w-3 h-3 text-cyan-400" /> {user.citas[0].fecha}</div>
                          <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> {user.citas[0].hora} hrs</div>
                        </div>
                      ) : (
                        <span className="text-slate-600 text-xs">Sin cita</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {user.estatus === "AGENDADO" && (
                          <button 
                            onClick={() => handleLiberar(user.id)}
                            disabled={actionLoading === user.id}
                            className="p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 transition-all"
                            title="Liberar Horario"
                          >
                            {actionLoading === user.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarX className="w-4 h-4" />}
                          </button>
                        )}
                        <button 
                          onClick={() => window.open(`/?token=${user.token}`, '_blank')}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                          title="Ver como usuario"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleInvite(user.id)}
                          disabled={actionLoading === user.id}
                          className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-all"
                          title="Reenviar invitación"
                        >
                          {actionLoading === user.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(user.id)}
                          disabled={actionLoading === user.id}
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-all"
                          title="Eliminar Usuario"
                        >
                          {actionLoading === user.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

function StatCard({ icon, label, value, borderColor }: { icon: any, label: string, value: number, borderColor: string }) {
  return (
    <div className={`glass p-6 rounded-3xl border-l-4 ${borderColor}`}>
      <div className="flex items-center justify-between mb-2">
        {icon}
        <span className="text-2xl font-black">{value}</span>
      </div>
      <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">{label}</div>
    </div>
  );
}
