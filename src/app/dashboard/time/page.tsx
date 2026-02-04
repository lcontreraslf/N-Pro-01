"use client"

import * as React from "react"
import { 
  Play, 
  Square, 
  History, 
  Calendar, 
  Briefcase,
  Layers,
  MoreVertical,
  CheckCircle2
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function TimeTrackingPage() {
  const [isRunning, setIsRunning] = React.useState(false)
  const [time, setTime] = React.useState(0)
  
  React.useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Registro de Tiempo</h1>
        <p className="text-slate-400">Capture cada minuto de su asesoría para una facturación precisa.</p>
      </div>

      {/* Main Timer Bar */}
      <Card className="bg-slate-800 border-white/10 shadow-xl overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-1 w-full space-y-4">
              <Input 
                placeholder="¿En qué estás trabajando?" 
                className="bg-slate-900 border-white/5 h-12 text-lg focus-visible:ring-primary"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-900/50 rounded-lg border border-white/5">
                  <Briefcase size={18} className="text-primary" />
                  <Select>
                    <SelectTrigger className="border-0 bg-transparent focus:ring-0 h-8 p-0">
                      <SelectValue placeholder="Seleccionar Proyecto" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-white/10">
                      <SelectItem value="p1">Revisión Tributaria 2024</SelectItem>
                      <SelectItem value="p2">Asesoría Legal SpA</SelectItem>
                      <SelectItem value="p3">Auditoría Externa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-900/50 rounded-lg border border-white/5">
                  <Layers size={18} className="text-accent" />
                  <Select>
                    <SelectTrigger className="border-0 bg-transparent focus:ring-0 h-8 p-0">
                      <SelectValue placeholder="Tipo de Tarea" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-white/10">
                      <SelectItem value="t1">Análisis de Documentos</SelectItem>
                      <SelectItem value="t2">Reunión con Cliente</SelectItem>
                      <SelectItem value="t3">Elaboración de Informes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 w-full lg:w-auto justify-between lg:justify-start lg:pl-8 lg:border-l border-white/5">
              <div className="text-center">
                <div className={cn("text-4xl font-mono font-bold transition-all", isRunning ? "text-primary animate-pulse" : "text-slate-500")}>
                  {formatTime(time)}
                </div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Tiempo Transcurrido</p>
              </div>
              <Button 
                onClick={() => setIsRunning(!isRunning)}
                className={cn(
                  "w-16 h-16 rounded-full shadow-lg transition-all duration-300",
                  isRunning 
                    ? "bg-red-500 hover:bg-red-600 text-white shadow-red-500/20" 
                    : "bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/20"
                )}
              >
                {isRunning ? <Square fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Stats */}
        <Card className="bg-slate-800/30 border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Esta Semana
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-3xl font-bold text-white">32.8h</p>
                <p className="text-sm text-slate-500">Total acumulado</p>
              </div>
              <Badge className="bg-primary/10 text-primary border-0 rounded-full">Meta: 40h</Badge>
            </div>
            
            <div className="space-y-3">
              {[
                { day: 'Lun', hours: 7.5 },
                { day: 'Mar', hours: 8.2 },
                { day: 'Mie', hours: 6.1 },
                { day: 'Jue', hours: 7.0 },
                { day: 'Vie', hours: 4.0 },
              ].map((item) => (
                <div key={item.day} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{item.day}</span>
                    <span className="text-white font-medium">{item.hours}h</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${(item.hours/8)*100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Logged Times List */}
        <Card className="lg:col-span-2 bg-slate-800/30 border-white/5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              Entradas de Hoy
            </CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-slate-500 hover:text-white">Ver Historial Completo</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[
                { project: 'Inversiones Los Andes', task: 'Análisis de balances 2023', time: '09:00 - 11:30', duration: '2.5h' },
                { project: 'TecnoGlobal S.A.', task: 'Reunión planificacion tributaria', time: '12:00 - 13:00', duration: '1.0h' },
                { project: 'Asesoría Legal SpA', task: 'Redacción de informes legales', time: '14:30 - 16:30', duration: '2.0h' },
              ].map((log, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center text-green-400">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{log.project}</p>
                      <p className="text-xs text-slate-400">{log.task}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-200">{log.duration}</p>
                      <p className="text-xs text-slate-500">{log.time}</p>
                    </div>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-white">
                      <MoreVertical size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
