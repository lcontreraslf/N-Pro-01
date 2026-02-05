
"use client"

import * as React from "react"
import { 
  Plus, 
  History, 
  Calendar, 
  Briefcase,
  Layers,
  MoreVertical,
} from "lucide-react"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CurrentDatePill } from "@/components/current-date-pill"

export default function TimeTrackingPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Registro de Tiempo</h1>
          <p className="text-slate-400">Registre manualmente sus horas de asesoría y gestión.</p>
        </div>
        <CurrentDatePill />
      </div>

      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 gap-2 h-11">
              <Plus className="w-5 h-5" />
              Nueva Entrada
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-white/10 text-foreground max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Registrar Horas</DialogTitle>
              <DialogDescription className="text-slate-400">
                Ingrese el detalle de la actividad realizada para su posterior facturación.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="description">Descripción de la Tarea</Label>
                <Textarea
                  id="description"
                  placeholder="Ej: Análisis de balances trimestrales..."
                  className="bg-slate-800 border-white/10 min-h-[100px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Proyecto / Cliente</Label>
                  <Select>
                    <SelectTrigger className="bg-slate-800 border-white/10">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-white/10">
                      <SelectItem value="p1">Inversiones Los Andes</SelectItem>
                      <SelectItem value="p2">TecnoGlobal S.A.</SelectItem>
                      <SelectItem value="p3">Asesoría Legal SpA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tipo de Tarea</Label>
                  <Select>
                    <SelectTrigger className="bg-slate-800 border-white/10">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-white/10">
                      <SelectItem value="t1">Análisis Tributario</SelectItem>
                      <SelectItem value="t2">Reunión Cliente</SelectItem>
                      <SelectItem value="t3">Redacción Informe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Fecha</Label>
                  <Input
                    id="date"
                    type="date"
                    defaultValue={new Date().toISOString().split('T')[0]}
                    className="bg-slate-800 border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours">Horas (Decimal)</Label>
                  <Input
                    id="hours"
                    type="number"
                    step="0.25"
                    placeholder="Ej: 2.5"
                    className="bg-slate-800 border-white/10"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="text-slate-400 hover:bg-white/5">Cancelar</Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">Guardar Registro</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Stats Summary */}
        <Card className="bg-slate-800/30 border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Resumen Semanal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-3xl font-bold text-foreground">32.8h</p>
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
                    <span className="text-foreground font-medium">{item.hours}h</span>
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
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 bg-white/5 py-4">
            <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              Entradas Recientes
            </CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-slate-500 hover:text-foreground">Ver Historial</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[
                { project: 'Inversiones Los Andes', task: 'Análisis de balances 2023', date: 'Hoy', duration: '2.5h', type: 'Análisis' },
                { project: 'TecnoGlobal S.A.', task: 'Reunión planificación tributaria', date: 'Hoy', duration: '1.0h', type: 'Reunión' },
                { project: 'Asesoría Legal SpA', task: 'Redacción de informes legales', date: 'Ayer', duration: '2.0h', type: 'Informe' },
                { project: 'Inversiones Los Andes', task: 'Revisión reparos SII', date: 'Ayer', duration: '4.5h', type: 'Análisis' },
              ].map((log, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-xl bg-slate-700/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      {log.type === 'Reunión' ? <Briefcase size={18} /> : <Layers size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{log.project}</p>
                      <p className="text-xs text-slate-400">{log.task}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{log.duration}</p>
                      <p className="text-[10px] uppercase tracking-wider text-slate-500">{log.date}</p>
                    </div>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-foreground">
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
