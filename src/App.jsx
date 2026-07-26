import { useState, useEffect } from "react";
import {
  Wrench,
  Car,
  Shield,
  CheckCircle,
  Cpu,
  Truck,
  Menu,
  X,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  CONFIGURACIÓN — cambia estos datos por los reales del taller               */
/* -------------------------------------------------------------------------- */

const TELEFONO = "5215512345678"; // formato internacional, sin "+" ni espacios
const MENSAJE =
  "Hola AutoFix Vallejo, quiero cotizar un servicio para mi vehículo.";
const WHATSAPP = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(MENSAJE)}`;

const NAV_LINKS = [
  { label: "Servicios", id: "servicios" },
  { label: "Flotillas", id: "flotillas" },
  { label: "Promociones", id: "promociones" },
  { label: "Ubicación", id: "ubicacion" },
];

const SERVICIOS = [
  {
    icon: Cpu,
    orden: "OS-01",
    titulo: "Diagnóstico por Computadora",
    texto:
      "Escáner multimarca para leer códigos de falla, sensores y módulos. Te entregamos el reporte impreso antes de tocar una sola pieza.",
    puntos: ["Escaneo en 40 minutos", "Reporte por escrito", "Sin costo si reparas aquí"],
  },
  {
    icon: Shield,
    orden: "OS-02",
    titulo: "Frenos y Suspensión",
    texto:
      "Balatas, discos, amortiguadores y alineación. Revisamos el tren delantero completo para que no regreses por lo mismo en tres meses.",
    puntos: ["Balatas cerámicas", "Prueba de frenado", "Alineación incluida"],
  },
  {
    icon: Truck,
    orden: "OS-03",
    titulo: "Mantenimiento de Flotillas",
    texto:
      "Programa de servicio para empresas: calendario por unidad, facturación mensual y prioridad de taller. Tus unidades no paran.",
    puntos: ["Factura con IVA", "Servicio en sitio", "Reporte por unidad"],
  },
];

const RAZONES = [
  {
    icon: CheckCircle,
    titulo: "Garantía por escrito",
    texto:
      "Cada reparación sale con póliza de 6 meses o 10,000 km. Si algo falla, lo corregimos sin cobrarte de nuevo.",
  },
  {
    icon: Wrench,
    titulo: "Refacciones originales",
    texto:
      "Trabajamos con partes OEM y marcas de línea. Te mostramos la pieza vieja y el empaque de la nueva.",
  },
  {
    icon: Truck,
    titulo: "Atención rápida a empresas",
    texto:
      "Convenio para flotillas con entrega prioritaria en 24 horas y grúa dentro de la zona industrial.",
  },
];

const MARCAS = ["NISSAN", "VOLKSWAGEN", "CHEVROLET", "FORD", "TOYOTA", "MERCEDES"];

/* -------------------------------------------------------------------------- */
/*  UTILIDADES                                                                 */
/* -------------------------------------------------------------------------- */

const irA = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* Elemento firma: cinta de peligro industrial (100% Tailwind, sin CSS extra) */
function CintaIndustrial({ className = "" }) {
  return (
    <div className={`flex h-3 w-full overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className={`h-full w-6 -skew-x-12 shrink-0 ${
            i % 2 === 0 ? "bg-amber-400" : "bg-gray-900"
          }`}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. NAVBAR                                                                  */
/* -------------------------------------------------------------------------- */

