import { Calendar, Clock, MapPin, ExternalLink, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { EventDetail } from "@/types/invitation";
import { invitationData } from "@/data/invitation";

interface EventCardProps {
  detail: EventDetail;
  delay?: number;
}

function EventCard({ detail, delay = 0 }: EventCardProps) {
  const [year, month, day] = detail.date.split("-").map(Number);
  const displayDate = new Date(year, month - 1, day).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Reveal delay={delay} direction="up">
      <article className="rounded-3xl bg-white p-7 sm:p-9 flex flex-col gap-6 border border-[#a8cde8]/70 shadow-[0_15px_40px_rgba(164,198,226,0.3)] transition-all hover:shadow-[0_20px_50px_rgba(164,198,226,0.45)]">
        <div className="flex flex-col gap-2">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#3884b8] font-bold">
            {detail.name}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0f2d48]">
            {detail.venue}
          </h3>
          <div className="h-0.5 w-14 bg-sky-200 rounded-full my-1" />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden />
            <div>
              <p className="font-sans text-sm font-medium text-[#0f2d48] capitalize">
                {displayDate}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden />
            <p className="font-sans text-sm text-[#0f2d48]">
              {detail.time}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden />
            <div className="flex flex-col gap-0.5">
              <p className="font-sans text-sm font-medium text-[#0f2d48]">
                {detail.venue}
              </p>
              <p className="font-sans text-xs text-[#1d4e77]">
                {detail.address}, {detail.city}
              </p>
            </div>
          </div>
        </div>

        <a
          href={detail.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-[#0284c7] px-6 py-3.5 text-xs font-semibold text-white shadow-md hover:from-sky-600 hover:to-[#0369a1] transition-all focus-visible:outline-none w-fit"
          aria-label={`Ver ${detail.mapsLabel} en Google Maps`}
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          <span>Ver en Google Maps</span>
          <ExternalLink className="h-3 w-3 opacity-75" aria-hidden />
        </a>
      </article>
    </Reveal>
  );
}

export function EventDetailsSection() {
  const { event } = invitationData;

  return (
    <section
      id="event"
      className="relative py-24 section-padding overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #d2e7f8 0%, #c4def4 50%, #b6d5f0 100%)",
      }}
      aria-label="Detalles de los eventos de XV años"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        <Reveal direction="up">
          <div className="mb-14 flex flex-col items-center gap-3 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#335672] font-semibold">
              Dónde y Cuándo
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0f2d48] sm:text-4xl">
              Ubicación y Celebración
            </h2>
            <div className="gold-divider w-24" aria-hidden />
            <p className="font-sans text-sm text-[#1d4e77] max-w-md text-balance">
              Acompáñame a dar gracias a Dios en la ceremonia y posteriormente a celebrar en una recepción inolvidable.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <EventCard detail={event.misa || event.akad!} delay={0.1} />
          <EventCard detail={event.recepcion || event.reception!} delay={0.25} />
        </div>
      </div>
    </section>
  );
}
