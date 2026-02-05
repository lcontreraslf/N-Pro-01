"use client"

import * as React from "react"
import { 
  Plus, 
  Search, 
  FolderKanban, 
  Clock, 
  DollarSign, 
  MoreVertical,
  Calendar,
  CheckCircle2,
  CircleDot
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CurrentDatePill } from "@/components/current-date-pill"

const mockProjects = [
  { 
    id: "1", 
    name: "Auditoría Anual 2023", 
    client: "Inversiones Los Andes SpA", 
    status: "active", 
    progress: 65, 
    hours: "120/200",
    deadline: "2024-11-15"
  },
  { 
    id: "2", 
    name: "Planificación Tributaria Internacional", 
    client: "TecnoGlobal S.A.", 
    status: "active", 
    progress: 30, 
    hours: "45/150",
    deadline: "2024-12-01"
  },
  { 
    id: "3", 
    name: "Defensa SII Reclamo #4432", 
    client: "Transportes Rápidos Ltda.", 
    status: "on-hold", 
    progress: 90, 
    hours: "88/90",
    deadline: "2024-10-20"
  },
  { 
    id: "4", 
    name: "Compliance Mensual IVA", 
    client: "AgroFértil S.A.", 
    status: "completed", 
    progress: 100, 
    hours: "12/12",
    deadline: "2024-10-10"
  },
]

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredProjects = mockProjects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.client.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Gestión de Proyectos</h1>
          <p className="text-slate-400">Supervise el avance y presupuesto de sus compromisos tributarios.</p>
        </div>
        <CurrentDatePill />
      </div>

      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 gap-2 h-11">
              <Plus className="w-5 h-5" />
              Nuevo Proyecto
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-white/10 text-foreground max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Crear Proyecto</DialogTitle>
              <DialogDescription className="text-slate-400">Defina los parámetros básicos del encargo profesional.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nombre del Proyecto</Label>
                <Input placeholder="Ej: Auditoría Preventiva" className="bg-slate-800 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Mandante (Cliente)</Label>
                <Select>
                  <SelectTrigger className="bg-slate-800 border-white/10">
                    <SelectValue placeholder="Seleccione un cliente" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/10 text-foreground">
                    <SelectItem value="c1">Inversiones Los Andes SpA</SelectItem>
                    <SelectItem value="c2">TecnoGlobal S.A.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Presupuesto Horas</Label>
                  <Input type="number" placeholder="100" className="bg-slate-800 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Fecha Entrega</Label>
                  <Input type="date" className="bg-slate-800 border-white/10" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="text-slate-400 hover:bg-white/5">Cancelar</Button>
              <Button className="bg-primary text-primary-foreground">Crear Proyecto</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-800/30 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <FolderKanban size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Total Proyectos</p>
                <p className="text-2xl font-bold text-foreground">24</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/30 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Eficiencia Promedio</p>
                <p className="text-2xl font-bold text-foreground">92%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/30 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent/10 text-accent">
                <DollarSign size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Facturación Proyectada</p>
                <p className="text-2xl font-bold text-foreground">$12.4M</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-800/30 border-white/5 overflow-hidden">
        <CardHeader className="bg-white/5 px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <CardTitle className="text-lg font-bold text-foreground">Listado de Proyectos</CardTitle>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input 
                placeholder="Buscar proyecto o cliente..." 
                className="bg-slate-900/50 border-white/10 pl-10 h-10 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white/5 border-white/5">
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-slate-400 font-bold">Proyecto</TableHead>
                <TableHead className="text-slate-400 font-bold">Estado</TableHead>
                <TableHead className="text-slate-400 font-bold">Progreso</TableHead>
                <TableHead className="text-slate-400 font-bold">Horas Uso</TableHead>
                <TableHead className="text-slate-400 font-bold">Vencimiento</TableHead>
                <TableHead className="text-slate-400 font-bold text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow key={project.id} className="border-white/5 hover:bg-white/5 group transition-colors">
                  <TableCell>
                    <div className="font-bold text-foreground">{project.name}</div>
                    <div className="text-xs text-slate-500">{project.client}</div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline"
                      className={project.status === 'active' ? "text-primary border-primary/20 bg-primary/5" : 
                                project.status === 'completed' ? "text-green-400 border-green-400/20 bg-green-400/5" : 
                                "text-orange-400 border-orange-400/20 bg-orange-400/5"}
                    >
                      <div className="flex items-center gap-1.5">
                        {project.status === 'completed' ? <CheckCircle2 size={12} /> : <CircleDot size={12} />}
                        {project.status === 'active' ? 'En Curso' : project.status === 'completed' ? 'Finalizado' : 'En Pausa'}
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell className="w-[200px]">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                        <span>Avance</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-1.5 bg-slate-700" />
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300 font-medium">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-primary" />
                      {project.hours}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-500" />
                      {new Date(project.deadline).toLocaleDateString('es-CL')}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-foreground hover:bg-white/5">
                      <MoreVertical size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
