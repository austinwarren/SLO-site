import { useState } from 'react';
import { Calendar, Clock, ExternalLink, MapPin, X } from 'lucide-react';
import posthog from 'posthog-js';

interface ShowCardProps {
  date: string;
  city: string;
  venue: string;
  subtitle?: string;
  time: string;
  details?: string;
  attire?: string;
  flyerImage?: string;
  flyerVideo?: string;
  flyerAlt?: string;
  badgeLabel?: string;
  ticketUrl?: string;
  ticketLabel?: string;
}

export default function ShowCard({
  date,
  city,
  venue,
  subtitle,
  time,
  details,
  attire,
  flyerImage,
  flyerVideo,
  flyerAlt,
  badgeLabel,
  ticketUrl,
  ticketLabel,
}: ShowCardProps) {
  const [month, day] = date.split(' ');
  const [isFlyerOpen, setIsFlyerOpen] = useState(false);
  const isFeatured = Boolean(flyerImage || flyerVideo);
  const openFlyer = () => {
    setIsFlyerOpen(true);
    posthog.capture('show_flyer_opened', {
      venue,
      city,
      show_date: date,
      media_type: flyerVideo ? 'video' : 'image',
    });
  };

  return (
    <>
      <div
        className={`rounded-3xl border transition-all duration-500 group ${
          isFeatured
            ? 'border-white/10 bg-[#18171b] p-5 sm:p-6'
            : 'border-white/10 bg-white/5 p-6 sm:p-8 hover:border-white/30'
        }`}
      >
        <div
          className={`gap-6 ${
            isFeatured ? 'grid items-center lg:grid-cols-[minmax(0,1fr)_176px]' : 'flex flex-col sm:flex-row'
          }`}
        >
          <div className={`flex flex-col sm:flex-row gap-8 ${isFeatured ? 'text-left' : 'text-center sm:text-left'}`}>
            <div className="h-fit self-center bg-white text-black rounded-2xl p-4 min-w-[100px] flex flex-col items-center justify-center shadow-2xl">
              <Calendar className="mb-1" size={20} />
              <span className="font-sans font-black text-[10px] uppercase tracking-widest leading-none mb-1">{month}</span>
              <span className="font-sans font-black text-2xl leading-none">{day.replace(',', '')}</span>
            </div>

            <div className="flex-1">
              <div className="flex flex-col gap-3">
                  {badgeLabel ? (
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-sans text-[10px] font-black uppercase tracking-[0.25em] text-emerald-300">
                      {badgeLabel}
                    </span>
                  ) : null}
                <div className="space-y-1">
                  <h3 className="font-display text-2xl text-white font-black tracking-tighter uppercase">{venue}</h3>
                  {subtitle ? (
                    <p className="w-fit bg-gradient-to-r from-[#f9a8d4] to-[#ffa16b] bg-clip-text font-display text-lg font-black uppercase leading-tight tracking-wide text-transparent">{subtitle}</p>
                  ) : null}
                </div>
                <div className={`flex flex-wrap items-center ${isFeatured ? 'justify-start' : 'justify-center sm:justify-start'} gap-x-5 gap-y-2 text-white/60`}>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span className="font-sans font-bold text-xs uppercase tracking-widest">{time}</span>
                  </div>
                </div>
              </div>

              <div className={`mt-4 flex items-center ${isFeatured ? 'justify-start' : 'justify-center sm:justify-start'} gap-2 text-white/60`}>
                <MapPin size={16} />
                <span className="font-sans font-bold text-xs uppercase tracking-widest">{city}</span>
              </div>

              {details ? (
                <p className="mt-4 font-sans text-sm leading-relaxed text-white/65">{details}</p>
              ) : null}

              {attire ? (
                <p className="mt-2 font-sans text-sm font-bold text-white/90">{attire}</p>
              ) : null}

              <div className={`mt-4 flex flex-wrap items-center gap-3 ${isFeatured ? 'justify-start' : 'justify-center sm:justify-start'}`}>
              {ticketUrl ? (
                <a
                  href={ticketUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => posthog.capture('ticket_link_clicked', { venue, city, show_date: date, source: 'event_card' })}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-sans text-[11px] font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black sm:justify-start"
                >
                  {ticketLabel ?? 'Event Tickets'} <ExternalLink size={14} />
                </a>
              ) : null}
              {isFeatured ? (
                <button
                  type="button"
                  onClick={openFlyer}
                  className="font-sans text-xs text-white/75 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  View event timeline
                </button>
              ) : null}
              </div>
            </div>
          </div>

          {isFeatured ? (
            <button
              type="button"
              onClick={openFlyer}
              aria-label={`${flyerVideo ? 'Play' : 'Enlarge'} ${flyerAlt ?? `${venue} flyer`}`}
              className="relative mx-auto w-full max-w-[176px] overflow-hidden rounded-[1.5rem] border border-white/15 bg-black/30 text-left transition-transform duration-300 hover:scale-[1.01] hover:border-white/30"
            >
              {flyerVideo ? (
                <video
                  src={flyerVideo}
                  aria-label={flyerAlt ?? `${venue} event video`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              ) : (
                <img
                  src={flyerImage}
                  alt={flyerAlt ?? `${venue} flyer`}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4">
                <p className="mt-2 whitespace-nowrap font-display text-sm font-black uppercase tracking-tight text-white">
                  {flyerVideo ? 'Tap To Play' : 'Tap To Enlarge'}
                </p>
              </div>
            </button>
          ) : null}
        </div>
      </div>

      {isFeatured && isFlyerOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsFlyerOpen(false)}
        >
          <button
            type="button"
            aria-label="Close flyer"
            onClick={() => setIsFlyerOpen(false)}
            className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
          >
            <X size={20} />
          </button>
          {flyerVideo ? (
            <video
              src={flyerVideo}
              aria-label={flyerAlt ?? `${venue} event video`}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="max-h-[92vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            />
          ) : (
            <img
            src={flyerImage}
            alt={flyerAlt ?? `${venue} flyer`}
            className="max-h-[92vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
          )}
        </div>
      ) : null}
    </>
  );
}
