
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Users, ShieldCheck, ChevronRight, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="px-6 h-20 flex items-center justify-between border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <BarChart3 className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">TaxTime <span className="text-primary">Pro</span></span>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="border-primary/20 hover:bg-primary/10 hover:text-primary">
            Acceder al Sistema
          </Button>
        </Link>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute top-1/2 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
          </div>

          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative">
            <div className="flex-1 space-y-8 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Optimizado para Consultoras en Chile
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white">
                Gestión de Tiempos <br />
                <span className="text-primary">Consultora Tributaria</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-xl mx-auto md:mx-0">
                La plataforma SaaS definitiva para el control de horas, gestión de clientes con RUT validado y reportabilidad avanzada para firmas tributarias de alto rendimiento.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 h-14 text-lg font-semibold group">
                    Comenzar ahora
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="ghost" className="text-slate-200 hover:bg-white/5 h-14 px-8 text-lg font-medium">
                  Ver demo
                </Button>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-md md:max-w-none">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/20 aspect-video md:aspect-square lg:aspect-[4/3]">
                {heroImg && (
                  <Image 
                    src={heroImg.imageUrl} 
                    alt={heroImg.description} 
                    fill 
                    className="object-cover"
                    data-ai-hint={heroImg.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 px-6 bg-slate-900/50 border-y border-white/5">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Diseñado para la eficiencia</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Nuestra suite de herramientas está específicamente diseñada para los desafíos del cumplimiento tributario moderno.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-slate-800/50 border-white/5 hover:border-primary/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    <Clock className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-white">Registro de Tiempo</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 leading-relaxed">
                    Control preciso de horas por proyecto, tarea y consultor con cronómetros integrados y reportes automáticos.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-white/5 hover:border-accent/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-white">CRM de Clientes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 leading-relaxed">
                    Gestión centralizada de clientes con validación automática de RUT chileno para asegurar datos exactos.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-white/5 hover:border-primary/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-white">Seguridad Corporativa</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 leading-relaxed">
                    Estructura robusta de roles y permisos para proteger la confidencialidad de la información tributaria de sus clientes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Footer Section */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-white/10 space-y-8">
            <h2 className="text-4xl font-bold text-white">¿Listo para transformar su consultora?</h2>
            <p className="text-slate-400 text-lg">Únase a las firmas líderes que ya utilizan TaxTime Pro para optimizar su facturación y productividad.</p>
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-12 text-lg font-bold rounded-xl shadow-lg shadow-primary/20">
                Acceder ahora
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          <span className="font-bold text-white">TaxTime Pro</span>
        </div>
        <p className="text-slate-500 text-sm">© 2024 TaxTime Pro. Todos los derechos reservados. Desarrollado para Consultoras Tributarias.</p>
      </footer>
    </div>
  );
}
