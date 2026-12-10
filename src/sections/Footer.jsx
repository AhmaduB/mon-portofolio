import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';
export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display font-bold">{profile.shortName}</p>
          <p className="mt-1 text-sm text-mist">
            Étudiant en Génie logiciel, prêt à apprendre et à contribuer.
          </p>
        </div>
        <SocialLinks />
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl justify-between text-sm text-mist">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#accueil" className="hover:text-electric">
          Revenir en haut
        </a>
      </div>
    </footer>
  );
}
