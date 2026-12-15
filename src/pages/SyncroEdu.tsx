import { useEffect, useState } from 'react';
import SocialLinks from '../components/SocialLinks';
import { openCookiePreferences } from '../lib/consent';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
    Check, 
    CheckCircle2, 
    XCircle, 
    Clock, 
    Scale, 
    MessageSquare, 
    DollarSign, 
    GitBranch, 
    ShieldCheck, 
    Smartphone, 
    BarChart3, 
    Cloud, 
    Lock, 
    Building2, 
    Zap, 
    Calendar, 
    AlertTriangle, 
    TrendingUp, 
    Phone, 
    Mail, 
    ArrowRight,
    Award,
    Users
} from 'lucide-react';
import { scrollToId } from '../lib/scroll';
import { BentoCard } from '../components/ui/BentoCard';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { LogoContainer } from '../components/ui/LogoContainer';
import MobileMenu from '../components/MobileMenu';
import VideoYouTube, { type Video } from '../components/VideoYouTube';
import Seo, { canonicalUrl } from '../components/Seo';
import HubSpotForm, { HUBSPOT_FORMS } from '../components/HubSpotForm';
import { MODULOS } from '../data/syncroeduModulos';
import { BUSINESS_HOURS, SALES_EMAIL, SALES_PHONE_DISPLAY, SALES_PHONE_TEL, whatsappLink, SYNCROTIME_URL } from '../config/contact';

const VIDEO: Video = {
    id: 'q4bX3QFBd3Q',
    titulo: 'SyncroEdu: horarios escolares y regla 65/35 para colegios en Chile',
    duracion: '1 min',
    portada: { src: '/Generador.webp', width: 1600, height: 880 },
};

const schemaVideo = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: VIDEO.titulo,
    description: 'SyncroEdu genera el horario escolar, revisa la proporción 65/35 (Ley 20.903) y las horas PIE (Decreto 170) y gestiona los reemplazos docentes.',
    thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO.id}/hqdefault.jpg`,
    uploadDate: '2026-11-27T10:09:03-08:00',
    duration: 'PT59S',
    embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO.id}`,
    inLanguage: 'es-CL',
    publisher: { '@id': 'https://beacademics.com/#organization' },
};

declare const __BUILD_DATE__: string;

const UrgencyBar = () => {
    const [isVisible, setIsVisible] = useState(true);
    // Se parte de la fecha de compilación para que el aviso venga en el HTML prerenderizado (sin saltos de
    // diseño ni diferencias al hidratar) y al montar se actualiza con la fecha real del visitante.
    const [today, setToday] = useState(() => new Date(`${__BUILD_DATE__}T12:00:00`));
    useEffect(() => setToday(new Date()), []);
    const month = today.getMonth() + 1;
    const isUrgency = (month >= 7 || month <= 3);
    const isYearEnd = month >= 7;

    if (!isUrgency || !isVisible) return null;

    return (
        <aside aria-label="Aviso de planificación escolar" className="bg-white text-[#515154] text-xs md:text-sm py-2 px-4 text-center relative z-50 border-b border-black/5">
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 pr-8">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9500] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9500]"></span>
                </span>
                {isYearEnd ? (
                    <span className="text-[#515154]">
                        <strong className="text-[#1D1D1F]">Planificación Escolar {today.getFullYear() + 1}</strong> — Prepare el año escolar con contratos y horarios validados contra la normativa vigente.{' '}
                        <a href={whatsappLink('syncroedu', { message: 'Hola, quiero agendar una demo de SyncroEdu' })} target="_blank" rel="noopener noreferrer" className="touch-target text-[#1F7A38] hover:underline font-semibold ml-1">
                            Agendar demo gratuita &rarr;
                        </a>
                    </span>
                ) : (
                    <span className="text-[#515154]">
                        <strong className="text-[#1D1D1F]">Año Escolar en Curso</strong> — Valide la proporción 65/35 de su dotación docente y reduzca el riesgo de sanciones de la Superintendencia de Educación.{' '}
                        <a href={whatsappLink('syncroedu', { message: 'Hola, necesito asesoría sobre el cumplimiento de la regla 65/35 en SyncroEdu' })} target="_blank" rel="noopener noreferrer" className="touch-target text-[#1F7A38] hover:underline font-semibold ml-1">
                            Hablar con un asesor &rarr;
                        </a>
                    </span>
                )}
            </div>
            <button onClick={() => setIsVisible(false)} className="touch-target absolute right-1 top-1/2 -translate-y-1/2 justify-center text-xl text-[#515154] hover:text-[#1D1D1F] transition-colors" aria-label="Cerrar aviso">&times;</button>
        </aside>
    );
};

const pageUrl = canonicalUrl('/syncroedu/');

const faqs = [
    {
        q: "¿Qué es SyncroEdu?",
        a: "SyncroEdu es un software chileno de BE Academic para colegios. Ayuda a la UTP y a la dirección a armar el horario escolar, revisar la proporción 65/35 de cada docente (Ley 20.903), controlar las horas PIE (Decreto 170) y gestionar los reemplazos."
    },
    {
        q: "¿En qué se diferencia SyncroEdu de SyncroTime?",
        a: "Son dos productos distintos de BE Academic. SyncroTime genera horarios para colegios y universidades de cualquier país y se contrata en línea; no calcula horas lectivas y no lectivas. SyncroEdu está hecho para colegios chilenos: además del horario, revisa la regla 65/35 y las horas PIE y gestiona reemplazos, con puesta en marcha acompañada."
    },
    {
        q: "¿Reemplaza completamente el Excel y generadores tradicionales como aSc Timetables?",
        a: "Sí, de manera integral. SyncroEdu unifica la generación de la malla horaria con la validación de la legislación chilena (Leyes 20.903, 21.625 y 19.070) y la gestión de reemplazos en terreno, reduciendo la duplicación de planillas y el riesgo de error humano."
    },
    {
        q: "¿Qué sucede si debemos modificar el horario en medio del año académico?",
        a: "El editor interactivo permite mover bloques y cambiar salas en segundos. El sistema verifica instantáneamente si el cambio genera algún conflicto legal o pedagógico, guardando un registro auditable de cada modificación."
    },
    {
        q: "¿Cuánto tiempo toma el proceso de implementación?",
        a: "El despliegue toma aproximadamente 1 semana. Nuestro equipo de soporte realiza la carga inicial de docentes, contratos y restricciones, acompañada de 3 capacitaciones al equipo directivo. Después continúa un acompañamiento de 2 meses."
    },
    {
        q: "¿Cómo funciona para colegios con Programa de Integración Escolar (Decreto 170 PIE)?",
        a: "SyncroEdu incorpora un módulo específico para el Decreto 170. Asegura que los bloques de co-docencia de 3 horas cronológicas se asignen de manera coordinada entre profesores de aula y especialistas, protegiendo la subvención de contingencias."
    },
    {
        q: "¿El valor de la suscripción varía según el número de funcionarios?",
        a: "Sí, un poco. Se cobra por colegio, en UF más IVA al mes y sin cobro por usuario. El plan Horarios cuesta 2 UF para cualquier tamaño; el plan Gestión, 3 UF hasta 60 funcionarios y 4 UF desde 61. Los precios de lista, con una calculadora, están en beacademics.com/syncroedu/planes/."
    },
    {
        q: "¿Todas estas funciones vienen en un solo plan?",
        a: "No. El plan Horarios incluye las cargas horarias de docentes, la jornada de asistentes, los horarios de cursos, el generador de horarios y la alerta 65/35; reemplazos y PIE con auditoría son módulos opcionales. El plan Gestión agrega reemplazos y ausencias, la auditoría 65/35, la Auditoría PIE (Decreto 170) con simulador financiero, la analítica de personas, la Ronda de Aula, el Radar de Patios y, cuando se publique, la app móvil. El plan Red es Gestión para sostenedores con 3 o más colegios: 3,4 UF por colegio, sin mínimo ni máximo de funcionarios."
    }
];

