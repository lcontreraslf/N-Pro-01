"use client"

import * as React from "react"
import { 
  User, 
  Building2, 
  Bell, 
  Shield, 
  CreditCard, 
  Globe,
  Save
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { CurrentDatePill } from "@/components/current-date-pill"

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Configuración</h1>
          <p className="text-slate-400">Personalice su entorno de trabajo y gestione las preferencias del sistema.</p>
        </div>
        <CurrentDatePill />
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-slate-800/50 border border-white/5 p-1 rounded-xl">
          <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2 rounded-lg">
            <User size={16} />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="company" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2 rounded-lg">
            <Building2 size={16} />
            Empresa
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2 rounded-lg">
            <Bell size={16} />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2 rounded-lg">
            <CreditCard size={16} />
            Suscripción
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-slate-800/30 border-white/5">
            <CardHeader>
              <CardTitle className="text-lg text-foreground font-bold">Información Personal</CardTitle>
              <CardDescription className="text-slate-400">Actualice su foto y detalles de contacto.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Nombre Completo</Label>
                  <Input defaultValue="Consultor Senior" className="bg-slate-900 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Correo Electrónico</Label>
                  <Input defaultValue="admin@taxtime.pro" className="bg-slate-900 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Cargo / Especialidad</Label>
                  <Input defaultValue="Estratega Tributario" className="bg-slate-900 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Teléfono</Label>
                  <Input defaultValue="+56 9 1234 5678" className="bg-slate-900 border-white/10" />
                </div>
              </div>
              <Separator className="bg-white/5" />
              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground gap-2">
                  <Save size={16} />
                  Guardar Cambios
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company" className="space-y-6">
          <Card className="bg-slate-800/30 border-white/5">
            <CardHeader>
              <CardTitle className="text-lg text-foreground font-bold">Datos de la Firma</CardTitle>
              <CardDescription className="text-slate-400">Configuración corporativa para reportes y facturación.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Razón Social</Label>
                  <Input defaultValue="TaxTime Consulting Group Chile" className="bg-slate-900 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>RUT Empresa</Label>
                  <Input defaultValue="76.543.210-K" className="bg-slate-900 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Sitio Web</Label>
                  <div className="flex">
                    <span className="bg-slate-700 px-3 flex items-center rounded-l-md border border-r-0 border-white/10 text-slate-400 text-sm">https://</span>
                    <Input defaultValue="taxtime.pro" className="bg-slate-900 border-white/10 rounded-l-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Idioma del Sistema</Label>
                  <Input defaultValue="Español (Chile)" disabled className="bg-slate-900 border-white/10 opacity-50" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground">Actualizar Empresa</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-slate-800/30 border-white/5">
            <CardHeader>
              <CardTitle className="text-lg text-foreground font-bold">Alertas y Notificaciones</CardTitle>
              <CardDescription className="text-slate-400">Controle qué avisos desea recibir en su correo o aplicación.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-foreground">Alertas de Vencimiento</p>
                    <p className="text-xs text-slate-400">Avisar 48 horas antes del plazo de un proyecto.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-foreground">Resumen Semanal</p>
                    <p className="text-xs text-slate-400">Recibir un reporte de horas los días viernes.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-foreground">Actividad de Clientes</p>
                    <p className="text-xs text-slate-400">Notificar cuando un cliente solicita revisión de documentos.</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-white/10">
            <CardHeader>
              <CardTitle className="text-xl text-foreground font-bold">Plan Professional</CardTitle>
              <CardDescription className="text-slate-300">Su suscripción está activa y se renovará el 15/11/2024.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-slate-400 uppercase font-bold">Usuarios</p>
                  <p className="text-xl font-bold text-foreground">12 / 20</p>
                </div>
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-slate-400 uppercase font-bold">Proyectos</p>
                  <p className="text-xl font-bold text-foreground">Ilimitados</p>
                </div>
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-slate-400 uppercase font-bold">Almacenamiento</p>
                  <p className="text-xl font-bold text-foreground">45 GB / 100 GB</p>
                </div>
              </div>
              <Button variant="outline" className="w-full md:w-auto border-white/20 hover:bg-white/5">Gestionar Método de Pago</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