function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navegar = (id) => {
    setAbierto(false);
    irA(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-gray-900 transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-black/40" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:py-4">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-red-600">
            <Wrench className="h-5 w-5 text-white" strokeWidth={2.5} />
          </span>
          <span className="text-lg font-black uppercase leading-none tracking-tight text-white sm:text-xl">
            AutoFix
            <span className="ml-1 text-red-500">Vallejo</span>
          </span>
        </button>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => navegar(link.id)}
                className="text-sm font-bold uppercase tracking-wide text-gray-300 transition-colors hover:text-red-500 focus:outline-none focus-visible:text-red-500"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden bg-red-600 px-5 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-red-900/40 transition-colors hover:bg-red-700 sm:inline-block"
          >
            Cotizar servicio
          </a>

          {/* Hamburguesa móvil */}
          <button
            onClick={() => setAbierto((v) => !v)}
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={abierto}
            className="border border-gray-700 p-2 text-white transition-colors hover:border-red-600 lg:hidden"
          >
            {abierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil desplegable */}
      {abierto && (
        <div className="border-t border-gray-800 bg-gray-900 lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="border-b border-gray-800 last:border-0">
                <button
                  onClick={() => navegar(link.id)}
                  className="flex w-full items-center justify-between py-4 text-base font-bold uppercase tracking-wide text-gray-200 hover:text-red-500"
                >
                  {link.label}
                  <ChevronRight className="h-5 w-5 text-red-600" />
                </button>
              </li>
            ))}
          </ul>
          <div className="px-4 pb-4 sm:px-6">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-red-600 py-3.5 text-center text-base font-black uppercase tracking-wide text-white shadow-lg hover:bg-red-700"
            >
              Cotizar servicio
            </a>
          </div>
        </div>
      )}
      <CintaIndustrial />
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. HERO                                                                    */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-gray-900 pt-24 lg:pt-28">
      {/* Imagen de fondo oscurecida */}
      <img
        src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80"
        alt="Motor de automóvil en reparación dentro del taller"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
        loading="eager"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-900/70 via-gray-900/85 to-gray-900" />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-24">
        {/* Etiqueta tipo orden de servicio */}
        <p className="mb-5 inline-flex items-center gap-2 border-l-4 border-amber-400 bg-gray-800/80 py-2 pl-3 pr-4 font-mono text-[11px] uppercase tracking-widest text-amber-400 sm:text-xs">
          <Car className="h-4 w-4" />
          Taller especializado · Industrial Vallejo, GAM
        </p>

        <h1 className="max-w-3xl text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Tu auto y tu negocio{" "}
          <span className="text-red-500">no pueden detenerse.</span> Expertos
          automotrices en Vallejo.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          Mantenimiento preventivo, diagnóstico por computadora y reparación de
          motores para vehículos particulares y flotillas comerciales.
        </p>

        {/* Botones de acción */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-red-600 px-7 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg shadow-red-900/50 transition-colors hover:bg-red-700 sm:text-lg"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
            Cotizar por WhatsApp
          </a>
          <button
            onClick={() => irA("servicios")}
            className="flex items-center justify-center gap-2 border-2 border-white/70 px-7 py-4 text-base font-black uppercase tracking-wide text-white transition-colors hover:border-white hover:bg-white hover:text-gray-900 sm:text-lg"
          >
            Ver servicios
          </button>
        </div>

        {/* Datos duros */}
        <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-px border border-gray-700 bg-gray-700 sm:grid-cols-4">
          {[
            ["18", "años abiertos"],
            ["6", "meses garantía"],
            ["24 h", "entrega flotillas"],
            ["4.8", "calificación"],
          ].map(([valor, etiqueta]) => (
            <div key={etiqueta} className="bg-gray-900 px-4 py-4">
              <dt className="text-2xl font-black text-amber-400">{valor}</dt>
              <dd className="mt-1 font-mono text-[10px] uppercase tracking-widest text-gray-400">
                {etiqueta}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. SERVICIOS                                                               */
/* -------------------------------------------------------------------------- */

function Servicios() {
  return (
    <section id="servicios" className="bg-gray-50 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-red-600">
            Órdenes de servicio
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-gray-900 sm:text-4xl">
            Nuestros servicios especializados
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            Diagnóstico primero, presupuesto después. Nunca abrimos un motor sin
            que tú autorices el costo.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICIOS.map(({ icon: Icon, orden, titulo, texto, puntos }) => (
            <article
              key={titulo}
              id={titulo.includes("Flotillas") ? "flotillas" : undefined}
              className="group flex flex-col border border-gray-200 bg-white p-6 shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:border-red-600"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center bg-gray-900 transition-colors group-hover:bg-red-600">
                  <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                  {orden}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-black uppercase leading-tight tracking-tight text-gray-900">
                {titulo}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                {texto}
              </p>

              <ul className="mt-5 space-y-2 border-t border-gray-100 pt-5">
                {puntos.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <CheckCircle className="h-4 w-4 shrink-0 text-red-600" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 bg-gray-900 py-3 text-sm font-black uppercase tracking-wide text-white transition-colors hover:bg-red-600"
              >
                Pedir cotización
                <ChevronRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

        {/* Promoción */}
        <div
          id="promociones"
          className="mt-10 flex flex-col gap-5 border-l-4 border-amber-400 bg-gray-900 p-6 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Promoción del mes
            </p>
            <h3 className="mt-2 text-2xl font-black uppercase leading-tight tracking-tight text-white">
              Afinación mayor + escaneo gratis
            </h3>
            <p className="mt-2 text-sm text-gray-300">
              Válido hasta fin de mes en autos a gasolina de 4 cilindros. Agenda
              con un día de anticipación.
            </p>
          </div>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-red-600 px-6 py-3.5 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg hover:bg-red-700"
          >
            Apartar promoción
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. PRUEBA SOCIAL                                                           */
/* -------------------------------------------------------------------------- */

function Confianza() {
  return (
    <section className="bg-gray-900 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Prueba social
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              ¿Por qué traer tu auto con nosotros?
            </h2>

            <ul className="mt-8 space-y-6">
              {RAZONES.map(({ icon: Icon, titulo, texto }) => (
                <li key={titulo} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gray-700 bg-gray-800">
                    <Icon className="h-5 w-5 text-red-500" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-base font-black uppercase tracking-wide text-white">
                      {titulo}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">{texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-first lg:order-last">
            <img
              src="https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e2e?auto=format&fit=crop&w=1200&q=80"
              alt="Mecánico trabajando en el taller AutoFix Vallejo"
              className="h-64 w-full border border-gray-700 object-cover shadow-lg sm:h-80 lg:h-[26rem]"
              loading="lazy"
            />
            <div className="mt-4 border-l-4 border-red-600 bg-gray-800 p-5 shadow-lg">
              <p className="text-sm leading-relaxed text-gray-200">
                “Traigo las 12 camionetas de reparto aquí. Nos entregan el mismo
                día y siempre con factura. No hemos parado una ruta en dos años.”
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-amber-400">
                Ricardo M. — Distribuidora Norte, Vallejo
              </p>
            </div>
          </div>
        </div>

        {/* Marcas que reparamos */}
        <div className="mt-14 border-t border-gray-800 pt-8">
          <p className="text-center font-mono text-xs uppercase tracking-widest text-gray-500">
            Marcas que reparamos
          </p>
          <div className="mt-5 grid grid-cols-2 gap-px bg-gray-800 sm:grid-cols-3 lg:grid-cols-6">
            {MARCAS.map((marca) => (
              <div
                key={marca}
                className="flex items-center justify-center gap-2 bg-gray-900 px-3 py-5 text-sm font-black uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
              >
                <Car className="h-4 w-4 text-red-600" />
                {marca}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  5. FOOTER                                                                  */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer id="ubicacion" className="bg-gray-800">
      <CintaIndustrial />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center bg-red-600">
                <Wrench className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-black uppercase tracking-tight text-white">
                AutoFix <span className="text-red-500">Vallejo</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
              Taller mecánico especializado en autos particulares y flotillas
              comerciales dentro de la zona industrial.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Dónde estamos
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-gray-300">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-red-500" />
                <span>
                  Poniente 140 #1520, Industrial Vallejo,
                  <br />
                  Gustavo A. Madero, CDMX
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-red-500" />
                <span>Lunes a sábado, 8:00 a 18:00 h</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Emergencias
            </h3>
            <a
              href={`tel:+${TELEFONO}`}
              className="mt-4 flex items-center gap-3 text-xl font-black text-white hover:text-red-500"
            >
              <Phone className="h-5 w-5 text-red-500" strokeWidth={2.5} />
              55 1234 5678
            </a>
            <p className="mt-2 text-sm text-gray-400">
              Grúa dentro de la zona industrial sin costo.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-red-600 px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg hover:bg-red-700"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              Cotizar servicio
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-gray-700 pt-6 font-mono text-[11px] uppercase tracking-widest text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AutoFix Vallejo</p>
          <p>Aviso de privacidad · Términos de garantía</p>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  BOTÓN FLOTANTE DE WHATSAPP                                                 */
/* -------------------------------------------------------------------------- */

function BotonWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-green-500 px-4 py-4 shadow-2xl shadow-black/40 transition-colors hover:bg-green-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 sm:px-5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-green-500 opacity-60" />
      <MessageCircle className="h-7 w-7 text-white" strokeWidth={2.5} />
      <span className="hidden text-sm font-black uppercase tracking-wide text-white sm:inline">
        Cotizar ahora
      </span>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  APP                                                                        */
/* -------------------------------------------------------------------------- */

export default function App() {
  return (
    <div className="min-h-screen scroll-smooth bg-gray-50 font-sans antialiased selection:bg-red-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Confianza />
      </main>
      <Footer />
      <BotonWhatsApp />
    </div>
  );
}