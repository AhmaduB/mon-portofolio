import { useReveal } from '../hooks/useReveal';
export default function Section({ id, badge, title, subtitle, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="px-5 py-20 sm:py-28">
      <div ref={ref} className="reveal mx-auto max-w-6xl">
        <header className="flex flex-col items-center text-center">
          <span className="rounded-full border border-electric/40 bg-electric/10 px-4 py-1 text-sm font-medium text-electric">
            {badge}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 max-w-xl text-mist">{subtitle}</p>}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
