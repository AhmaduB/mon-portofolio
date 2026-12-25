import { useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';
export default function Hero() {
  const [photoError, setPhotoError] = useState(false);
  return (
    <section id="accueil" className="relative overflow-hidden px-5 pb-20 pt-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-electric/10 blur-[120px] dark:bg-electric/20"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.4fr_1fr]">
        <div className="reveal is-visible">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            Disponible pour un stage
          </span>
          <p className="mt-8 text-mist">Bonjour, je suis</p>
          <h1 className="mt-2 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-lg font-medium text-electric">{profile.title}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-mist">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projets" className="btn-primary">
              Découvrir mes projets
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} />
              Me contacter
            </a>
            {/* <a href={profile.cv} download className="btn-ghost">
              <Download size={16} />
              Télécharger mon CV
            </a> */}
          </div>
        </div>
        <div className="mx-auto w-60 sm:w-72">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_0_0_6px_rgba(47,123,255,.12),0_30px_60px_-20px_rgba(124,108,242,.45)]">
            {photoError ? (
              <div className="grid h-full place-items-center font-display text-6xl font-bold text-electric">
                AB
              </div>
            ) : (
              <img
                src={profile.photo}
                alt={`Portrait de ${profile.name}`}
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
