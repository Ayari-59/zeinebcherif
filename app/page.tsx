import Image from "next/image";
import AlbumTeaser from "@/components/AlbumTeaser";
import MusicPlayer from "@/components/MusicPlayer";
import VideoCard from "@/components/VideoCard";
import { albumAnnouncement } from "@/data/site";
import { getConfig, listEvents } from "@/lib/db";
import type { EventItem } from "@/lib/types";

// Le contenu vient de la base (modifiable via /darmiled) : rendu à la demande.
export const dynamic = "force-dynamic";

// Séparateur ornemental : filet rosé avec rosace quadrilobée au centre
function Ornament() {
  return (
    <svg
      viewBox="0 0 320 24"
      className="mx-auto mt-4 h-6 w-64 text-rose"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <line x1="8" y1="12" x2="128" y2="12" strokeOpacity="0.5" />
      <line x1="192" y1="12" x2="312" y2="12" strokeOpacity="0.5" />
      <circle cx="138" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="182" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="160" cy="7" r="5" strokeOpacity="0.9" />
      <circle cx="160" cy="17" r="5" strokeOpacity="0.9" />
      <circle cx="155" cy="12" r="5" strokeOpacity="0.9" />
      <circle cx="165" cy="12" r="5" strokeOpacity="0.9" />
    </svg>
  );
}

// Titre de section bilingue français / arabe
function SectionTitle({ fr, frRose, ar }: { fr: string; frRose: string; ar: string }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold sm:text-4xl">
        <span className="text-rose">{frRose}</span> {fr}
      </h2>
      <p dir="rtl" className="font-ar mt-1 text-xl text-rose-light/80">{ar}</p>
      <Ornament />
    </div>
  );
}