const schemaData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "SyncroEdu",
    "alternateName": ["Syncro Edu", "SyncroEdu Chile"],
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "All, Web, Cloud SaaS",
    "url": pageUrl,
    "description": "Plataforma chilena de compliance educativo y generación de horarios escolares. Valida la Ley 20.903, 21.625 y 19.070, calcula proporción 65/35, horas PIE Decreto 170 y gestiona reemplazos docentes.",
    "creator": {
        "@type": "Organization",
        "@id": "https://beacademics.com/#organization",
        "name": "BE Academic",
        "url": canonicalUrl('/')
    }
};

// El FAQPage se arma con las mismas preguntas y respuestas que se ven en pantalla.
const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
        }
    }))
};

export default function SyncroEdu() {
    const [activeTab, setActiveTab] = useState(0);
    const [faqOpen, setFaqOpen] = useState<number | null>(null);

    const counterAnimation = (value: number) => {
        return <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>${value.toLocaleString('es-CL')}</motion.span>;
    };

    return (
        <div className="bg-[#F5F5F7] min-h-screen text-[#1D1D1F] font-sans selection:bg-[#34C759] selection:text-white">
            <Seo path="/syncroedu/">
                {/* Hreflang */}
                <link rel="alternate" hrefLang="es-CL" href={pageUrl} />
                <link rel="alternate" hrefLang="x-default" href={pageUrl} />

                {/* JSON-LD */}
                <script type="application/ld+json">{JSON.stringify(schemaVideo)}</script>
                <script type="application/ld+json">
                    {JSON.stringify(schemaData)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(faqSchemaData)}
                </script>
            </Seo>

            <UrgencyBar />

            {/* Header / Navigation Glassmorphism */}
            <header className="sticky top-0 left-0 right-0 z-40 bg-[#F5F5F7]/80 backdrop-blur-[20px] border-b border-black/5 transition-all duration-300">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between text-sm font-medium">
                    <div className="flex items-center gap-3 sm:gap-6 md:gap-8">
                        <Link to="/" className="hidden min-[380px]:flex items-center gap-2 group transition-opacity hover:opacity-80" aria-label="BE Academic, ir al inicio">
                            <LogoContainer className="w-9 h-9">
                                <img src="/Logo-BE-Academic.png" alt="" width={400} height={344} className="h-4 w-auto object-contain" />
                            </LogoContainer>
                            <span className="text-xs font-semibold text-[#515154] group-hover:text-[#1D1D1F] hidden sm:inline transition-colors">
                                BE Academic
                            </span>
                        </Link>

                        <div className="h-5 w-px bg-black/10 hidden sm:block" />

                        <div className="flex items-center gap-2">
                            <LogoContainer className="w-8 h-8 bg-[#34C759]/10 border-[#34C759]/20">
                                <img src="/Logo-SyncroEdu.png" alt="SyncroEdu" width={254} height={289} className="h-5 w-5 object-contain" />
                            </LogoContainer>
                            <span className="font-bold text-sm sm:text-base tracking-tight text-[#1D1D1F]">SyncroEdu</span>
                            <span className="hidden 2xl:inline-block px-2 py-0.5 bg-[#34C759]/10 text-[#1F7A38] text-xs font-bold rounded-full border border-[#34C759]/20">
                                Chile Compliance
                            </span>
                        </div>

                        <div className="hidden xl:flex items-center gap-6 text-[#515154]">
                            <button onClick={() => scrollToId('pilares')} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">Funcionalidades</button>
                            <button onClick={() => scrollToId('riesgo-financiero')} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">Impacto Normativo</button>
                            <button onClick={() => scrollToId('caso-piloto')} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">Caso real</button>
                            <button onClick={() => scrollToId('comparativa')} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">Comparativa</button>
                            <button onClick={() => scrollToId('faq')} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">FAQ</button>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <a 
                            href="https://syncroedu.com" 
                            className="hidden sm:inline-flex text-sm font-semibold text-[#515154] hover:text-[#1D1D1F] transition-colors px-3 py-1.5"
                        >
                            Acceso Clientes
                        </a>
                        <PrimaryButton 
                            variant="green"
                            size="sm"
                            onClick={() => scrollToId('formulario')}
                            icon={<Zap className="hidden min-[420px]:block w-3.5 h-3.5" />}
                        >
                            Agendar Demo
                        </PrimaryButton>
                        <MobileMenu
                            breakpoint="xl"
                            items={[
                                { label: 'Funcionalidades', sectionId: 'pilares' },
                                { label: 'Impacto Normativo', sectionId: 'riesgo-financiero' },
                                { label: 'Caso real', sectionId: 'caso-piloto' },
                                { label: 'Comparativa', sectionId: 'comparativa' },
                                { label: 'Preguntas frecuentes', sectionId: 'faq' },
                                { label: 'Acceso Clientes', href: 'https://syncroedu.com' },
                                { label: 'Ir a BE Academic', to: '/' },
                            ]}
                        />
                    </div>
                </nav>
            </header>

            <main id="contenido" tabIndex={-1} className="outline-none">

            {/* SECCIÓN 2 — HERO */}
            <section id="hero" className="pt-20 pb-16 md:py-24 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative">
                <div className="flex-1 text-center lg:text-left z-10">
                    <motion.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="mb-6 flex justify-center lg:justify-start"
                    >
                        <StatusBadge 
                            label="COMPLIANCE ESCOLAR & CONTINUIDAD OPERATIVA · CHILE" 
                            variant="success" 
                            pulse={true} 
                        />
                    </motion.div>

                    <motion.h1 
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1D1D1F] leading-[1.08] mb-6 font-display"
                        style={{ textWrap: 'balance' }}
                    >
                        Horario escolar listo en días y regla 65/35 bajo control.
                    </motion.h1>

                    <motion.p 
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="text-lg md:text-xl text-[#515154] max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed font-normal"
                    >
                        SyncroEdu automatiza la confección de horarios académicos, audita en tiempo real las Leyes 20.903, 21.625 y 19.070 (proporción lectiva 65/35) y gestiona reemplazos docentes con trazabilidad legal ante la Superintendencia de Educación.
                    </motion.p>

                    <motion.div 
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center lg:items-start gap-4 justify-center lg:justify-start"
                    >
                        <PrimaryButton 
                            variant="green"
                            size="lg"
                            onClick={() => scrollToId('formulario')}
                            icon={<ArrowRight className="w-4 h-4" />}
                        >
                            Solicitar Demo Técnica
                        </PrimaryButton>

                        <PrimaryButton
                            variant="secondary"
                            size="lg"
                            href={whatsappLink('syncroedu')}
                            target="_blank"
                            rel="noopener noreferrer"
                            icon={<MessageSquare className="w-4 h-4 text-[#34C759]" />}
                        >
                            Conversar por WhatsApp
                        </PrimaryButton>
                    </motion.div>

                    <button
                        type="button"
                        onClick={() => scrollToId('video')}
                        className="touch-target mt-4 text-sm font-semibold text-[#0066CC] hover:underline underline-offset-2 cursor-pointer"
                    >
                        Ver el video (1 min)
                    </button>

                    <motion.div 
                        initial={false}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-xs text-[#515154] justify-center lg:justify-start font-medium"
                    >
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#34C759]" /> Validación Ley 20.903 y 21.625</span>
                        <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#34C759]" /> Datos reales de su dotación</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#34C759]" /> Puesta en marcha en 1 semana</span>
                    </motion.div>

                    <motion.p
                        initial={false}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="mt-6 text-sm text-[#515154] max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                    >
                        SyncroEdu es la opción si necesita validar la normativa chilena (regla 65/35, horas PIE) además de usar un{' '}
                        <Link to="/syncroedu/horarios-escolares/" className="touch-target font-semibold text-[#0066CC] hover:underline underline-offset-2">
                            generador de horarios para colegios
                        </Link>. ¿Solo necesita el horario?{' '}
                        <a href={SYNCROTIME_URL} className="touch-target font-semibold text-[#0066CC] hover:underline underline-offset-2">
                            Conozca SyncroTime, el motor de horarios
                        </a>.
                    </motion.p>
                </div>
                
                <motion.div 
                    initial={false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="flex-1 w-full max-w-2xl"
                >
                    <div className="relative rounded-3xl bg-white border border-black/5 p-3 shadow-2xl overflow-hidden group">
                        {/* Apple Window Header */}
                        <div className="flex items-center justify-between px-3 py-2 border-b border-black/5 mb-3 bg-[#F5F5F7]/60 rounded-t-2xl">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50" />
                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50" />
                                <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50" />
                            </div>
                            <span className="text-xs font-semibold text-[#515154]">SyncroEdu — Plataforma de Compliance Escolar</span>
                            <div className="w-12" />
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/5 bg-white relative">
                            <img 
                                src="/Dashboard.webp" 
                                srcSet="/Dashboard-800.webp 800w, /Dashboard-1200.webp 1200w, /Dashboard.webp 1600w"
                                sizes="(min-width: 1024px) 640px, 100vw"
                                alt="Centro de Mando de SyncroEdu: continuidad del aula, mapa de disponibilidad docente e indicadores de dotación" 
                                width={1600}
                                height={1231}
                                loading="eager"
                                decoding="async"
                                fetchPriority="high"
                                className="w-full h-auto object-contain rounded-xl"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    if (e.currentTarget.parentElement) {
                                        e.currentTarget.parentElement.innerHTML += '<div class="h-80 flex items-center justify-center text-[#515154] font-bold text-lg">Dashboard SyncroEdu</div>';
                                    }
                                }}
                            />
                        </div>

                        {/* Floating verified badge */}
                        <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-black/5 hidden sm:flex items-center gap-3 z-20">
                            <div className="w-10 h-10 rounded-xl bg-[#34C759]/10 border border-[#34C759]/20 flex items-center justify-center text-[#34C759]">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#1D1D1F]">Validación normativa continua</p>
                                <p className="text-xs text-[#515154]">Proporción 65/35 y Ley 20.903 verificadas por el sistema</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* SECCIÓN 3 — SOCIAL PROOF BENTO BAR */}
            <section className="px-6 max-w-7xl mx-auto mb-16">
                <div className="rounded-3xl bg-white border border-black/5 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <span className="text-xs font-bold text-[#515154] uppercase tracking-wider block mb-1">Caso en producción</span>
                        <p className="font-bold text-lg text-[#1D1D1F]">Colegio Particular Subvencionado (JEC)</p>
                    </div>

                    <div className="hidden md:block w-px h-10 bg-black/5" />

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 text-center w-full md:w-auto">
                        <div>
                            <p className="text-3xl font-extrabold text-[#1F7A38] tracking-tight">62</p>
                            <p className="text-xs text-[#515154] font-medium">Docentes Activos</p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-[#1F7A38] tracking-tight">36</p>
                            <p className="text-xs text-[#515154] font-medium">Asistentes Educación</p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-[#1F7A38] tracking-tight">900+</p>
                            <p className="text-xs text-[#515154] font-medium">Estudiantes JEC</p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-[#1F7A38] tracking-tight">1-3 días</p>
                            <p className="text-xs text-[#515154] font-medium">Confección Total</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video del producto */}
            <section id="video" aria-labelledby="video-titulo" className="px-6 max-w-4xl mx-auto mb-8 scroll-mt-24">
                <h2 id="video-titulo" className="text-2xl md:text-3xl font-bold tracking-tight text-[#1D1D1F] mb-6 text-center font-display">
                    Vea SyncroEdu en un minuto
                </h2>
                <VideoYouTube video={VIDEO} />
            </section>

            {/* SECCIÓN 4 — PROBLEMA / VULNERABILIDADES */}
            <section id="problema" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="DIAGNÓSTICO DEL SISTEMA ESCOLAR" variant="warning" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display" style={{ textWrap: 'balance' }}>
                        ¿Su establecimiento presenta alguna de estas debilidades operacionales?
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-3xl mx-auto font-normal">
                        Diseñar horarios de forma manual o en planillas Excel expone a los colegios a riesgos normativos silenciosos que se transforman en sanciones ante visitas de la Superintendencia.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BentoCard glowColor="#FF3B30">
                        <div className="w-12 h-12 rounded-2xl bg-[#FF3B30]/10 border border-[#FF3B30]/20 flex items-center justify-center text-[#FF3B30] mb-5">
                            <Clock className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-2 font-display">La UTP colapsada al inicio del año</h3>
                        <p className="text-[#515154] text-sm leading-relaxed">
                            Elaborar la malla horaria a mano toma semanas de desgaste, fórmulas frágiles en Excel y revisiones repetitivas que no contemplan las exigencias contractuales de la legislación chilena.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF3B30">
                        <div className="w-12 h-12 rounded-2xl bg-[#FF3B30]/10 border border-[#FF3B30]/20 flex items-center justify-center text-[#FF3B30] mb-5">
                            <Scale className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-2 font-display">Contratos docentes con descalce legal</h3>
                        <p className="text-[#515154] text-sm leading-relaxed">
                            La Ley 20.903 exige distribuciones estrictas (65% lectivas / 35% no lectivas). Un solo docente con sobrecarga de aula expone al colegio a multas de 1 a 1.000 UTM aplicadas por la Supereduc.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF9500">
                        <div className="w-12 h-12 rounded-2xl bg-[#FF9500]/10 border border-[#FF9500]/20 flex items-center justify-center text-[#FF9500] mb-5">
                            <Smartphone className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-2 font-display">Reemplazos vía WhatsApp sin respaldo</h3>
                        <p className="text-[#515154] text-sm leading-relaxed">
                            Ante ausencias de última hora, las coberturas se coordinan por mensajería informal. Sin bitácora auditada, el colegio queda vulnerable en fiscalizaciones y denuncias laborales.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF3B30">
                        <div className="w-12 h-12 rounded-2xl bg-[#FF3B30]/10 border border-[#FF3B30]/20 flex items-center justify-center text-[#FF3B30] mb-5">
                            <DollarSign className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-2 font-display">Riesgo en Subvención PIE (Dec. 170)</h3>
                        <p className="text-[#515154] text-sm leading-relaxed">
                            Una asignación incorrecta de horas de co-docencia puede obligar al reintegro de la subvención especial PIE: hasta $9.000.000 CLP por grupo con Necesidades Educativas Especiales.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#5856D6" className="md:col-span-2 lg:col-span-2">
                        <div className="w-12 h-12 rounded-2xl bg-[#5856D6]/10 border border-[#5856D6]/20 flex items-center justify-center text-[#5856D6] mb-5">
                            <GitBranch className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-2 font-display">Desconexión crítica entre UTP y Administración</h3>
                        <p className="text-[#515154] text-sm leading-relaxed">
                            La información horaria llega tarde a remuneraciones y sin concordancia contractual. Esto produce anexos extemporáneos, errores en liquidaciones y contingencias directas ante la Dirección del Trabajo.
                        </p>
                    </BentoCard>
                </div>
            </section>

            {/* SECCIÓN 5 — IMPACTO FINANCIERO CUANTIFICADO */}
            <section id="riesgo-financiero" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="EVALUACIÓN DE RIESGO ECONÓMICO" variant="danger" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display" style={{ textWrap: 'balance' }}>
                        Pérdidas y contingencias evitables cada año escolar
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-3xl mx-auto font-normal">
                        La ausencia de control automatizado sobre la normativa educacional genera fugas financieras concretas. Estos son los 6 riesgos que SyncroEdu ayuda a prevenir desde el primer día:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BentoCard glowColor="#FF3B30">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#D70015] uppercase tracking-wider">Superintendencia</span>
                            <AlertTriangle className="w-5 h-5 text-[#FF3B30]" />
                        </div>
                        <div className="text-3xl md:text-4xl font-black text-[#1D1D1F] tracking-tight mb-2">
                            {counterAnimation(1434000)} <span className="text-xs font-semibold text-[#515154]">CLP</span>
                        </div>
                        <h3 className="font-bold text-[#1D1D1F] text-base mb-2 font-display">Multa promedio por 1 docente</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">
                            Sanción típica de 20 UTM por incumplir la proporción lectiva/no lectiva en un solo contrato fiscalizado.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF3B30">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#D70015] uppercase tracking-wider">Decreto N° 170</span>
                            <DollarSign className="w-5 h-5 text-[#FF3B30]" />
                        </div>
                        <div className="text-3xl md:text-4xl font-black text-[#1D1D1F] tracking-tight mb-2">
                            {counterAnimation(9000000)} <span className="text-xs font-semibold text-[#515154]">CLP</span>
                        </div>
                        <h3 className="font-bold text-[#1D1D1F] text-base mb-2 font-display">Subvención PIE en contingencia</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">
                            Riesgo de reintegro por no acreditar las 3 horas de co-docencia requeridas en un curso de 5 alumnos NEE.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF9500">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#8F5000] uppercase tracking-wider">Gestión Directiva</span>
                            <Clock className="w-5 h-5 text-[#FF9500]" />
                        </div>
                        <div className="text-3xl md:text-4xl font-black text-[#1D1D1F] tracking-tight mb-2">
                            {counterAnimation(1687500)} <span className="text-xs font-semibold text-[#515154]">CLP</span>
                        </div>
                        <h3 className="font-bold text-[#1D1D1F] text-base mb-2 font-display">Costo en horas UTP manuales</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">
                            Más de 150 horas anuales del equipo directivo destinadas a cuadraturas y ajustes que pueden ser automáticos.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF9500">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#8F5000] uppercase tracking-wider">Nómina Docente</span>
                            <TrendingUp className="w-5 h-5 text-[#FF9500]" />
                        </div>
                        <div className="text-3xl md:text-4xl font-black text-[#1D1D1F] tracking-tight mb-2">
                            {counterAnimation(5280000)} <span className="text-xs font-semibold text-[#515154]">CLP</span>
                        </div>
                        <h3 className="font-bold text-[#1D1D1F] text-base mb-2 font-display">Fugas anuales por horas ociosas</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">
                            Horas contratadas no aprovechadas por ventanas horarias ineficientes (estimado 8 hrs/sem × 40 sem).
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#007AFF">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#0066CC] uppercase tracking-wider">Continuidad</span>
                            <Users className="w-5 h-5 text-[#007AFF]" />
                        </div>
                        <div className="text-3xl md:text-4xl font-black text-[#1D1D1F] tracking-tight mb-2">
                            {counterAnimation(2500000)} <span className="text-xs font-semibold text-[#515154]">CLP</span>
                        </div>
                        <h3 className="font-bold text-[#1D1D1F] text-base mb-2 font-display">Ausentismo no detectado</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">
                            Impacto por licencias cortas y reiteradas sin monitoreo objetivo ni factor Bradford institucional.
                        </p>
                    </BentoCard>

                    <BentoCard glowColor="#FF3B30">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#D70015] uppercase tracking-wider">Contratos</span>
                            <Calendar className="w-5 h-5 text-[#FF3B30]" />
                        </div>
                        <div className="text-3xl md:text-4xl font-black text-[#1D1D1F] tracking-tight mb-2">
                            {counterAnimation(359000)} <span className="text-xs font-semibold text-[#515154]">CLP</span>
                        </div>
                        <h3 className="font-bold text-[#1D1D1F] text-base mb-2 font-display">Multa por contratos atrasados</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">
                            Sanción típica de 5 UTM por descalce en la formalización de contratos docentes.
                        </p>
                    </BentoCard>

                    {/* Total Card Bento Highlight */}
                    <div className="md:col-span-2 lg:col-span-3 rounded-3xl bg-[#1C1C1E] border border-white/10 p-7 md:p-8 text-white flex flex-col justify-between shadow-xl">
                        <div>
                            <span className="text-xs font-bold text-[#34C759] uppercase tracking-widest block mb-2">Valor Anual Protegido</span>
                            <div className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">
                                {counterAnimation(20260500)} <span className="text-xs font-semibold text-[#A1A1A6]">CLP / año</span>
                            </div>
                            <p className="text-sm text-[#A1A1A6] leading-relaxed">
                                Estimación de mitigación acumulada para un establecimiento subvencionado mediano (dotación de 35 a 45 funcionarios).
                            </p>
                        </div>
                        <div className="pt-6">
                            <PrimaryButton 
                                variant="green"
                                size="sm"
                                onClick={() => scrollToId('formulario')}
                                className="w-full"
                            >
                                Diagnosticar Mi Colegio &rarr;
                            </PrimaryButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECCIÓN 6 — COMPARATIVA: TRADICIONAL VS SYNCROEDU */}
            <section id="comparativa" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="ARQUITECTURA DE SOFTWARE" variant="primary" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display" style={{ textWrap: 'balance' }}>
                        SyncroEdu vs. Planillas y Generadores Tradicionales
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-3xl mx-auto font-normal">
                        Las herramientas genéricas extranjeras fueron diseñadas para ordenar bloques de tiempo, completamente ciegas al ordenamiento legal de la educación chilena.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Generador Tradicional */}
                    <div className="rounded-3xl bg-white border border-black/5 p-8 shadow-sm">
                        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-black/5">
                            <div className="w-10 h-10 rounded-2xl bg-[#FF3B30]/10 flex items-center justify-center text-[#FF3B30]">
                                <XCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-[#1D1D1F] font-display">Generadores Tradicionales & Excel</h3>
                                <p className="text-xs text-[#515154]">aSc Timetables · Prime Timetable · Planillas</p>
                            </div>
                        </div>

                        <ul className="space-y-4 text-sm text-[#515154]">
                            <li className="flex items-start gap-3">
                                <XCircle className="w-4 h-4 text-[#FF3B30] shrink-0 mt-0.5" />
                                <span>Distribuyen bloques sin validar la legislación docente chilena.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <XCircle className="w-4 h-4 text-[#FF3B30] shrink-0 mt-0.5" />
                                <span>Sin calculadora de proporción lectiva/no lectiva (Leyes 20.903 y 21.625).</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <XCircle className="w-4 h-4 text-[#FF3B30] shrink-0 mt-0.5" />
                                <span>Sin registro ni bitácora legal para gestión de reemplazos de aula.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <XCircle className="w-4 h-4 text-[#FF3B30] shrink-0 mt-0.5" />
                                <span>Sin auditoría de co-docencia según Decreto N° 170 PIE.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <XCircle className="w-4 h-4 text-[#FF3B30] shrink-0 mt-0.5" />
                                <span>Sin integración fluida entre la UTP y el área de Administración y Finanzas.</span>
                            </li>
                        </ul>
                    </div>

                    {/* SyncroEdu Platform */}
                    <div className="rounded-3xl bg-white border border-[#34C759]/30 p-8 shadow-xl relative overflow-hidden">
                        <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-30 blur-xl bg-gradient-to-br from-[#34C759]/20 to-transparent" />
                        
                        <div className="relative z-10 flex items-center gap-3 mb-6 pb-6 border-b border-black/5">
                            <div className="w-10 h-10 rounded-2xl bg-[#34C759]/10 flex items-center justify-center text-[#34C759]">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-[#1D1D1F] font-display">SyncroEdu Ecosystem</h3>
                                <p className="text-xs text-[#1F7A38] font-semibold">Compliance Escolar y Continuidad Operativa</p>
                            </div>
                        </div>

                        <ul className="relative z-10 space-y-4 text-sm text-[#1D1D1F] font-medium">
                            <li className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Genera y valida horarios en concordancia exacta con la ley vigente.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Calculadora 65/35 y 60/40 en tiempo real con semáforo por docente.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Gestión de reemplazos con bitácora oficial en PDF.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Auditoría de horas PIE Decreto N° 170 para evitar reintegros.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Reportes automáticos directos para Contabilidad, Remuneraciones y RRHH.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* SECCIÓN 7 — LOS 4 PILARES DE SYNCROEDU */}
            <section id="pilares" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <StatusBadge label="MÓDULOS DE LA PLATAFORMA" variant="success" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display">
                        Los 4 Pilares de Protección y Eficiencia
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-2xl mx-auto font-normal">
                        Diseñado de forma nativa para la estructura directiva y jurídica de los colegios chilenos.
                    </p>
                </div>

                {/* Segmented Control Pills */}
                <div className="flex justify-center mb-10 overflow-x-auto pb-2">
                    <div className="bg-[#E8E8ED] p-1 rounded-full flex gap-1 border border-black/5 text-xs sm:text-sm font-semibold">
                        {[
                            { label: 'Generación', icon: <Zap className="w-4 h-4" /> },
                            { label: 'Compliance Legal', icon: <Scale className="w-4 h-4" /> },
                            { label: 'Continuidad & Móvil', icon: <Smartphone className="w-4 h-4" /> },
                            { label: 'HR Analytics', icon: <BarChart3 className="w-4 h-4" /> }
                        ].map((tab, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={`flex items-center gap-2 px-4 sm:px-6 py-2 pointer-coarse:min-h-11 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                                    activeTab === idx 
                                        ? 'bg-white text-[#1D1D1F] shadow-xs' 
                                        : 'text-[#515154] hover:text-[#1D1D1F]'
                                }`}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pillar Tab Content Bento */}
                <div className="rounded-3xl bg-white border border-black/5 p-8 md:p-12 shadow-xl">
                    {activeTab === 0 && (
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="flex-1 space-y-6">
                                <StatusBadge label="MÓDULO 01 · MOTOR DE OPTIMIZACIÓN" variant="primary" pulse={false} />
                                <h3 className="text-3xl md:text-4xl font-bold text-[#1D1D1F] font-display">
                                    De 3 semanas de incertidumbre a 1-3 días de confección.
                                </h3>
                                <p className="text-[#515154] text-base md:text-lg leading-relaxed font-normal">
                                    El motor algorítmico resuelve el horario de su colegio en minutos, respetando todas las variables pedagógicas: disponibilidad docente, topes de asignaturas por día, salas especializadas y bloques de co-docencia PIE.
                                </p>
                                <div className="space-y-3 text-sm text-[#1D1D1F]">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Reducción de más del 80% en tiempo administrativo del equipo UTP.</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Eliminación del doble traspaso de datos entre plataformas.</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Inyección automática de la malla horaria aprobada a los docentes.</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 w-full rounded-2xl overflow-hidden border border-black/5 bg-[#F5F5F7] p-2 shadow-inner">
                                <img src="/Generador.webp" alt="Pantalla de generación de horario de SyncroEdu con barra de progreso" width={1600} height={880} loading="lazy" decoding="async" className="w-full h-auto object-cover rounded-xl" />
                            </div>
                        </div>
                    )}

                    {activeTab === 1 && (
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="flex-1 space-y-6">
                                <StatusBadge label="MÓDULO 02 · VALIDACIÓN NORMATIVA" variant="success" pulse={false} />
                                <h3 className="text-3xl md:text-4xl font-bold text-[#1D1D1F] font-display">
                                    Auditoría automática de las Leyes 20.903, 21.625 y 19.070.
                                </h3>
                                <p className="text-[#515154] text-base md:text-lg leading-relaxed font-normal">
                                    SyncroEdu funciona como una herramienta de apoyo normativo continuo. Comprueba en tiempo real que cada docente mantenga la proporción lectiva y no lectiva exigida por la legislación chilena, para ayudar a prevenir sanciones antes de una fiscalización.
                                </p>
                                <div className="rounded-2xl bg-[#F5F5F7] border border-black/5 p-4 text-xs font-mono text-[#1D1D1F]">
                                    <div className="grid grid-cols-3 font-bold border-b border-black/10 pb-2 mb-2">
                                        <div>Régimen Normativo</div>
                                        <div className="text-center">Lectivas</div>
                                        <div className="text-center">No Lectivas</div>
                                    </div>
                                    <div className="grid grid-cols-3 py-1 text-[#515154]">
                                        <div className="font-semibold text-[#1D1D1F]">Estándar Nacional</div>
                                        <div className="text-center text-[#1F7A38] font-bold">65%</div>
                                        <div className="text-center text-[#1F7A38] font-bold">35%</div>
                                    </div>
                                    <div className="grid grid-cols-3 py-1 text-[#515154]">
                                        <div className="font-semibold text-[#1D1D1F]">1° Ciclo (≥80% Prioritarios)</div>
                                        <div className="text-center text-[#007AFF] font-bold">60%</div>
                                        <div className="text-center text-[#007AFF] font-bold">40%</div>
                                    </div>
                                </div>
                                <div className="space-y-3 text-sm text-[#1D1D1F]">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Semáforo de cumplimiento verde/amarillo/rojo por cada docente.</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Clasificación MINEDUC automática para anexos contractuales.</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 w-full rounded-2xl overflow-hidden border border-black/5 bg-[#F5F5F7] p-2 shadow-inner">
                                <img src="/Semaforo-1.webp" alt="Semáforo de cumplimiento normativo por docente en SyncroEdu" width={1600} height={424} loading="lazy" decoding="async" className="w-full h-auto object-cover rounded-xl" />
                            </div>
                        </div>
                    )}

                    {activeTab === 2 && (
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="flex-1 space-y-6">
                                <StatusBadge label="MÓDULO 03 · CONTINUIDAD EN TERRENO" variant="purple" pulse={false} />
                                <h3 className="text-3xl md:text-4xl font-bold text-[#1D1D1F] font-display">
                                    Reemplazos urgentes resueltos en segundos.
                                </h3>
                                <p className="text-[#515154] text-base md:text-lg leading-relaxed font-normal">
                                    Los directivos pueden resolver ausencias imprevistas apenas se producen. El buscador examina toda la dotación disponible y sugiere al docente o reemplazante idóneo.
                                </p>
                                <div className="space-y-3 text-sm text-[#1D1D1F]">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>App directiva para iOS y Android, próximamente en App Store y Google Play.</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Buscador de personal disponible en tiempo real según especialidad.</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Generación de bitácora oficial en PDF lista para fiscalizaciones MINEDUC.</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 w-full rounded-2xl overflow-hidden border border-black/5 bg-[#F5F5F7] p-2 shadow-inner">
                                <img src="/Dashboard-movil.webp" alt="App móvil de SyncroEdu con el resumen operativo y la cobertura de reemplazos del día" width={1600} height={1231} loading="lazy" decoding="async" className="w-full h-auto object-cover rounded-xl" />
                            </div>
                        </div>
                    )}

                    {activeTab === 3 && (
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="flex-1 space-y-6">
                                <StatusBadge label="MÓDULO 04 · ANALÍTICA DE PERSONAS" variant="warning" pulse={false} />
                                <h3 className="text-3xl md:text-4xl font-bold text-[#1D1D1F] font-display">
                                    Decisiones estratégicas respaldadas con analítica de RRHH.
                                </h3>
                                <p className="text-[#515154] text-base md:text-lg leading-relaxed font-normal">
                                    SyncroEdu traduce la operación diaria en indicadores de gestión de personas: ausentismo reiterado, tasa de ocupación de aulas y simulador financiero para el programa PIE.
                                </p>
                                <div className="space-y-3 text-sm text-[#1D1D1F]">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Cálculo automático de Bradford Factor (ausentismo corto y frecuente).</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Índice de Ocupación Docente y ratio de alumnos por profesional.</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                        <span>Simulador de costos y proyecciones presupuestarias para sostenedores.</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 w-full rounded-2xl overflow-hidden border border-black/5 bg-[#F5F5F7] p-2 shadow-inner">
                                <img src="/Gestion-de-personas.webp" alt="Panel de analítica de personas de SyncroEdu: ausentismo, ocupación docente y simulador de costos" width={1600} height={1122} loading="lazy" decoding="async" className="w-full h-auto object-cover rounded-xl" />
                            </div>
                        </div>
                    )}
                </div>

                <nav aria-label="Módulos de SyncroEdu" className="mt-8 flex flex-wrap justify-center gap-2">
                    {MODULOS.map((modulo) => (
                        <Link
                            key={modulo.slug}
                            to={`/syncroedu/${modulo.slug}/`}
                            className="inline-flex items-center min-h-11 px-4 rounded-full bg-white border border-black/5 text-sm font-semibold text-[#1D1D1F] hover:border-[#34C759]/40 transition-colors"
                        >
                            {modulo.nombre}
                        </Link>
                    ))}
                </nav>
            </section>

            {/* SECCIÓN 8 — CASO DE ÉXITO VERIFICADO */}
            <section id="caso-piloto" className="py-16 md:py-24 px-6 max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <StatusBadge label="CASO REAL" variant="success" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display">
                        Establecimiento Subvencionado: De 3 semanas a 1-3 días
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-2xl mx-auto font-normal">
                        Resultados reportados por el colegio piloto: establecimiento particular subvencionado con jornada escolar completa.
                    </p>
                </div>

                <BentoCard glowColor="#34C759" className="p-8 md:p-10 mb-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-black/5 text-center sm:text-left">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 flex items-center justify-center text-[#34C759]">
                                <Award className="w-7 h-7" />
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-[#1D1D1F] font-display">Colegio Particular Subvencionado</h3>
                                <p className="text-xs text-[#515154]">Región del Biobío · Jornada Escolar Completa (JEC)</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 text-xs font-bold text-[#1F7A38]">
                            <span className="bg-[#34C759]/10 px-3 py-1.5 rounded-full border border-[#34C759]/20">62 Docentes</span>
                            <span className="bg-[#34C759]/10 px-3 py-1.5 rounded-full border border-[#34C759]/20">36 Asistentes</span>
                            <span className="bg-[#34C759]/10 px-3 py-1.5 rounded-full border border-[#34C759]/20">900+ Alumnos</span>
                        </div>
                    </div>

                    <div className="mt-8 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-black/5 text-xs font-bold text-[#515154] uppercase tracking-wider">
                                    <th className="py-3 px-4">Indicador de Desempeño</th>
                                    <th className="py-3 px-4 text-[#D70015]">Método Previo (Excel)</th>
                                    <th className="py-3 px-4 text-[#1F7A38]">Con SyncroEdu</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/5">
                                <tr>
                                    <td className="py-4 px-4 font-semibold text-[#1D1D1F]">Tiempo de confección del horario</td>
                                    <td className="py-4 px-4 text-[#D70015]">3 semanas intensivas de UTP</td>
                                    <td className="py-4 px-4 text-[#1F7A38] font-bold">1 a 3 días hábiles</td>
                                </tr>
                                <tr>
                                    <td className="py-4 px-4 font-semibold text-[#1D1D1F]">Cuadratura de horarios y contratos para remuneraciones</td>
                                    <td className="py-4 px-4 text-[#D70015]">Manual (alto riesgo de error humano)</td>
                                    <td className="py-4 px-4 text-[#1F7A38] font-bold">Validada por el sistema</td>
                                </tr>
                                <tr>
                                    <td className="py-4 px-4 font-semibold text-[#1D1D1F]">Trazabilidad legal ante fiscalización</td>
                                    <td className="py-4 px-4 text-[#D70015]">Parcial e incompleta</td>
                                    <td className="py-4 px-4 text-[#1F7A38] font-bold">Registro auditable de cada cambio</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </BentoCard>
            </section>

            {/* SECCIÓN 9 — ROLES DIRECTIVOS BENTO */}
            <section id="roles" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="INTEGRACIÓN TRANSVERSAL" variant="primary" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display">
                        Respuesta a las prioridades de cada miembro directivo
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-2xl mx-auto font-normal">
                        Una plataforma que une a Sostenedores, Directores y Jefaturas de UTP en un único canal de verdad técnica.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <BentoCard glowColor="#007AFF">
                        <div className="w-12 h-12 rounded-2xl bg-[#007AFF]/10 border border-[#007AFF]/20 flex items-center justify-center text-[#007AFF] mb-5">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-1 font-display">Para el Sostenedor</h3>
                        <p className="text-xs text-[#0066CC] font-semibold mb-4">Control Financiero y Mitigación de Riesgos</p>
                        <ul className="space-y-3 text-sm text-[#515154]">
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#007AFF] shrink-0 mt-0.5" />
                                <span>Menor riesgo de multas de la Superintendencia.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#007AFF] shrink-0 mt-0.5" />
                                <span>Protección de fondos de Subvención PIE.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#007AFF] shrink-0 mt-0.5" />
                                <span>Detección de sobrecontrataciones y fugas de nómina.</span>
                            </li>
                        </ul>
                    </BentoCard>

                    <BentoCard glowColor="#34C759">
                        <div className="w-12 h-12 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 flex items-center justify-center text-[#34C759] mb-5">
                            <Smartphone className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-1 font-display">Para la Dirección</h3>
                        <p className="text-xs text-[#1F7A38] font-semibold mb-4">Continuidad y Operación Diaria</p>
                        <ul className="space-y-3 text-sm text-[#515154]">
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Reemplazos asignados en la plataforma.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Alertas para evitar aulas sin docente durante la jornada.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                                <span>Bitácora de reemplazos lista para fiscalizaciones.</span>
                            </li>
                        </ul>
                    </BentoCard>

                    <BentoCard glowColor="#5856D6">
                        <div className="w-12 h-12 rounded-2xl bg-[#5856D6]/10 border border-[#5856D6]/20 flex items-center justify-center text-[#5856D6] mb-5">
                            <Clock className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1D1D1F] mb-1 font-display">Para la UTP</h3>
                        <p className="text-xs text-[#5856D6] font-semibold mb-4">Agilidad Pedagógica sin Estrés</p>
                        <ul className="space-y-3 text-sm text-[#515154]">
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#5856D6] shrink-0 mt-0.5" />
                                <span>Horarios listos en 1 a 3 días, validados contra la normativa.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#5856D6] shrink-0 mt-0.5" />
                                <span>Asignación automática de horas de co-docencia.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#5856D6] shrink-0 mt-0.5" />
                                <span>Menos semanas de cálculos manuales.</span>
                            </li>
                        </ul>
                    </BentoCard>
                </div>
            </section>

            {/* SECCIÓN 10 — PROCESO DE IMPLEMENTACIÓN BENTO */}
            <section id="proceso" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="DESPLIEGUE RÁPIDO" variant="success" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display">
                        Puesta en marcha en 1 semana
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-2xl mx-auto font-normal">
                        Un proceso acompañado por especialistas en normativa educacional chilena, con 2 meses de acompañamiento posterior.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { step: '01', title: 'Diagnóstico Inicial', desc: 'Revisión breve de la dotación y estructura contractual del colegio.', time: 'Mismo día', icon: <Phone className="w-5 h-5 text-[#34C759]" /> },
                        { step: '02', title: 'Demo Personalizada', desc: 'Sesión técnica de 30-45 minutos mostrando la plataforma con datos modelo.', time: '45 minutos', icon: <Zap className="w-5 h-5 text-[#34C759]" /> },
                        { step: '03', title: 'Carga & Setup', desc: 'Importación segura de dotación, salas, asignaturas y restricciones.', time: '2-3 días', icon: <Cloud className="w-5 h-5 text-[#34C759]" /> },
                        { step: '04', title: 'Capacitación Directiva', desc: '3 talleres virtuales con el equipo de UTP, Dirección y Administración.', time: '1 semana', icon: <Award className="w-5 h-5 text-[#34C759]" /> }
                    ].map((item, i) => (
                        <BentoCard key={i} glowColor="#34C759" className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-2xl font-black text-[#1F7A38] font-mono">{item.step}</span>
                                <span className="text-xs font-semibold text-[#515154] bg-[#E8E8ED] px-2.5 py-1 rounded-full">{item.time}</span>
                            </div>
                            <div className="mb-3">{item.icon}</div>
                            <h3 className="font-bold text-base text-[#1D1D1F] mb-2 font-display">{item.title}</h3>
                            <p className="text-sm text-[#515154] leading-relaxed">{item.desc}</p>
                        </BentoCard>
                    ))}
                </div>
            </section>

            {/* SECCIÓN 11 — INFRAESTRUCTURA & SEGURIDAD */}
            <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="SEGURIDAD EMPRESARIAL" variant="primary" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-4 font-display">
                        Infraestructura en la nube
                    </h2>
                    <p className="text-base md:text-lg text-[#515154] max-w-2xl mx-auto font-normal">
                        Protegemos la privacidad y la seguridad de los datos de su institución.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <BentoCard glowColor="#007AFF">
                        <Cloud className="w-8 h-8 text-[#007AFF] mb-4" />
                        <h3 className="font-bold text-base text-[#1D1D1F] mb-2 font-display">Google Cloud Platform</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">Infraestructura en Google Cloud (Cloud Run y Cloud SQL), región Santiago, con alta disponibilidad, respaldo automático y disponibilidad objetivo mensual de 99,5 %.</p>
                    </BentoCard>

                    <BentoCard glowColor="#34C759">
                        <Lock className="w-8 h-8 text-[#34C759] mb-4" />
                        <h3 className="font-bold text-base text-[#1D1D1F] mb-2 font-display">Cifrado de datos</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">Datos cifrados en tránsito y en reposo.</p>
                    </BentoCard>

                    <BentoCard glowColor="#5856D6">
                        <Building2 className="w-8 h-8 text-[#5856D6] mb-4" />
                        <h3 className="font-bold text-base text-[#1D1D1F] mb-2 font-display">Datos separados por colegio</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">Cada establecimiento accede solo a sus propios datos, con separación lógica por institución.</p>
                    </BentoCard>

                    <BentoCard glowColor="#FF9500">
                        <Zap className="w-8 h-8 text-[#FF9500] mb-4" />
                        <h3 className="font-bold text-base text-[#1D1D1F] mb-2 font-display">Sincronización Continua</h3>
                        <p className="text-sm text-[#515154] leading-relaxed">Cualquier ajuste queda disponible al instante para el equipo directivo.</p>
                    </BentoCard>
                </div>
            </section>

            {/* SECCIÓN 12 — FAQ ACCORDION BENTO */}
            <section id="faq" className="py-16 md:py-24 px-6 max-w-4xl mx-auto">
                <div className="text-center mb-14">
                    <StatusBadge label="PREGUNTAS FRECUENTES" variant="primary" pulse={false} className="mb-4" />
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] font-display">
                        Preguntas Frecuentes sobre SyncroEdu
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="rounded-2xl border border-black/5 bg-white overflow-hidden shadow-xs">
                            <button 
                                id={`faq-pregunta-${i}`}
                                aria-expanded={faqOpen === i}
                                aria-controls={`faq-respuesta-${i}`}
                                className="w-full text-left px-6 py-5 font-bold text-[#1D1D1F] flex justify-between items-center hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                            >
                                <span className="pr-4 font-display text-base md:text-lg">{faq.q}</span>
                                <span aria-hidden="true" className="text-xl font-bold text-[#1F7A38] shrink-0">{faqOpen === i ? '−' : '+'}</span>
                            </button>
                            {/* La respuesta siempre está en el HTML (oculta) para los buscadores que no ejecutan JavaScript. */}
                            <div id={`faq-respuesta-${i}`} role="region" aria-labelledby={`faq-pregunta-${i}`} hidden={faqOpen !== i}>
                                <div className="px-6 pb-6 text-[#515154] text-sm leading-relaxed border-t border-black/5 pt-4">
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-8 text-center">
                    <Link to="/syncroedu/planes/" className="touch-target font-semibold text-[#0066CC] hover:underline underline-offset-2">
                        Ver planes y precios
                    </Link>
                </p>
            </section>

            {/* SECCIÓN 13 — FORMULARIO & CONTACTO BENTO */}
            <section id="formulario" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5 space-y-6">
                        <StatusBadge label="DEMOSTRACIÓN TÉCNICA PERSONALIZADA" variant="success" pulse={true} />
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] font-display" style={{ textWrap: 'balance' }}>
                            Agende una demostración con datos reales.
                        </h2>
                        <p className="text-[#515154] text-base leading-relaxed font-normal">
                            En 30 a 45 minutos le mostraremos SyncroEdu operando con un caso similar al de su establecimiento.
                        </p>

                        <div className="space-y-3 pt-2">
                            <div className="flex items-center gap-3 text-sm text-[#1D1D1F]">
                                <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                <span>Generador algorítmico trabajando en vivo.</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#1D1D1F]">
                                <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                <span>Calculadora 65/35 auditando contratos docentes.</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#1D1D1F]">
                                <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                <span>Demostración de la gestión de reemplazos urgentes.</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#1D1D1F]">
                                <CheckCircle2 className="w-5 h-5 text-[#34C759] shrink-0" />
                                <span>Simulación de ahorro y protección de subvención PIE.</span>
                            </div>
                        </div>

                        <div className="pt-4">
                            <a 
                                href={whatsappLink('syncroedu')} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center gap-3 bg-white px-6 py-3.5 rounded-full shadow-sm border border-black/5 hover:border-[#34C759] text-[#1D1D1F] font-bold text-sm transition-all"
                            >
                                <Phone className="w-4 h-4 text-[#34C759]" />
                                <span>{SALES_PHONE_DISPLAY} (WhatsApp Directo)</span>
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="rounded-3xl bg-white border border-black/5 p-8 md:p-10 shadow-xl">
                            <div className="border-b border-black/5 pb-4 mb-6">
                                <h3 className="text-xl font-bold text-[#1D1D1F] font-display">Solicitar Demo Gratuita de SyncroEdu</h3>
                                <p className="text-xs text-[#515154]">Complete los datos para coordinar una sesión técnica vía Meet o Zoom.</p>
                            </div>

                            <HubSpotForm
                                formId={HUBSPOT_FORMS.syncroeduDemo}
                                whatsappProduct="syncroedu"
                                whatsappMessage="Hola, quiero agendar una demo de SyncroEdu"
                                className="[&_.hs-form]:!font-sans"
                            />

                            <p className="text-xs text-center text-[#515154] pt-4">
                                Sus datos se tratan según nuestra <Link to="/privacidad-syncroedu/" className="underline hover:text-[#1D1D1F] transition-colors">Política de Privacidad</Link>. No enviamos spam.
                            </p>
                            <p className="text-sm text-center pt-3">
                                <a
                                    href={whatsappLink('syncroedu', { message: 'Hola, quiero agendar una demo de SyncroEdu' })}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="touch-target font-semibold text-[#1F7A38] hover:underline underline-offset-2"
                                >
                                    ¿Prefiere WhatsApp? Escríbanos
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECCIÓN 14 — CTA FINAL */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="rounded-3xl bg-[#1C1C1E] border border-white/10 p-12 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                        <StatusBadge label="TEMPORADA DE CONTRATACIÓN ESCOLAR" variant="success" pulse={true} className="mx-auto" onDark />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-display" style={{ textWrap: 'balance' }}>
                            Llegue al inicio del año escolar con certeza legal y sin semanas de estrés.
                        </h2>
                        <p className="text-base sm:text-lg text-[#A1A1A6] font-normal leading-relaxed">
                            Le demostraremos en vivo cómo SyncroEdu resuelve en días lo que hoy le toma semanas a su equipo.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <PrimaryButton 
                                variant="green"
                                size="lg"
                                href={whatsappLink('syncroedu', { message: 'Hola, quisiera agendar una demostración de SyncroEdu' })}
                                target="_blank"
                                rel="noopener noreferrer"
                                icon={<MessageSquare className="w-4 h-4 text-white" />}
                            >
                                Hablar por WhatsApp
                            </PrimaryButton>

                            <PrimaryButton 
                                variant="secondary"
                                size="lg"
                                onClick={() => scrollToId('formulario')}
                            >
                                Completar Formulario
                            </PrimaryButton>
                        </div>
                    </div>
                </div>
            </section>

            </main>

            {/* SECCIÓN 15 — FOOTER APPLE HIG */}
            <footer className="bg-[#1C1C1E] text-[#A1A1A6] py-14 text-sm border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                    <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center gap-2">
                            <LogoContainer className="w-8 h-8 bg-white/10 border-white/15">
                                <img src="/Logo-SyncroEdu.png" alt="SyncroEdu" width={254} height={289} loading="lazy" decoding="async" className="h-5 w-5 object-contain" />
                            </LogoContainer>
                            <span className="font-bold text-lg text-white tracking-tight">SyncroEdu</span>
                        </div>
                        <p className="text-xs text-[#A1A1A6] max-w-md leading-relaxed">
                            La plataforma de Compliance Escolar, Continuidad Operativa y Optimización de Recursos Humanos para establecimientos educacionales en Chile. Desarrollada por BE Academic.
                        </p>
                        <SocialLinks variante="dark" />
                    </div>

                    <div>
                        <h3 className="font-bold text-xs uppercase tracking-widest text-white mb-4">Navegación</h3>
                        <div className="flex flex-col gap-2.5 text-xs">
                            <button onClick={() => scrollToId('pilares')} className="hover:text-white transition-colors text-left cursor-pointer">Funcionalidades</button>
                            <button onClick={() => scrollToId('riesgo-financiero')} className="hover:text-white transition-colors text-left cursor-pointer">Riesgo Financiero</button>
                            <button onClick={() => scrollToId('caso-piloto')} className="hover:text-white transition-colors text-left cursor-pointer">Caso real</button>
                            <button onClick={() => scrollToId('faq')} className="hover:text-white transition-colors text-left cursor-pointer">Preguntas Frecuentes</button>
                            <Link to="/syncroedu/planes/" className="hover:text-white transition-colors">Planes y precios</Link>
                            {MODULOS.map((modulo) => (
                                <Link key={modulo.slug} to={`/syncroedu/${modulo.slug}/`} className="hover:text-white transition-colors">{modulo.nombre}</Link>
                            ))}
                            <Link to="/recursos/" className="hover:text-white transition-colors">Recursos</Link>
                            <Link to="/recursos/calculadora-horas-docentes/" className="hover:text-white transition-colors">Calculadora de horas docentes</Link>
                            <Link to="/privacidad/" className="hover:text-white transition-colors">Política de privacidad</Link>
                            <Link to="/cookies/" className="hover:text-white transition-colors">Política de cookies</Link>
                            <button type="button" onClick={openCookiePreferences} className="hover:text-white transition-colors">Preferencias de cookies</button>
                            <Link to="/legal/" className="hover:text-white transition-colors">Información Legal</Link>
                            <Link to="/condiciones-syncroedu/" className="hover:text-white transition-colors">Condiciones de Servicio</Link>
                            <Link to="/privacidad-syncroedu/" className="hover:text-white transition-colors">Política de Privacidad</Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-xs uppercase tracking-widest text-white mb-4">Contacto</h3>
                        <div className="space-y-2 text-xs">
                            <p className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-[#34C759]" />
                                <a href={`tel:${SALES_PHONE_TEL}`} className="hover:text-white transition-colors">{SALES_PHONE_DISPLAY}</a>
                            </p>
                            <p className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-[#34C759]" />
                                <a href={`mailto:${SALES_EMAIL}`} className="hover:text-white transition-colors">{SALES_EMAIL}</a>
                            </p>
                            <p className="text-xs text-[#A1A1A6] pt-2">{BUSINESS_HOURS}</p>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-xs text-[#A1A1A6] gap-4">
                    <p>SyncroEdu &copy; {new Date().getFullYear()} Sociedad de Formación BE Academic Limitada. Todos los derechos reservados.</p>
                    <p>Plataforma de compliance escolar para establecimientos educacionales de Chile.</p>
                </div>
            </footer>

            {/* BOTÓN FLOTANTE WHATSAPP APPLE HIG */}
            <aside aria-label="Contacto por WhatsApp">
            <a 
                href={whatsappLink('syncroedu', { message: 'Hola, deseo consultar sobre SyncroEdu' })} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-50 flex items-center gap-2.5 min-h-12 bg-[#1F7A38] text-white px-5 py-3 rounded-full shadow-[0_4px_20px_rgba(31,122,56,0.4)] font-semibold text-sm hover:scale-105 active:scale-95 transition-all"
                aria-label="Contactar por WhatsApp"
            >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span className="hidden sm:inline">¿Dudas? Hablemos</span>
            </a>
            </aside>
        </div>
    );
}
