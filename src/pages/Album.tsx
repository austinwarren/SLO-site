import { useRef } from 'react';
import posthog from 'posthog-js';

function VinylRecord() {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" className="shrink-0">
      <circle cx="16" cy="16" r="15" fill="#111" stroke="#a3a3a3" />
      <g fill="none" stroke="#525252">
        <circle cx="16" cy="16" r="12.5" />
        <circle cx="16" cy="16" r="10.5" />
        <circle cx="16" cy="16" r="8.5" />
      </g>
      <path d="M6 12a11 11 0 0 1 6-6m14 14a11 11 0 0 1-6 6" fill="none" stroke="#bdbdbd" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="6.5" fill="#d4d4d4" />
      <circle cx="16" cy="16" r="1.5" fill="#111" />
    </svg>
  );
}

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

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="mb-10 text-center font-display text-4xl font-black tracking-tighter sm:text-6xl">
        SATIN LOVE ORCHESTRA
        <span className="block text-neutral-400">THE ALBUM</span>
      </h1>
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
