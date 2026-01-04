/**
 * JM Corp - Página Principal
 * 
 * Diseño: Minimalismo Progresivo con Geometría Dinámica
 * - Tipografía: Montserrat (títulos) + Inter (cuerpo)
 * - Colores: Blanco, Gris profundo (#1A1A1A), Azul eléctrico (#0066FF), Verde esmeralda (#00D084)
 * - Elementos: Líneas dinámicas, bloques flotantes, geometría asimétrica
 * - Animaciones: Transiciones suaves, líneas que se iluminan, entrada con fade
 */

import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Users, Zap, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-sm"></div>
            <span className="font-bold text-lg text-foreground">JM Corp</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-sm font-medium hover:text-primary transition-colors">
              Servicios
            </a>
            <a href="#conexion" className="text-sm font-medium hover:text-primary transition-colors">
              Conexión
            </a>
            <a href="#educacion" className="text-sm font-medium hover:text-primary transition-colors">
              Educación
            </a>
            <Button className="bg-primary text-white hover:bg-blue-700">
              Contacto
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="/images/hero-background.png" 
            alt="Fondo geométrico" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Educación Digital para Todos
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              JM Corp conecta profesionales, facilita el aprendizaje gratuito y automatiza Internet. 
              Somos la plataforma donde cantantes, programadores y expertos se encuentran para crecer juntos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary text-white hover:bg-blue-700 h-12 px-8 text-base">
                Comenzar Ahora <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="h-12 px-8 text-base border-foreground text-foreground hover:bg-secondary">
                Explorar Más
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider con línea diagonal */}
      <div className="h-32 bg-gradient-to-b from-white to-secondary relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path d="M0,100 Q300,50 600,100 T1200,100 L1200,200 L0,200 Z" fill="#F5F5F5" opacity="0.5" />
        </svg>
      </div>

      {/* Servicios Section */}
      <section id="servicios" className="py-20 bg-secondary">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Ofrecemos soluciones integrales para educación, conexión profesional y automatización digital.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Servicio 1: Educación */}
            <div className="group">
              <div className="mb-6 relative h-64 bg-white rounded-lg overflow-hidden border border-border hover:border-primary transition-colors">
                <img 
                  src="/images/learning-illustration.png" 
                  alt="Educación Digital" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Educación Gratuita</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Acceso a cursos, tutoriales y recursos educativos de calidad. Aprende a tu ritmo 
                    con contenido creado por expertos en cada disciplina.
                  </p>
                </div>
              </div>
            </div>

            {/* Servicio 2: Conexión */}
            <div className="group">
              <div className="mb-6 relative h-64 bg-white rounded-lg overflow-hidden border border-border hover:border-accent transition-colors">
                <img 
                  src="/images/connection-illustration.png" 
                  alt="Red de Profesionales" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Red de Profesionales</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Conecta con cantantes, programadores, diseñadores y expertos de todas las disciplinas. 
                    Colabora, aprende y crece en comunidad.
                  </p>
                </div>
              </div>
            </div>

            {/* Servicio 3: Automatización */}
            <div className="group">
              <div className="mb-6 relative h-64 bg-white rounded-lg overflow-hidden border border-border hover:border-primary transition-colors">
                <img 
                  src="/images/automation-illustration.png" 
                  alt="Automatización de Internet" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Automatización Digital</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Herramientas y soluciones para automatizar procesos en Internet. Optimiza tu flujo 
                    de trabajo y aumenta tu productividad.
                  </p>
                </div>
              </div>
            </div>

            {/* Servicio 4: Facilitación */}
            <div className="group">
              <div className="mb-6 relative h-64 bg-white rounded-lg overflow-hidden border border-border hover:border-accent transition-colors">
                <img 
                  src="/images/learning-illustration.png" 
                  alt="Facilitación del Entendimiento" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Facilitación del Entendimiento</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Explicaciones claras y accesibles de conceptos complejos. Transformamos la información 
                    en conocimiento comprensible para todos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conexión Section */}
      <section id="conexion" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Conecta con Profesionales
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                En JM Corp, creemos que el talento no tiene fronteras. Nuestra plataforma conecta 
                a profesionales de todas las disciplinas, desde programadores hasta artistas, 
                para colaborar, aprender y crecer juntos.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <span className="text-foreground">Encuentra colaboradores en tu área</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <span className="text-foreground">Comparte proyectos y experiencias</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <span className="text-foreground">Aprende de expertos en tu industria</span>
                </li>
              </ul>
              <Button className="bg-primary text-white hover:bg-blue-700 h-12 px-8">
                Únete a la Comunidad <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="relative h-96 bg-secondary rounded-lg overflow-hidden">
              <img 
                src="/images/connection-illustration.png" 
                alt="Red de Conexiones" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Educación Section */}
      <section id="educacion" className="py-20 bg-secondary">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 bg-white rounded-lg overflow-hidden order-2 md:order-1">
              <img 
                src="/images/learning-illustration.png" 
                alt="Educación" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Aprendizaje Continuo
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                La educación es el motor del cambio. En JM Corp ofrecemos recursos gratuitos 
                para que todos puedan aprender, independientemente de su situación económica. 
                Creemos que el conocimiento debe ser accesible para todos.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Cursos Especializados</h4>
                    <p className="text-muted-foreground">Contenido creado por expertos en cada disciplina</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Mentoría Comunitaria</h4>
                    <p className="text-muted-foreground">Aprende directamente de profesionales experimentados</p>
                  </div>
                </div>
              </div>
              <Button className="bg-primary text-white hover:bg-blue-700 h-12 px-8">
                Explorar Cursos <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 400">
            <path d="M0,200 Q300,100 600,200 T1200,200" stroke="white" strokeWidth="2" fill="none" />
            <path d="M0,250 Q300,150 600,250 T1200,250" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para Transformar tu Futuro?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Únete a miles de profesionales que ya están aprendiendo, conectando y creciendo en JM Corp.
          </p>
          <Button className="bg-white text-primary hover:bg-gray-100 h-12 px-8 text-base font-semibold">
            Comenzar Ahora <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-sm"></div>
                <span className="font-bold text-lg">JM Corp</span>
              </div>
              <p className="text-gray-400 text-sm">
                Educación digital, conexión profesional y automatización de Internet.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Características</a></li>
                <li><a href="#" className="hover:text-white transition">Precios</a></li>
                <li><a href="#" className="hover:text-white transition">Seguridad</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition">Términos</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 JM Corp. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
