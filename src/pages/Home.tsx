import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import ShowCard from '../components/ShowCard';
import Newsletter from '../components/Newsletter';
import VinylRecord from '../components/VinylRecord';

const eventStart = new Date('2026-12-31T20:00:00-08:00').getTime();

function getCountdown() {
  const totalSeconds = Math.max(0, Math.floor((eventStart - Date.now()) / 1000));

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function EventCountdown() {
  const [countdown, setCountdown] = useState(getCountdown);

  useEffect(() => {
    const interval = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    ['Days', countdown.days],
    ['Hours', countdown.hours],
    ['Minutes', countdown.minutes],
    ['Seconds', countdown.seconds],
  ] as const;

  return (
    <div
      role="timer"
      aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, and ${countdown.seconds} seconds until New Year's Eve 2026`}
      className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 sm:gap-5"
    >
      {units.map(([label, value]) => (
        <div key={label} className="text-center">
          <div className="font-display text-2xl font-black tabular-nums text-white sm:text-3xl">
            {String(value).padStart(2, '0')}
          </div>
          <div className="mt-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white/60 sm:text-xs">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const coverImage = `${import.meta.env.BASE_URL}images/home%20page/cover.jpg`;
  const nyeVideo = `${import.meta.env.BASE_URL}images/home%20page/nye30th.mov`;
  const songTitle = 'Funkafobia';
  const audioTrack = `${import.meta.env.BASE_URL}audio/SLO%20Album/02%20Funkafobia.m4a`;

  return (
    <div className="flex flex-col bg-black text-white">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center overflow-hidden bg-black disco-ball-bg pt-5 lg:pt-6 pb-5 lg:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6 border border-white/20">
                <Star className="text-white" size={16} fill="currentColor" />
                <span className="font-sans text-[10px] text-white tracking-widest uppercase font-bold">EST. 1997 • Eugene, OR</span>
              </div>

              <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white mb-4 leading-none font-black tracking-tighter">
                SATIN LOVE <br />
                <span className="text-neutral-400">ORCHESTRA</span>
              </h1>

              <p className="font-sans text-lg md:text-xl text-white/70 mb-8 max-w-xl font-medium leading-relaxed">
                A specialty ’70s-era disco-funk show band. Celebrating 30 years in 2027!
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking/" className="px-8 py-4 bg-white text-black font-bold text-sm rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2">
                  BOOK THE BAND
                  <ArrowRight size={18} />
                </Link>
                <Link to="/gallery/" className="px-8 py-4 border border-white/30 text-white font-bold text-sm rounded-full hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                  VIEW GALLERY
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-white/5 rounded-[3rem] blur-2xl -z-10" />
              <img
                src={coverImage}
                alt="Satin Love Orchestra posing beside a vintage car"
                className="rounded-[2.5rem] shadow-2xl border border-white/10 w-full aspect-square object-cover object-left"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Show Section */}
      <section id="catch-the-love-live" className="py-20 sm:py-32 bg-neutral-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-10 text-center">
            <h2 className="font-display text-4xl sm:text-6xl text-white mb-4 font-black tracking-tighter">CATCH THE LOVE LIVE</h2>
            <p className="font-sans text-white/60 max-w-md mx-auto">Counting down to 30 years of SLO.</p>
            <EventCountdown />
          </div>

          <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
            <ShowCard
              date="Dec 31"
              city="Graduate by Hilton · Eugene, OR"
              venue="NEW YEAR'S EVE 2026"
              subtitle="A SEA OF COLOR"
              time="8 PM – 12:30 AM"
              details="Celebrate 30 years of Satin Love Orchestra with two live sets, two New Year's countdowns, and an all-new SLO afterparty. Tickets are $89 per person; ages 21+."
              attire="Wear your favorite color!"
              flyerVideo={nyeVideo}
              flyerAlt="Satin Love Orchestra's 30th Fantastic Voyage New Year's Eve 2026 event video"
              ticketUrl="https://satinlove2026.eventbrite.com/"
              ticketLabel="Get Tickets"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4 font-black tracking-tighter">
            HEAR SATIN LOVE ORCHESTRA
          </h2>
          <p className="font-sans text-white/50 text-lg mb-8 sm:mb-10 max-w-2xl mx-auto">
            Experience the sound of Satin Love through one of our original songs.
          </p>
          <div className="bg-white/5 border border-white/10 rounded-[2rem] px-6 pt-4 pb-6 sm:px-8 sm:pt-5 sm:pb-8 shadow-2xl">
            <p className="mb-4 flex items-center justify-center gap-3 font-sans text-lg font-bold text-white">
              <VinylRecord />
              {songTitle}
            </p>
            <audio controls className="w-full" preload="none" onPlay={() => posthog.capture('song_played', { song_title: songTitle })}>
              <source src={audioTrack} type="audio/mp4" />
              Your browser does not support the audio element.
            </audio>
          </div>
          <p className="mt-5 text-white/70">Want to hear the rest?</p>
          <Link
            to="/album/"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Listen to the Full Album
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <Newsletter />
    </div>
  );
}
