import { Fragment } from 'react';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import Home from './pages/Home';
import Portal from './pages/Portal';
import SyncroEdu from './pages/SyncroEdu';
import SyncroEduPlanes from './pages/SyncroEduPlanes';
import Contacto from './pages/Contacto';
import Skolvik from './pages/Skolvik';
import Legal from './pages/Legal';
import PrivacidadSyncroEdu from './pages/PrivacidadSyncroEdu';
import CondicionesSyncroEdu from './pages/CondicionesSyncroEdu';
import CalculadoraHorasDocentes from './pages/CalculadoraHorasDocentes';
import TablaHorasDocentes from './pages/TablaHorasDocentes';
import ConversorHoras from './pages/ConversorHoras';
import Recursos from './pages/Recursos';
import GuiaRegla6535 from './pages/GuiaRegla6535';
import GuiaHorasNoLectivas from './pages/GuiaHorasNoLectivas';
import GuiaHorasPie from './pages/GuiaHorasPie';
import GuiaCodocencia from './pages/GuiaCodocencia';
import GuiaHorarioChile from './pages/GuiaHorarioChile';
import GuiaCargasHorarias from './pages/GuiaCargasHorarias';
import GuiaJornadaEstatuto from './pages/GuiaJornadaEstatuto';
import ComparativaHorarios from './pages/ComparativaHorarios';
import SyncroEduAsc from './pages/SyncroEduAsc';
import SyncroEduModulo from './pages/SyncroEduModulo';
import Privacidad from './pages/Privacidad';
import Cookies from './pages/Cookies';
import { MODULOS } from './data/syncroeduModulos';
import NotFound from './pages/NotFound';
import ScrollManager from './components/ScrollManager';
import SkipLink from './components/SkipLink';
import CookieConsent from './components/CookieConsent';

/** Rutas del sitio. El router lo pone main.tsx (BrowserRouter) o entry-server.tsx (StaticRouter). */
export default function App() {
    return (
        <HelmetProvider>
            <MotionConfig reducedMotion="user">
                <SkipLink />
                <CookieConsent />
                <ScrollManager />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/syncroedu" element={<SyncroEdu />} />
                    <Route path="/syncroedu/planes" element={<SyncroEduPlanes />} />
                    {MODULOS.map((modulo) => (
                        <Fragment key={modulo.slug}>
                            <Route path={`/syncroedu/${modulo.slug}`} element={<SyncroEduModulo modulo={modulo} />} />
                        </Fragment>
                    ))}
                    <Route path="/skolvik" element={<Skolvik />} />
                    {/* Nexus (nombre anterior) cambió a Skolvik. */}
                    <Route path="/nexus" element={<Navigate to="/skolvik/" replace />} />
                    <Route path="/contacto" element={<Contacto />} />
                    <Route path="/acceso" element={<Portal />} />
                    <Route path="/legal" element={<Legal />} />
                    <Route path="/privacidad" element={<Privacidad />} />
                    <Route path="/cookies" element={<Cookies />} />
                    <Route path="/privacidad-syncroedu" element={<PrivacidadSyncroEdu />} />
                    <Route path="/condiciones-syncroedu" element={<CondicionesSyncroEdu />} />
                    <Route path="/recursos/calculadora-horas-docentes" element={<CalculadoraHorasDocentes />} />
                    <Route path="/recursos" element={<Recursos />} />
                    <Route path="/recursos/guia-regla-65-35" element={<GuiaRegla6535 />} />
                    <Route path="/recursos/guia-horas-no-lectivas" element={<GuiaHorasNoLectivas />} />
                    <Route path="/recursos/guia-horas-pie-decreto-170" element={<GuiaHorasPie />} />
                    <Route path="/recursos/guia-codocencia-pie" element={<GuiaCodocencia />} />
                    <Route path="/recursos/programa-cargas-horarias-docentes" element={<GuiaCargasHorarias />} />
                    <Route path="/recursos/como-hacer-horario-escolar-chile" element={<GuiaHorarioChile />} />
                    <Route path="/recursos/estatuto-docente-jornada" element={<GuiaJornadaEstatuto />} />
                    <Route path="/recursos/comparativa-programas-horarios-escolares" element={<ComparativaHorarios />} />
                    <Route path="/recursos/syncroedu-y-asc-horarios" element={<SyncroEduAsc />} />
                    <Route path="/recursos/tabla-horas-lectivas-no-lectivas" element={<TablaHorasDocentes />} />
                    <Route path="/recursos/conversor-horas-pedagogicas-cronologicas" element={<ConversorHoras />} />
                    {/* URL antigua con tráfico en Google; el build también genera una página de redirección estática. */}
                    <Route path="/material-gratuito" element={<Navigate to="/recursos/calculadora-horas-docentes/" replace />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </MotionConfig>
        </HelmetProvider>
    );
}
