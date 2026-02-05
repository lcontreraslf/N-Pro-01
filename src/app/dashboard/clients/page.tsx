
"use client"

import * as React from "react"
import { 
  Plus, 
  Search, 
  MoreVertical, 
  FileText, 
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from "lucide-react"
import { validateRUT, formatRUT } from "@/lib/rut"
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
  TableRow 
} from "@/components/ui/table"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { CurrentDatePill } from "@/components/current-date-pill"

interface Client {
  id: string
  name: string
  rut: string
  industry: string
  status: 'active' | 'inactive' | 'pending'
  contact: string
}

const mockClients: Client[] = [
  { id: '1', name: 'Inversiones Los Andes SpA', rut: '76.123.456-K', industry: 'Finanzas', status: 'active', contact: 'Juan Soto' },
  { id: '2', name: 'TecnoGlobal S.A.', rut: '77.987.654-3', industry: 'Tecnología', status: 'active', contact: 'Maria Paz' },
  { id: '3', name: 'Transportes Rápidos Ltda.', rut: '80.555.444-2', industry: 'Logística', status: 'pending', contact: 'Pedro Díaz' },
  { id: '4', name: 'AgroFértil S.A.', rut: '90.222.333-1', industry: 'Agricultura', status: 'inactive', contact: 'Lucía Pérez' },
]

export default function ClientsPage() {
  const [rutValue, setRutValue] = React.useState("")
  const [isRutValid, setIsRutValid] = React.useState<boolean | null>(null)
  const [searchTerm, setSearchTerm] = React.useState("")

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setRutValue(formatRUT(val))
    if (val.length > 2) {
      setIsRutValid(validateRUT(val))
    } else {
      setIsRutValid(null)
    }
  }

  const filteredClients = mockClients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    client.rut.includes(searchTerm)
  )

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">CRM de Clientes</h1>
          <p className="text-slate-400">Gestione la información tributaria y corporativa de sus mandantes.</p>
        </div>
        <CurrentDatePill />
      </div>

      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 gap-2 h-11">
              <Plus className="w-5 h-5" />
              Nuevo Cliente
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-white/10 text-foreground max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Agregar Nuevo Cliente</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Razón Social</Label>
                <Input id="name" placeholder="Ej: Mi Empresa SpA" className="bg-slate-800 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rut">RUT de la Empresa</Label>
                <div className="relative">
                  <Input
                    id="rut"
                    placeholder="12.345.678-9"
                    value={rutValue}
                    onChange={handleRutChange}
                    className={cn(
                      "bg-slate-800 border-white/10 pr-10",
                      isRutValid === true && "border-primary/50",
                      isRutValid === false && "border-red-500/50"
                    )}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {isRutValid === true && <ShieldCheck className="w-5 h-5 text-primary" />}
                    {isRutValid === false && <AlertCircle className="w-5 h-5 text-red-500" />}
                  </div>
                </div>
                {isRutValid === false && (
                  <p className="text-xs text-red-400 mt-1">RUT inválido. Verifique el dígito verificador.</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industria / Giro</Label>
                <Input id="industry" placeholder="Ej: Servicios Financieros" className="bg-slate-800 border-white/10" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="text-slate-400 hover:bg-white/5">Cancelar</Button>
              <Button disabled={!isRutValid} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                Guardar Cliente
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-slate-800/30 border-white/5 overflow-hidden">
        <CardHeader className="bg-white/5 px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <CardTitle className="text-lg font-bold text-foreground">Listado de Mandantes</CardTitle>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input 
                placeholder="Buscar por nombre o RUT..." 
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
                <TableHead className="text-slate-400 font-bold">Razón Social</TableHead>
                <TableHead className="text-slate-400 font-bold">RUT</TableHead>
                <TableHead className="text-slate-400 font-bold">Giro</TableHead>
                <TableHead className="text-slate-400 font-bold">Estado</TableHead>
                <TableHead className="text-slate-400 font-bold text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                  <TableCell className="py-4">
                    <div className="font-medium text-foreground group-hover:text-primary transition-colors">{client.name}</div>
                    <div className="text-xs text-slate-500">{client.contact}</div>
                  </TableCell>
                  <TableCell className="text-slate-300 font-mono text-sm">{client.rut}</TableCell>
                  <TableCell className="text-slate-300">{client.industry}</TableCell>
                  <TableCell>
                    <Badge 
                      className={cn(
                        "rounded-full px-2.5 py-0.5 border-0 font-medium capitalize",
                        client.status === 'active' ? "bg-primary/10 text-primary" : 
                        client.status === 'pending' ? "bg-orange-500/10 text-orange-500" : "bg-slate-700 text-slate-400"
                      )}
                    >
                      {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-foreground hover:bg-white/5">
                        <FileText size={16} />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-foreground hover:bg-white/5">
                        <ExternalLink size={16} />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-foreground hover:bg-white/5">
                        <MoreVertical size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredClients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-slate-500">
                    No se encontraron clientes que coincidan con su búsqueda.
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
