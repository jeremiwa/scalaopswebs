import { Fragment, useRef, useState, type SyntheticEvent } from 'react';
import { Reveal, Eyebrow } from './ui';

/**
 * /meta-ads · "Ellos ya confían en nosotros": dos filas de capturas de llamadas reales
 * (Fathom, 2025 y 2026) que se mueven solas, en sentidos opuestos, sin fin.
 *
 * Las imágenes están en public/images/llamadas (llamada-01.webp … llamada-66.webp,
 * 640×360, ~12 KB cada una). Los nombres de archivo no llevan el nombre del
 * cliente a propósito. Para sumar o sacar capturas: cambiar TOTAL o la lista.
 */
const TOTAL = 66;
const capturas = Array.from({ length: TOTAL }, (_, i) => `/images/llamadas/llamada-${String(i + 1).padStart(2, '0')}.webp`);

// Se reparten alternadas para que cada fila mezcle 2025 y 2026.
const filaA = capturas.filter((_, i) => i % 2 === 0);
const filaB = capturas.filter((_, i) => i % 2 === 1).reverse();

function Fila({ imagenes, sentido, segundos }: { imagenes: string[]; sentido: 'izquierda' | 'derecha'; segundos: number }) {
  // La lista va dos veces: al llegar a la mitad, vuelve al principio sin salto.
  // Separación con margen (no con gap): así la mitad de la pista mide justo una lista y el salto no se ve.
  const pista = [...imagenes, ...imagenes];
  return (
    <div className="clientes-fila group relative w-full overflow-hidden">
      <div
        className={`clientes-pista flex w-max ${sentido === 'derecha' ? 'clientes-pista--derecha' : ''}`}
        style={{ animationDuration: `${segundos}s` }}
      >
        {pista.map((src, i) => {
          const copia = i >= imagenes.length;
          return (
            <div
              key={`${src}-${i}`}
              aria-hidden={copia || undefined}
              className="relative mr-3 aspect-video w-[220px] shrink-0 overflow-hidden md:mr-4 rounded-[14px] border border-white/10 bg-[#0b0d10] sm:w-[260px] md:w-[300px]"
            >
              <img
                src={src}
                alt={copia ? '' : 'Captura de una llamada de SCALA con un cliente'}
                width={640}
                height={360}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Testimonios en video: tramos de llamadas reales en Fathom (ver el doc "Momentos de
 * llamadas para videos 2026"), recortados a la cámara de quien habla, con subtítulos
 * quemados. Archivos en public/videos/testimonios (640×360, ~1 MB cada uno).
 * Permiso de todos confirmado por Franco (19/11/2026). Si alguno pide que lo saquemos,
 * se borra su entrada de esta lista (y sus dos archivos). Ordenados para alternar empresas.
 */
const TESTIMONIOS = [
  {
    id: 'edgar-roller-contratos',
    nombre: 'Edgar Rodas',
    empresa: 'Roller Cheaper',
    cita: 'Ya con esto, solo con esto, estamos sumando contratos.',
  },
  {
    id: 'dr-estudio-consultas',
    nombre: 'Ana Paula y Natalia',
    empresa: 'DR Estudio Jurídico',
    cita: 'Por semana, como ocho o diez consultas. Un montón. Antes, nada que ver.',
  },
  {
    id: 'jorge-remolques-instagram',
    nombre: 'Jorge López Vida',
    empresa: 'Remolques Panamericana',
    cita: 'No hablé con ninguna otra empresa. Hasta ahora, lo que vi me encanta.',
  },
  {
    id: 'jordi-falcon-informe',
    nombre: 'Jordi Falcón',
    empresa: 'Finques Falcón · Barcelona',
    cita: 'El informe que me ha presentado Franco, para mí, es espectacular.',
  },
  {
    id: 'nahuel-fadecrom-firmo',
    nombre: 'Nahuel Dastugue',
    empresa: 'Fadecrom · Fundición',
    cita: 'Ya, sin que me muestren nada, yo te digo que sí. ¿Dónde firmo?',
  },
  {
    id: 'cristhian-roller-humano',
    nombre: 'Cristhian Rodas',
    empresa: 'Roller Cheaper',
    cita: 'Que siga el bot, porque lo hace excelente. Mejor que un humano.',
  },
  {
    id: 'hernan-bien-hecho',
    nombre: 'Hernán Orellana',
    empresa: 'Fuerza de ventas tercerizada',
    cita: 'Me imaginaba que estaba automatizado, pero estaba muy bien hecho.',
  },
  {
    id: 'jordi-falcon-videos',
    nombre: 'Jordi Falcón',
    empresa: 'Finques Falcón · Barcelona',
    cita: 'Este es el tipo de video que yo siempre he querido tener.',
  },
  {
    id: 'thiago-follow-up',
    nombre: 'Thiago Monechesi',
    empresa: 'Cobrando · Software para comercios',
    cita: 'Hasta ahora no lo vi en ningún otro: te va haciendo el follow-up solo.',
  },
  {
    id: 'cristhian-roller-agente',
    nombre: 'Cristhian Rodas',
    empresa: 'Roller Cheaper',
    cita: 'No le tenía mucha fe al bot. La verdad, me sorprende: tiene sentido común.',
  },
];

type Testimonio = (typeof TESTIMONIOS)[number];

// Uno a la vez: al darle play a uno, se pausan los demás.
const pausarLosDemas = (e: SyntheticEvent<HTMLVideoElement>) => {
  document.querySelectorAll<HTMLVideoElement>('#testimonios-video video').forEach((v) => {
    if (v !== e.currentTarget) v.pause();
  });
};

function TarjetaVideo({ t }: { t: Testimonio }) {
  const video = useRef<HTMLVideoElement>(null);
  // Antes del primer play se ve el póster con un botón grande; después, los controles del navegador.
  const [empezado, setEmpezado] = useState(false);
  const reproducir = () => {
    setEmpezado(true);
    video.current?.play().catch(() => {});
  };

  return (
    <figure className="flex w-[82%] shrink-0 snap-center flex-col overflow-hidden rounded-[16px] border border-white/10 bg-[#0b0d10] sm:w-[60%] md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]">
      <div className="relative aspect-video w-full bg-black">
        <video
          ref={video}
          className="h-full w-full object-cover"
          src={`/videos/testimonios/${t.id}.mp4`}
          poster={`/videos/testimonios/${t.id}.webp`}
          width={640}
          height={360}
          controls={empezado}
          playsInline
          preload="none"
          onPlay={pausarLosDemas}
          aria-label={`Testimonio de ${t.nombre}, ${t.empresa}`}
        />
        {!empezado && (
          <button
            type="button"
            onClick={reproducir}
            className="group absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25"
            aria-label={`Ver el testimonio de ${t.nombre}`}
          >
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full text-black shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #185de8, #6bdda1)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col gap-3 p-5">
        <blockquote className="text-[15px] leading-[1.5] text-white/85">“{t.cita}”</blockquote>
        <div className="mt-auto">
          <span className="block text-[14px] font-semibold text-white">{t.nombre}</span>
          <span className="block text-[13px] text-white/55">{t.empresa}</span>
        </div>
      </figcaption>
    </figure>
  );
}

function TestimoniosEnVideo() {
  return (
    <div id="testimonios-video" className="meta-shell mt-12 scroll-mt-24 lg:mt-16">
      <Reveal className="text-center">
        <Eyebrow>En sus propias palabras</Eyebrow>
      </Reveal>
      {/* En celular: una fila que se desliza de borde a borde (el margen negativo es el del meta-shell). */}
      <div className="-mx-[clamp(24px,6vw,40px)] mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(24px,6vw,40px)] pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {TESTIMONIOS.map((t) => (
          <Fragment key={t.id}>
            <TarjetaVideo t={t} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/**
 * Va en /meta-ads después de los testimonios. Las capturas ocupan todo el ancho (no van dentro
 * del meta-shell); el título y los videos sí, con el ritmo vertical de la landing (--section-y).
 */
export const MetaClientesConfian = () => {
  return (
    <section className="relative overflow-hidden bg-[#000000] py-[var(--section-y)]" id="clientes" aria-labelledby="clientes-titulo">
      <div className="meta-shell mb-8 lg:mb-12">
        <Reveal className="text-center">
          <Eyebrow>Llamadas reales</Eyebrow>
          <h2 id="clientes-titulo" className="mx-auto max-w-[760px] text-[28px] font-bold leading-[1.15] text-white lg:text-[40px]">
            Ellos ya confían en nosotros.
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[15px] leading-[1.55] text-white/60 lg:text-[17px]">
            Algunas de nuestras llamadas con dueños de negocio de Latinoamérica y España.
          </p>
        </Reveal>
      </div>

      <div className="relative flex flex-col gap-3 md:gap-4">
        {/* Bordes que se funden con el fondo */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 md:w-32" style={{ background: 'linear-gradient(to right, #000, transparent)' }} />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 md:w-32" style={{ background: 'linear-gradient(to left, #000, transparent)' }} />

        <Fila imagenes={filaA} sentido="izquierda" segundos={110} />
        <Fila imagenes={filaB} sentido="derecha" segundos={130} />
      </div>

      <TestimoniosEnVideo />

      <style>{`
        @keyframes clientes-desliza {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        .clientes-pista {
          animation-name: clientes-desliza;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .clientes-pista--derecha { animation-direction: reverse; }
        .clientes-fila:hover .clientes-pista { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .clientes-pista { animation: none; }
          .clientes-fila { overflow-x: auto; scrollbar-width: none; }
          .clientes-fila::-webkit-scrollbar { display: none; }
        }
      `}</style>
    </section>
  );
};
