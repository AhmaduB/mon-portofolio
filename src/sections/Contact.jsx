import { useEffect, useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import Section from '../components/Section';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';

// Mettez votre identifiant Formspree dans un fichier .env : VITE_FORMSPREE_ID=xxxxxxx
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;
const field =
  'w-full rounded-lg border border-line bg-night px-4 py-3 text-fg placeholder:text-mist/60 focus:border-electric';

const messages = {
  sent: { text: 'Message envoyé. Merci, je vous réponds rapidement.', color: 'text-emerald-700 dark:text-emerald-400' },
  mailto: { text: 'Votre messagerie s’est ouverte avec le message prêt à envoyer.', color: 'text-emerald-700 dark:text-emerald-400' },
  error: { text: `L’envoi a échoué. Réessayez ou écrivez directement à ${profile.email}.`, color: 'text-red-600 dark:text-red-400' },
};

export default function Contact() {
  const [status, setStatus] = useState('idle');

  // Le message de confirmation disparaît tout seul après 5 secondes
  useEffect(() => {
    if (!messages[status]) return;
    const timer = setTimeout(() => setStatus('idle'), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORMSPREE_ID) {
      // Sans service connecté : ouvre la messagerie du visiteur, puis vide le formulaire
      const body = `${data.get('message')}\n\n${data.get('name')} – ${data.get('email')}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`;
      form.reset();
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error();
      form.reset(); // vide les champs après l’envoi
      setStatus('sent');
    } catch {
      setStatus('error'); 
    }
  }

  return (
    <Section
      id="contact"
      badge="Contact"
      title="Travaillons ensemble"
      subtitle="Une offre de stage, une question sur un projet ? Écrivez-moi, je réponds rapidement."
    >
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-5">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 break-all hover:text-electric">
            <Mail className="shrink-0 text-electric" size={20} />
            {profile.email}
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="text-electric" size={20} />
            {profile.location}
          </p>
          <div className="pt-3">
            <p className="mb-3 text-sm text-mist">Retrouvez-moi sur GitHub et LinkedIn</p>
            <SocialLinks size={22} />
          </div>
        </div>
        <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm text-mist">Nom</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm text-mist">Adresse e-mail</span>
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm text-mist">Sujet</span>
            <input name="subject" required className={field} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm text-mist">Message</span>
            <textarea name="message" rows={5} required className={field} />
          </label>
          <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
            <Send size={16} />
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer'}
          </button>
          <p role="status" className="min-h-5 text-sm">
            {messages[status] && <span className={messages[status].color}>{messages[status].text}</span>}
          </p>
        </form>
      </div>
    </Section>
  );
}
