/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Bell, 
  Check, 
  ChevronDown, 
  FileText, 
  Landmark, 
  LayoutDashboard, 
  Lightbulb, 
  MonitorSmartphone, 
  Package, 
  ShieldCheck, 
  Star, 
  Tag, 
  Target, 
  TrendingDown, 
  TrendingUp, 
  X,
  Plus,
  ArrowRight,
  Menu,
  MessageSquare,
  Sparkles,
  Smartphone,
  PieChart,
  Calendar,
  Wallet,
  Clock,
  Lock,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  Area, 
  AreaChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis 
} from 'recharts';

const chartData = [
  { name: '1', ingresos: 4000, gastos: 2400 },
  { name: '2', ingresos: 3000, gastos: 1398 },
  { name: '3', ingresos: 5000, gastos: 4800 },
  { name: '4', ingresos: 4500, gastos: 3908 },
  { name: '5', ingresos: 6000, gastos: 4800 },
  { name: '6', ingresos: 5500, gastos: 3800 },
  { name: '7', ingresos: 7000, gastos: 4300 },
];

const features = [
  { icon: LayoutDashboard, title: "Dashboard", desc: "Vista general de tus finanzas" },
  { icon: TrendingUp, title: "Ingresos/Gastos", desc: "Seguimiento detallado de flujos" },
  { icon: Package, title: "Inventario", desc: "Control de stock e insumos" },
  { icon: Landmark, title: "Cuentas Bancarias", desc: "Conexión y conciliación" },
  { icon: Bell, title: "Alertas Inteligentes", desc: "Recordatorios de pagos y cobros" },
  { icon: Target, title: "Metas de Ahorro", desc: "Planifica tu futuro financiero" },
  { icon: Tag, title: "Categorización", desc: "Clasifica cada movimiento" },
  { icon: FileText, title: "Reportes PDF", desc: "Informes profesionales al instante" },
  { icon: MonitorSmartphone, title: "Multidispositivo", desc: "Accede desde cualquier lugar" },
  { icon: ShieldCheck, title: "Seguridad Bancaria", desc: "Tus datos protegidos al 100%" },
];

