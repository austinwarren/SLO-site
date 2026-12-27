import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import posthog from 'posthog-js';
import VinylRecord from '../components/VinylRecord';

const tracks = [
  ['Flyaway', '01 Flyaway'],
  ['Funkafobia', '02 Funkafobia'],
  ["Love O'Clock", "03 Love O'Clock 1"],
  ['Everybody Dance', '04 Everybody Dance'],
  ['What If That Were Me', '05 What If That Were Me'],
  ['Life Is One Big Party', '06 Life Is One Big Party 1'],
  ['Earthquake', '07 Earthquake'],
  ["Growin' Me A Mustache", "08 Growin' Me A Mustache"],
  ['So Very Fine', '09 So Very Fine'],
  ['Sticky Goo', '10 Sticky Goo'],
  ['Do You Love Me', '11 Do You Love Me'],
  ['Brother Sister Mother Mister', '12 Brother Sister Mother Mister'],
];

export default function Album() {
  const playing = useRef<HTMLAudioElement | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-4xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h1 className="font-display text-4xl font-black tracking-tighter sm:text-7xl">
          LOVE O&apos;CLOCK
        </h1>
        <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">
          THE OFFICIAL ALBUM · 1997
        </p>
        <p className="mt-3 text-base leading-relaxed text-white/70 sm:text-lg">
          12 original songs blending funk, disco, and soul.
        </p>
      </motion.header>
      <ol className="divide-y divide-white/10 rounded-[2rem] border border-white/10 bg-white/5 px-5 sm:px-8">
        {tracks.map(([title, filename]) => (
          <li key={filename} className="grid items-center gap-3 py-5 sm:grid-cols-2 sm:gap-6">
            <h2 className="flex items-center gap-3 font-bold">
              <VinylRecord />
              {title}
            </h2>
            <audio
              controls
              aria-label={title}
              preload="none"
              className="w-full min-w-0"
              onPlay={({ currentTarget }) => {
                if (playing.current !== currentTarget) playing.current?.pause();
                playing.current = currentTarget;
                posthog.capture('song_played', { song_title: title });
              }}
            >
              <source src={`${import.meta.env.BASE_URL}audio/SLO%20Album/${encodeURIComponent(filename)}.m4a`} type="audio/mp4" />
              Your browser does not support the audio element.
            </audio>
          </li>
        ))}
      </ol>
    </section>
  );
}
