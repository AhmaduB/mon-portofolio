import Section from '../components/Section';
import { skills } from '../data/skills';
export default function Skills() {
  return (
    <Section
      id="skills"
      badge="Compétences"
      title="Mes outils de travail"
      subtitle="Les langages et outils que j’utilise dans mes projets personnels et académiques."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map(({ title, icon: Icon, items }) => (
          <article key={title} className="card p-6">
            <h3 className="flex items-center gap-3 font-display font-semibold">
              <Icon className="text-electric" size={20} />
              {title}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {items.map((i) => (
                <li key={i} className="badge text-sm text-fg">
                  {i}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