const faqData = [
  { q: "¿Cómo funciona FinanzasTrack?", a: "FinanzasTrack es una plataforma integral donde puedes registrar y visualizar todos tus movimientos financieros, desde gastos personales hasta inventarios de negocio, de manera automatizada y sencilla." },
  { q: "¿Qué incluye el precio de 20 soles pago único?", a: "Incluye acceso de por vida a todas las funcionalidades actuales y futuras, sin mensualidades ni cargos ocultos. Es un solo pago para siempre." },
  { q: "¿Puedo descargar los reportes?", a: "Sí, puedes exportar reportes detallados en formato PDF y Excel con un solo clic para tu contador o análisis personal." },
  { q: "¿Puedo acceder desde mi celular?", a: "Absolutamente. FinanzasTrack es 100% responsivo y funciona perfectamente en smartphones, tablets y computadoras." },
  { q: "¿Mis datos están seguros?", a: "Sí, utilizamos encriptación de nivel bancario y servidores seguros para garantizar que tu información financiera sea totalmente privada y segura." },
  { q: "¿Cómo realizo el pago?", a: "Aceptamos diversos métodos de pago locales incluyendo transferencia bancaria, Yape, Plin y tarjetas de crédito/débito." },
  { q: "¿Qué pasa si necesito ayuda?", a: "Contamos con un equipo de soporte dedicado vía WhatsApp y correo electrónico listo para ayudarte con cualquier duda." },
  { q: "¿Es realmente un pago único?", a: "Sí, no hay suscripciones. Compras el acceso una vez y lo usas toda la vida." },
  { q: "¿Sirve para negocios o solo uso personal?", a: "Está diseñado para ambos. Tiene potentes herramientas de gestión de inventario y flujo de caja para emprendedores y control de gastos para individuos." },
];

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen font-sans antialiased text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-brand-teal w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-teal/20">
                B
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800">FinanzasTrack</span>
            </div>
            
            <div className="hidden md:flex items-center gap-10">
              <a href="#beneficios" className="text-sm font-medium text-slate-600 hover:text-brand-teal transition-colors">Beneficios</a>
              <a href="#funcionalidades" className="text-sm font-medium text-slate-600 hover:text-brand-teal transition-colors">Funcionalidades</a>
              <a href="#precio" className="text-sm font-medium text-slate-600 hover:text-brand-teal transition-colors">Precio</a>
              <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-brand-teal transition-colors">FAQ</a>
            </div>

            <button className="bg-brand-orange hover:bg-brand-orange/90 text-white px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-brand-orange/25">
              Regístrate a FinanzasTrack <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full text-sm font-medium mb-8"
          >
            <Lightbulb size={18} className="fill-brand-orange/20" />
            ¿No sabes dónde se fue tu dinero este mes?
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Tu dinero bajo control con <br /> 
            <span className="text-brand-teal">FinanzasTrack</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-xl text-slate-500 mb-10 leading-relaxed"
          >
            Gestiona ingresos, gastos e inventario en un solo lugar. Métricas inteligentes que te ayudan a tomar mejores decisiones financieras.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <button className="bg-brand-orange hover:bg-brand-orange/90 text-white px-10 py-5 rounded-full text-xl font-bold flex items-center gap-3 shadow-2xl shadow-brand-orange/40 transition-all hover:scale-105 active:scale-95">
              Organiza tu dinero en 5 minutos <ArrowRight size={24} />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl mx-auto"
          >
            {[
              { label: "Usuarios activos", val: "500+" },
              { label: "Pago único", val: "20 soles" },
              { label: "Seguro", val: "100%" },
              { label: "Disponible", val: "24/7" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl font-black text-brand-teal mb-2 group-hover:scale-110 transition-transform">{stat.val}</div>
                <div className="text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-32 relative mx-auto max-w-5xl"
          >
            <div className="absolute inset-0 bg-brand-teal/10 blur-3xl -z-10 rounded-full" />
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 md:p-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                  <h3 className="text-2xl font-bold flex items-center gap-3">
                    <PieChart className="text-brand-teal" /> 
                    Vista de Dashboard
                  </h3>
                  <p className="text-slate-500">Comparativa de tus movimientos mensuales</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-brand-teal" />
                    <span className="text-sm font-medium text-slate-600">Ingresos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-slate-300" />
                    <span className="text-sm font-medium text-slate-600">Gastos</span>
                  </div>
                </div>
              </div>
              
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00C2A0" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#00C2A0" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="ingresos" 
                      stroke="#00C2A0" 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorIngresos)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="gastos" 
                      stroke="#94a3b8" 
                      strokeWidth={4} 
                      fill="none" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="funcionalidades" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Todo lo que necesitas para controlar tus finanzas en un solo lugar</h2>
            <p className="text-xl text-slate-500">Herramientas diseñadas para darte transparencia total sobre tu dinero.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((f, i) => (
              <motion.div 
                whileHover={{ y: -5 }}
                key={i} 
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 bg-brand-teal/10 rounded-2xl flex items-center justify-center text-brand-teal mb-6 group-hover:scale-110 transition-transform">
                  <f.icon size={28} />
                </div>
                <h4 className="text-lg font-bold mb-2">{f.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">¿Por qué <span className="text-brand-teal">FinanzasTrack</span> es diferente a un Excel o Cuaderno?</h2>
            <p className="text-slate-500">Deja atrás los métodos tradicionales que solo te quitan tiempo.</p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
            <table className="w-full text-left bg-white border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="p-6 text-sm font-bold text-slate-400 uppercase tracking-wider">Características</th>
                  <th className="p-6 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="bg-brand-teal w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs">B</div>
                      <span className="text-sm font-bold">FinanzasTrack</span>
                    </div>
                  </th>
                  <th className="p-6 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="bg-green-500 w-8 h-8 rounded-lg flex items-center justify-center text-white"><LayoutDashboard size={14} /></div>
                      <span className="text-sm font-bold text-slate-400">Excel</span>
                    </div>
                  </th>
                  <th className="p-6 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="bg-slate-400 w-8 h-8 rounded-lg flex items-center justify-center text-white"><FileText size={14} /></div>
                      <span className="text-sm font-bold text-slate-400">Cuaderno</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  "Acceso desde cualquier dispositivo",
                  "Gráficos y visualizaciones automáticas",
                  "Alertas y recordatorios inteligentes",
                  "Categorización automática",
                  "Reportes profesionales en PDF",
                  "Metas de ahorro con seguimiento",
                  "Transacciones recurrentes",
                  "Respaldo automático en la nube",
                  "Análisis con Inteligencia Artificial",
                  "Seguridad bancaria nivel militar"
                ].map((item, id) => (
                  <tr key={id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-6 text-slate-700 font-medium">{item}</td>
                    <td className="p-6 text-center"><Check className="mx-auto text-brand-teal" size={20} /></td>
                    <td className="p-6 text-center">
                      {id < 2 ? <Check className="mx-auto text-green-500" size={20} /> : <X className="mx-auto text-red-400" size={20} />}
                    </td>
                    <td className="p-6 text-center"><X className="mx-auto text-red-400" size={20} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Detailed Features (Z-Pattern) */}
      <section id="beneficios" className="py-24 space-y-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Dashboard Feature */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <span className="bg-brand-teal/10 text-brand-teal px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Dashboard Completo</span>
              <h3 className="text-4xl font-extrabold leading-tight">Visualiza el estado de tu negocio al instante</h3>
              <p className="text-lg text-slate-500">Controla ingresos, gastos y metas en tiempo real. Gráficos interactivos que te muestran exactamente hacia dónde fluye cada sol.</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-medium text-slate-700">
                  <Check className="text-brand-teal" size={18} /> Balance en tiempo real
                </li>
                <li className="flex items-center gap-3 font-medium text-slate-700">
                  <Check className="text-brand-teal" size={18} /> Resumen mensual detallado
                </li>
                <li className="flex items-center gap-3 font-medium text-slate-700">
                  <Check className="text-brand-teal" size={18} /> Gráficos de categorías
                </li>
              </ul>
            </div>
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-brand-teal/20 blur-[100px] -z-10 rounded-full" />
              <img src="https://picsum.photos/seed/dashboard/800/600" alt="Dashboard App" className="rounded-3xl shadow-2xl border border-slate-200" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* AI Feature */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-16">
            <div className="flex-1 space-y-6">
              <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Inteligencia Artificial</span>
              <h3 className="text-4xl font-extrabold leading-tight">Consejo de FinanzasTrack IA</h3>
              <p className="text-lg text-slate-500">Nuestro algoritmo inteligente analiza tus patrones y te sugiere formas de ahorrar dinero que no habías notado antes.</p>
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl mt-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:rotate-12 transition-transform">
                  <Sparkles size={100} />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-brand-teal rounded-full flex items-center justify-center">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold">FinanzasTrack IA</h5>
                    <p className="text-xs text-slate-400">Analizando tus finanzas...</p>
                  </div>
                </div>
                <p className="italic text-slate-300">"Tus gastos en 'Restaurantes' han subido un 15% este mes. Si reduces 2 salidas, podrías completar tu meta de ahorro 3 meses antes."</p>
              </div>
            </div>
            <div className="flex-1">
              <img src="https://picsum.photos/seed/ai-app/800/1000" alt="AI Feature Mobile" className="rounded-3xl shadow-2xl border border-slate-200 max-w-sm mx-auto" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* Simple Management */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <span className="bg-brand-orange/10 text-brand-orange px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Gestión Simplificada</span>
              <h3 className="text-4xl font-extrabold leading-tight">Gestiona tus ingresos y evita pérdidas</h3>
              <p className="text-lg text-slate-500">No dejes que el dinero se te escape de las manos. Registra cada venta, cada servicio y cada ingreso extra con un par de clics.</p>
              <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all">
                Prueba el demo ahora <ArrowRight size={20} />
              </button>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/seed/m1/400/500" alt="App UI" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/m2/400/500" alt="App UI" className="rounded-2xl shadow-lg mt-12" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Lo que dicen nuestros usuarios sobre <span className="text-brand-teal">FinanzasTrack</span></h2>
            <p className="text-slate-400">Cientos de personas ya transformaron su relación con el dinero.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "María G.", role: "Emprendedora", text: "FinanzasTrack cambió mi vida. Antes no sabía a dónde se iba mi dinero, ahora tengo el control total de mi negocio y he ahorrado un 20% más cada mes.", color: "border-brand-teal" },
              { name: "Juan P.", role: "Profesional Jr.", text: "La interfaz es increíblemente fácil de usar. Lo que más me gusta es la IA que me da consejos personalizados para mi presupuesto.", color: "border-brand-orange" },
              { name: "Ana R.", role: "Madre de Familia", text: "Excelente para organizar los gastos del hogar. Mis hijos y esposo también están aprendiendo a ahorrar gracias a los gráficos.", color: "border-brand-teal" },
            ].map((t, i) => (
              <motion.div 
                whileHover={{ scale: 1.02 }}
                key={i} 
                className={`bg-slate-800 p-10 rounded-3xl border-l-[6px] ${t.color} shadow-2xl`}
              >
                <div className="flex gap-1 mb-6 text-brand-orange">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg italic mb-8 text-slate-300">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-slate-700 rounded-full overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${t.name}`} alt={t.name} referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg">{t.name}</h5>
                    <p className="text-slate-500 text-sm font-medium">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Bonus */}
      <section id="precio" className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Bonus Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-brand-orange/5 border-2 border-dashed border-brand-orange/30 p-8 rounded-[40px] mb-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-black uppercase px-6 py-2 rotate-45 transform translate-x-10 translate-y-2">
              GRATIS SOLO HOY
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-white p-6 rounded-3xl shadow-xl w-32 h-44 flex flex-col items-center justify-center text-center">
                <FileText size={48} className="text-brand-orange mb-4" />
                <span className="text-[10px] font-bold text-slate-400">GUÍA PDF</span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-2xl font-black mb-2">🎁 Bono GRATIS por tiempo limitado</h4>
                <p className="text-slate-600 mb-4 font-medium italic">"De Caos Financiero a Control Total en 30 Días"</p>
                <p className="text-sm text-slate-500">Una guía paso a paso valorizada en 50 soles, pero hoy la llevas totalmente GRATIS al adquirir FinanzasTrack.</p>
              </div>
            </div>
          </motion.div>

          {/* Main Pricing Card */}
          <div className="bg-white rounded-[50px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden relative">
            <div className="bg-brand-teal p-12 text-center text-white">
              <h3 className="text-4xl font-extrabold mb-4">Todo incluido</h3>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-3xl font-bold opacity-70">20</span>
                <span className="text-7xl font-black tracking-tighter">soles</span>
              </div>
              <p className="text-brand-teal/20 font-bold bg-white/20 inline-block px-4 py-1 rounded-full text-xs uppercase tracking-widest text-white">Pago único • Acceso de por vida</p>
            </div>
            
            <div className="p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {[
                  "Control completo de gastos e ingresos",
                  "Métricas y gráficos avanzados",
                  "Presupuestos personalizados",
                  "Acceso desde cualquier dispositivo",
                  "Actualizaciones gratuitas de por vida",
                  "Soporte técnico prioritario",
                  "Gestión de inventario ilimitada",
                  "Reportes mensuales y anuales",
                  "Respaldo en la nube",
                  "Libre de suscripciones mensuales"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 font-medium">
                    <div className="w-6 h-6 bg-brand-teal/10 rounded-full flex items-center justify-center text-brand-teal flex-shrink-0">
                      <Check size={14} />
                    </div>
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white py-6 rounded-3xl text-xl font-black shadow-2xl shadow-brand-orange/30 transition-all hover:scale-[1.02] active:scale-[0.98]">
                ¡Quiero acceso de por vida a FinanzasTrack!
              </button>
              
              <div className="mt-8 flex items-center justify-center gap-8 text-slate-400 font-bold text-xs">
                <div className="flex items-center gap-2"><Lock size={16} /> 100% SEGURO</div>
                <div className="flex items-center gap-2"><Clock size={16} /> ACCESO INMEDIATO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Preguntas <span className="text-brand-teal">Frecuentes</span></h2>
            <p className="text-slate-500">¿Tienes dudas? Aquí te las respondemos.</p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 text-left flex justify-between items-center group"
                >
                  <span className="font-bold text-lg text-slate-800 group-hover:text-brand-teal transition-colors">{faq.q}</span>
                  <div className={`transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-brand-teal' : 'text-slate-400'}`}>
                    <ChevronDown />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16 text-center md:text-left">
            <div className="space-y-4 max-w-sm">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="bg-brand-teal w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-base shadow-lg shadow-brand-teal/20">
                  B
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-800">FinanzasTrack</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empoderando a emprendedores y familias peruanas a tomar el control absoluto de sus finanzas con tecnología inteligente.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-10">
              <div className="space-y-4">
                <h6 className="font-bold text-sm uppercase tracking-widest text-slate-400">Producto</h6>
                <ul className="space-y-2 text-sm font-medium text-slate-600">
                  <li><a href="#" className="hover:text-brand-teal transition-colors">Funcionalidades</a></li>
                  <li><a href="#" className="hover:text-brand-teal transition-colors">Beneficios</a></li>
                  <li><a href="#" className="hover:text-brand-teal transition-colors">Actualizaciones</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h6 className="font-bold text-sm uppercase tracking-widest text-slate-400">Compañía</h6>
                <ul className="space-y-2 text-sm font-medium text-slate-600">
                  <li><a href="#" className="hover:text-brand-teal transition-colors">Sobre nosotros</a></li>
                  <li><a href="#" className="hover:text-brand-teal transition-colors">Términos y condiciones</a></li>
                  <li><a href="#" className="hover:text-brand-teal transition-colors">Privacidad</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h6 className="font-bold text-sm uppercase tracking-widest text-slate-400">Contacto</h6>
                <ul className="space-y-2 text-sm font-medium text-slate-600">
                  <li className="flex items-center justify-center md:justify-start gap-2">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                      <MessageCircle size={16} />
                    </div>
                    <span>+51 987 654 321</span>
                  </li>
                  <li className="flex items-center justify-center md:justify-start gap-2">
                    <div className="w-8 h-8 bg-brand-teal/10 text-brand-teal rounded-lg flex items-center justify-center">
                      <FileText size={16} />
                    </div>
                    <span>hola@finanzastrack.pe</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-400 font-medium">
            <p>© 2024 FinanzasTrack. Todos los derechos reservados. Hecho con ❤️ en Perú.</p>
            <div className="flex gap-6">
              <Smartphone size={20} className="hover:text-brand-teal cursor-pointer transition-colors" />
              <MonitorSmartphone size={20} className="hover:text-brand-teal cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
