import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { medirVideo } from '../lib/medicionContacto';

export interface Video {
    id: string;
    titulo: string;
    /** Duración legible para el botón, por ejemplo "1 min". */
    duracion: string;
    /** Portada propia: así no se contacta a YouTube antes del clic. */
    portada: { src: string; width: number; height: number };
}

/**
 * Video de YouTube que solo se carga cuando la persona pulsa reproducir (dominio youtube-nocookie.com).
 * Hasta entonces la página no se conecta con Google por este motivo. Ver la política de cookies.
 */
export default function VideoYouTube({ video }: { video: Video }) {
    const [activo, setActivo] = useState(false);

    return (
        <figure>
            <div className="relative aspect-video overflow-hidden rounded-3xl border border-black/5 bg-[#1C1C1E] shadow-xl">
                {activo ? (
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&hl=es`}
                        title={video.titulo}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="absolute inset-0 h-full w-full"
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => {
                            setActivo(true);
                            medirVideo(video.id);
                        }}
                        aria-label={`Reproducir el video (${video.duracion}): ${video.titulo}`}
                        className="group absolute inset-0 h-full w-full cursor-pointer"
                    >
                        <img
                            src={video.portada.src}
                            alt=""
                            width={video.portada.width}
                            height={video.portada.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-85"
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-semibold text-white shadow-xl transition-transform group-hover:scale-105">
                                <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                                Ver el video · {video.duracion}
                            </span>
                        </span>
                    </button>
                )}
            </div>
            <figcaption className="mt-3 text-center text-xs text-[#515154]">
                Al reproducirlo, su navegador se conecta con YouTube (Google), que puede guardar datos en su equipo. Vea la{' '}
                <Link to="/cookies/" className="underline hover:text-[#1D1D1F]">política de cookies</Link>.
            </figcaption>
        </figure>
    );
}
