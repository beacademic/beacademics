import { SOCIAL_LINKS } from '../config/social';

/** Íconos de redes (trazo simple, sin dependencias de marca). */
const REDES = [
    {
        nombre: 'LinkedIn',
        href: SOCIAL_LINKS.linkedin,
        path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
    },
    {
        nombre: 'Instagram',
        href: SOCIAL_LINKS.instagram,
        path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
    },
    {
        nombre: 'Facebook',
        href: SOCIAL_LINKS.facebook,
        path: 'M14 8V6a1 1 0 0 1 1-1h2V1h-3a5 5 0 0 0-5 5v2H6v4h3v10h4V12h3l1-4z',
    },
] as const;

interface SocialLinksProps {
    /** "dark" para pies sobre fondo oscuro, "light" para fondo claro. */
    variante?: 'dark' | 'light';
    className?: string;
}

/** Enlaces a los perfiles de BE Academic en LinkedIn, Instagram y Facebook. */
export default function SocialLinks({ variante = 'dark', className = '' }: SocialLinksProps) {
    const color = variante === 'dark' ? 'hover:text-white' : 'hover:text-[#1D1D1F]';
    return (
        <ul className={`flex items-center gap-4 ${className}`} aria-label="Redes sociales de BE Academic">
            {REDES.map((red) => (
                <li key={red.nombre}>
                    <a
                        href={red.href}
                        target="_blank"
                        rel="noopener noreferrer me"
                        aria-label={`BE Academic en ${red.nombre}`}
                        title={red.nombre}
                        className={`inline-flex transition-colors ${color}`}
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
                            <path d={red.path} />
                        </svg>
                    </a>
                </li>
            ))}
        </ul>
    );
}
