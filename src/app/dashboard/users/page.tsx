"use client"

import * as React from "react"
import { Plus, Search, MoreVertical, Shield, User, UserCog } from "lucide-react"

import { CurrentDatePill } from "@/components/current-date-pill"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type UserRole = "admin" | "manager" | "consultant" | "viewer"
type UserStatus = "active" | "invited" | "suspended"

interface AppUser {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
}

const mockUsers: AppUser[] = [
  { id: "u1", name: "Consultor Senior", email: "admin@taxtime.pro", role: "admin", status: "active" },
  { id: "u2", name: "María Paz", email: "mpaz@taxtime.pro", role: "manager", status: "active" },
  { id: "u3", name: "Juan Soto", email: "jsoto@taxtime.pro", role: "consultant", status: "active" },
  { id: "u4", name: "Invitado Auditoría", email: "invite.audit@taxtime.pro", role: "viewer", status: "invited" },
]

function roleLabel(role: UserRole) {
  switch (role) {
    case "admin":
      return "Administrador"
    case "manager":
      return "Jefatura"
    case "consultant":
      return "Consultor"
    case "viewer":
      return "Lector"
  }
}

function statusLabel(status: UserStatus) {
  switch (status) {
    case "active":
      return "Activo"
    case "invited":
      return "Invitado"
    case "suspended":
      return "Suspendido"
  }
}

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredUsers = mockUsers.filter((u) => {
    const q = searchTerm.toLowerCase()
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
  })

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Usuarios</h1>
          <p className="text-slate-400">Administre accesos, roles y estados de los miembros del equipo.</p>
        </div>
        <CurrentDatePill />
      </div>

      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 gap-2 h-11">
              <Plus className="w-5 h-5" />
              Nuevo Usuario
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-white/10 text-foreground max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Invitar Usuario</DialogTitle>
              <DialogDescription className="text-slate-400">
                Envíe una invitación y defina el rol inicial del usuario.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nombre</Label>
                <Input placeholder="Ej: Ana López" className="bg-slate-800 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="ana@empresa.cl" className="bg-slate-800 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Rol</Label>
                <Select defaultValue="consultant">
                  <SelectTrigger className="bg-slate-800 border-white/10">
                    <SelectValue placeholder="Seleccione un rol" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/10 text-foreground">
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="manager">Jefatura</SelectItem>
                    <SelectItem value="consultant">Consultor</SelectItem>
                    <SelectItem value="viewer">Lector</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="text-slate-400 hover:bg-white/5">
                Cancelar
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                Enviar Invitación
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-slate-800/30 border-white/5 overflow-hidden">
        <CardHeader className="bg-white/5 px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <CardTitle className="text-lg font-bold text-foreground">Equipo</CardTitle>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="Buscar por nombre o email..."
                className="bg-slate-900/50 border-white/10 pl-10 h-10 rounded-lg text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-slate-400 font-bold">Usuario</TableHead>
                <TableHead className="text-slate-400 font-bold">Rol</TableHead>
                <TableHead className="text-slate-400 font-bold">Estado</TableHead>
                <TableHead className="text-slate-400 font-bold text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredUsers.map((u) => (
                <TableRow key={u.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-700/50 flex items-center justify-center text-primary">
                        <User size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-foreground truncate">{u.name}</div>
                        <div className="text-xs text-slate-500 truncate">{u.email}</div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      className={cn(
                        "rounded-full px-2.5 py-0.5 border-0 font-medium",
                        u.role === "admin"
                          ? "bg-primary/10 text-primary"
                          : u.role === "manager"
                            ? "bg-accent/10 text-accent"
                            : u.role === "consultant"
                              ? "bg-blue-500/10 text-blue-400"
                              : "bg-slate-700 text-slate-300"
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {u.role === "admin" ? <Shield size={12} /> : <UserCog size={12} />}
                        {roleLabel(u.role)}
                      </span>
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <Badge
                      className={cn(
                        "rounded-full px-2.5 py-0.5 border-0 font-medium",
                        u.status === "active"
                          ? "bg-primary/10 text-primary"
                          : u.status === "invited"
                            ? "bg-orange-500/10 text-orange-400"
                            : "bg-red-500/10 text-red-400"
                      )}
                    >
                      {statusLabel(u.status)}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-slate-500 hover:text-foreground hover:bg-white/5"
                      aria-label="Acciones"
                    >
                      <MoreVertical size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="h-32 text-center text-slate-500">
                    No se encontraron usuarios que coincidan con su búsqueda.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

