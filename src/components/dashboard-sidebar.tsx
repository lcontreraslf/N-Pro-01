
"use client"

import * as React from "react"
import { Link, useLocation } from "react-router-dom"
import { 
  LayoutDashboard, 
  Clock, 
  Users, 
  Settings, 
  Briefcase, 
  User,
  ChevronLeft, 
  ChevronRight,
  BarChart3,
  LogOut,
  UserCircle
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent
} from "@/components/ui/tooltip"

interface NavItem {
  title: string
  href: string
  icon: React.ElementType
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Control de Tiempo", href: "/dashboard/time", icon: Clock },
  { title: "CRM Clientes", href: "/dashboard/clients", icon: Users },
  { title: "Proyectos", href: "/dashboard/projects", icon: Briefcase },
  { title: "Usuarios", href: "/dashboard/users", icon: User },
  { title: "Configuración", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar() {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  const { pathname } = useLocation()

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-150 ease-out z-40",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand */}
      <div className="flex items-center h-20 px-6 gap-3">
        <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shrink-0">
          <BarChart3 className="w-6 h-6" />
        </div>
        {!isCollapsed && (
          <span className="text-xl font-bold tracking-tight text-foreground animate-in fade-in duration-100">
            TaxTime <span className="text-primary">Pro</span>
          </span>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-24 w-6 h-6 bg-primary text-primary-foreground rounded-full border border-primary/20 flex items-center justify-center hover:scale-110 transition-transform shadow-lg z-50"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1.5 mt-8">
        <TooltipProvider delayDuration={0}>
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link to={item.href}>
                    <div
                      className={cn(
                        "flex items-center h-12 rounded-xl transition-all duration-100 group relative",
                        isCollapsed ? "justify-center" : "px-4 gap-4",
                        isActive 
                          ? "bg-primary/10 text-primary border-l-4 border-primary" 
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"
                      )}
                    >
                      <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-primary" : "group-hover:text-primary transition-colors")} />
                      {!isCollapsed && <span className="font-medium">{item.title}</span>}
                      {isActive && !isCollapsed && (
                         <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                    </div>
                  </Link>
                </TooltipTrigger>
                {isCollapsed && (
                  <TooltipContent side="right" className="bg-slate-800 border-white/10 text-foreground">
                    {item.title}
                  </TooltipContent>
                )}
              </Tooltip>
            )
          })}
        </TooltipProvider>
      </nav>

      {/* Footer / Profile */}
      <div className="p-4 space-y-4">
        <Separator className="bg-white/5" />
        <div className={cn("flex items-center gap-3", isCollapsed ? "justify-center" : "px-2")}>
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-foreground shrink-0">
            <UserCircle size={28} />
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden animate-in fade-in duration-100">
              <p className="text-sm font-bold text-foreground truncate">Consultor Senior</p>
              <p className="text-xs text-slate-500 truncate">admin@taxtime.pro</p>
            </div>
          )}
        </div>
        {!isCollapsed && (
           <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-400/10 gap-4 h-12 px-4 rounded-xl">
             <LogOut size={20} />
             <span className="font-medium">Cerrar Sesión</span>
           </Button>
        )}
      </div>
    </aside>
  )
}
