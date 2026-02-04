
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Clock, 
  Users, 
  TrendingUp, 
  CheckCircle2,
  AlertCircle,
  CalendarDays
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">Panel de Control</h1>
          <p className="text-slate-400">Resumen general de actividades y rendimiento.</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-800/50 border border-white/5 p-2 rounded-xl">
          <CalendarDays className="text-primary w-5 h-5" />
          <span className="text-sm font-medium text-slate-200">Octubre 2024</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/30 border-white/5 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-400">Horas Registradas</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">164.5h</div>
            <p className="text-xs text-primary flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              +12% vs mes anterior
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-800/30 border-white/5 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-400">Clientes Activos</CardTitle>
            <Users className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">42</div>
            <p className="text-xs text-slate-500 mt-1">
              3 nuevos este mes
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/30 border-white/5 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-400">Proyectos al Día</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">28</div>
            <p className="text-xs text-slate-500 mt-1">
              85% del total
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/30 border-white/5 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-400">Alertas Tributarias</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">5</div>
            <p className="text-xs text-orange-400/80 mt-1">
              Pendientes de revisión
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 bg-slate-800/30 border-white/5 overflow-hidden">
          <CardHeader className="border-b border-white/5 bg-white/5">
            <CardTitle className="text-lg font-bold text-white">Actividad Reciente</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Revisión de IVA - Cliente Exportador</p>
                      <p className="text-xs text-slate-500">Registrado por Juan Pérez • Hace 2 horas</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">2.5h</p>
                    <p className="text-xs text-slate-500">Facturable</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions / Summary */}
        <div className="space-y-8">
          <Card className="bg-slate-800/30 border-white/5">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-white">Accesos Rápidos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <button className="w-full text-left p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all font-medium text-sm">
                + Iniciar Temporizador
              </button>
              <button className="w-full text-left p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent hover:bg-accent/20 transition-all font-medium text-sm">
                + Nuevo Cliente (RUT)
              </button>
              <button className="w-full text-left p-3 rounded-xl bg-slate-700/50 border border-white/5 text-slate-200 hover:bg-slate-700 transition-all font-medium text-sm">
                Generar Reporte Mensual
              </button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/20 to-accent/20 border-white/10 overflow-hidden relative">
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <TrendingUp size={100} />
             </div>
             <CardContent className="pt-6">
                <p className="text-sm font-medium text-primary">Objetivo Mensual</p>
                <div className="mt-4 space-y-2">
                   <div className="flex justify-between text-xs text-slate-300">
                      <span>Progreso de Facturación</span>
                      <span>72%</span>
                   </div>
                   <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '72%' }} />
                   </div>
                </div>
                <p className="mt-4 text-xs text-slate-400">Faltan $4.2M para alcanzar la meta establecida.</p>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
