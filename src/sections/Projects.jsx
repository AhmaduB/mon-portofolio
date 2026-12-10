import { ExternalLink, Github } from 'lucide-react';
import Section from '../components/Section';
import SmartImage from '../components/SmartImage';
import { projects } from '../data/projects';
function Actions({ p }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <ExternalLink size={16} />
          Voir le projet
        </a>
      )}
      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
        <Github size={16} />
        Code source
      </a>
    </div>
  );
}
const Tech = ({ tech }) => (
  <ul className="mt-4 flex flex-wrap gap-2">
    {tech.map((t) => (
      <li key={t} className="badge">
        {t}
      </li>
    ))}
  </ul>
);
export default function Projects() {
  const [main, ...others] = projects;
  return (
    <Section
      id="projets"
      badge="Projets"
      title="Mes réalisations"
      subtitle="Une sélection de projets réalisés pendant ma formation et sur mon temps personnel."
    >
      {/* Projet principal : Lam AI */}
      <article className="card grid overflow-hidden border-electric/40 md:grid-cols-2">
        <SmartImage
          src={main.image}
          alt={`Capture d’écran de ${main.name}`}
          className="aspect-video h-full w-full"
        />
        <div className="p-7 sm:p-9">
          <span className="text-sm font-medium text-violet">Projet principal</span>
          <h3 className="mt-2 font-display text-2xl font-bold">{main.name}</h3>
          <p className="mt-3 leading-relaxed text-mist">{main.description}</p>
          <Tech tech={main.tech} />
          <Actions p={main} />
        </div>
      </article>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((p) => (
          <article key={p.name} className="card overflow-hidden">
            <SmartImage src={p.image} alt={`Capture d’écran de ${p.name}`} className="aspect-video w-full" />
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-mist">{p.description}</p>
              <Tech tech={p.tech} />
              <Actions p={p} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
