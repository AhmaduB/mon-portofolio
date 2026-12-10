import { CalendarCheck, GraduationCap, MapPin } from 'lucide-react';
import Section from '../components/Section';
import { profile } from '../data/profile';
export default function About() {
  const facts = [
    { icon: GraduationCap, label: 'Formation', value: profile.education },
    { icon: MapPin, label: 'Localisation', value: profile.location },
    { icon: CalendarCheck, label: 'Disponibilité', value: profile.availability },
  ];
  return (
    <Section id="about" badge="À propos" title="Qui suis-je ?">
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
        <div className="max-w-prose space-y-5 leading-relaxed text-mist">
          {profile.about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <dl className="space-y-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4 border-l-2 border-violet pl-4">
              <Icon className="mt-0.5 text-violet" size={20} />
              <div>
                <dt className="text-sm text-mist">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