// Date d'événement affichée telle que saisie (heure « murale », fuseau neutre)
function formatEventDate(date: string): string {
  const d = new Date(`${date.slice(0, 16)}:00Z`);
  const label = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(d);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export default async function Home() {
  const config = await getConfig();
  const { artist, assets, socials, platforms, videos, releases, music, announcement } = config;
  const featuredVideo = videos[0];

  const now = new Date();
  now.setHours(now.getHours() - 24);
  const cutoff = now.toISOString().slice(0, 16);
  const upcomingEvents: EventItem[] = config.showEvents
    ? (await listEvents({ publishedOnly: true })).filter((e) => e.date >= cutoff)
    : [];
  const showAgenda = upcomingEvents.length > 0;

  const navLinks = [
    { href: "#artiste", label: "L'artiste" },
    { href: "#videos", label: "Vidéos" },
    { href: "#musique", label: "Musique" },
    ...(showAgenda ? [{ href: "#agenda", label: "Agenda" }] : []),
    { href: "#ecouter", label: "Écouter" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <main>
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rose/20 bg-night/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="flex items-baseline gap-3">
            {assets.logo && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={assets.logo} alt={`Logo ${artist.name}`} className="h-10 w-auto self-center" />
            )}
            <span className="text-lg font-bold tracking-[0.2em] uppercase">
              <span className="text-rose">{artist.name.split(" ")[0]}</span>{" "}
              {artist.name.split(" ").slice(1).join(" ")}
            </span>
            <span dir="rtl" className="font-ar hidden text-lg text-rose-light/80 sm:inline">
              {artist.nameAr}
            </span>
          </a>
          <div className="hidden gap-6 text-sm sm:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-white/70 transition hover:text-rose">
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-svh items-center justify-center overflow-hidden">
        <Image
          src={assets.artistPhoto}
          alt={artist.name}
          fill
          priority
          className="object-cover object-top opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/60 to-night" />
        <div className="pattern-oriental absolute inset-0 opacity-40" />
        <div className="relative z-10 px-4 text-center">
          {assets.logo && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={assets.logo}
              alt=""
              aria-hidden="true"
              className="glow-ar mx-auto mb-6 h-28 w-auto sm:h-36"
            />
          )}
          <p dir="rtl" className="glow-ar font-ar mb-2 text-4xl text-rose-light sm:text-6xl">
            {artist.nameAr}
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            {artist.name}
          </h1>
          <p className="mt-4 text-lg text-white/70">{artist.tagline}</p>
          {/* Encadré « قريبا » : la vidéo d'annonce de l'album s'ouvre au clic */}
          <AlbumTeaser {...albumAnnouncement} />
          <Ornament />
          {announcement.enabled && announcement.title && (
            <a
              href={announcement.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="group mx-auto mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-rose/60 bg-rose/10 px-5 py-2.5 backdrop-blur transition hover:bg-rose/20"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose" />
              </span>
              <span className="font-semibold text-rose-light">{announcement.title}</span>
              {announcement.titleAr && (
                <span dir="rtl" className="font-ar text-rose-light/90">
                  {announcement.titleAr}
                </span>
              )}
              <span className="text-sm text-white/70 transition group-hover:text-rose">
                Voir l&apos;annonce →
              </span>
            </a>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#musique"
              className="rounded-full bg-rose px-6 py-3 font-semibold text-night transition hover:bg-rose-light"
            >
              Écouter sa musique
            </a>
            {featuredVideo && (
              <a
                href={`https://www.youtube.com/watch?v=${featuredVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-rose/40 px-6 py-3 font-semibold text-white transition hover:border-rose hover:text-rose"
              >
                Dernier clip : {featuredVideo.title}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* L'artiste — présentation bilingue */}
      <section id="artiste" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-16">
        <SectionTitle frRose="L'artiste" fr="" ar="نبذة عن الفنانة" />
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12">
          {/* Interligne du FR calé sur celui de l'AR (text-xl/2xl × 1.625) pour que
              les deux colonnes aient exactement la même hauteur rendue. */}
          <p className="text-lg leading-[32.5px] text-white/80 md:border-r md:border-rose/20 md:pr-12 md:leading-[39px]">
            {artist.bio}
          </p>
          <p dir="rtl" lang="ar" className="font-ar text-xl leading-relaxed text-white/85 md:text-2xl">
            {artist.bioAr}
          </p>
        </div>
      </section>

      {/* Vidéos */}
      <section id="videos" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <SectionTitle frRose="Clips" fr="vidéo" ar="الكليبات" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <VideoCard key={`${v.id}-${i}`} {...v} />
          ))}
        </div>
        <p className="mt-8 text-center">
          <a
            href={socials.find((s) => s.label === "YouTube")?.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose underline-offset-4 hover:underline"
          >
            Voir toutes les vidéos sur YouTube →
          </a>
        </p>
      </section>

      {/* Discographie */}
      <section id="musique" className="pattern-oriental scroll-mt-20 bg-night-soft py-16">
        <div className="mx-auto max-w-4xl px-4">
          <SectionTitle frRose="Discographie" fr="" ar="الأغاني" />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8">
            {releases.map((r) => (
              <div key={r.title} className="group text-center">
                <div className="arch glow-arch overflow-hidden border border-rose/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.cover}
                    alt={`${r.title} — pochette`}
                    className="aspect-[4/5] w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3">
                  <p className="font-semibold">{r.title}</p>
                  <p dir="rtl" className="font-ar text-lg leading-tight text-rose-light/80">{r.titleAr}</p>
                  <p className="mt-1 text-sm text-rose">
                    {r.type} · {r.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda */}
      {showAgenda && (
        <section id="agenda" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
          <SectionTitle frRose="Agenda" fr="" ar="المواعيد" />
          <ul className="space-y-4">
            {upcomingEvents.map((e) => (
              <li
                key={e.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-rose/20 bg-night-soft px-5 py-4"
              >
                <div>
                  <p className="text-sm text-rose">{formatEventDate(e.date)}</p>
                  <p className="text-lg font-semibold">{e.title}</p>
                  {(e.venue || e.city) && (
                    <p className="text-white/60">
                      {[e.venue, e.city].filter(Boolean).join(" — ")}
                    </p>
                  )}
                </div>
                {e.link && (
                  <a
                    href={e.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-rose px-5 py-2 font-semibold text-night transition hover:bg-rose-light"
                  >
                    Billets
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Plateformes */}
      <section id="ecouter" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16 text-center">
        <SectionTitle frRose="Écouter" fr="partout" ar="استمعوا" />
        <p className="mb-8 text-white/70">
          Retrouvez {artist.name} sur votre plateforme préférée.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {platforms.map((p) => (
            <a
              key={p.label}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-rose/30 px-6 py-3 font-semibold transition hover:border-rose hover:text-rose"
            >
              {p.label}
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pattern-oriental scroll-mt-20 bg-night-soft py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <SectionTitle frRose="Contact" fr="& booking" ar="للتواصل والحجز" />
          <p className="mb-8 text-white/70">
            Pour une demande de concert, d&apos;événement privé ou de collaboration,
            contactez {artist.name.split(" ")[0]} via ses réseaux :
          </p>
          {artist.whatsapp && (
            <div className="mb-6 flex justify-center">
              <a
                href={`https://wa.me/${artist.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(artist.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-lg font-semibold text-night shadow-[0_0_30px_rgba(37,211,102,0.25)] transition hover:bg-[#4ce082]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
                </svg>
                WhatsApp
              </a>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {artist.bookingEmail && (
              <a
                href={`mailto:${artist.bookingEmail}`}
                className="rounded-full bg-rose px-6 py-3 font-semibold text-night transition hover:bg-rose-light"
              >
                {artist.bookingEmail}
              </a>
            )}
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-rose/30 px-6 py-3 font-semibold transition hover:border-rose hover:text-rose"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-rose/20 py-10 text-center text-sm text-white/50">
        {assets.logo && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={assets.logo} alt="" aria-hidden="true" className="mx-auto mb-3 h-12 w-auto opacity-80" />
        )}
        <p dir="rtl" className="font-ar mb-1 text-base">{artist.taglineAr}</p>
        <p>
          © {new Date().getFullYear()} {artist.name} — Tous droits réservés
        </p>
      </footer>

      {music.enabled && music.url && <MusicPlayer url={music.url} />}
    </main>
  );
}
