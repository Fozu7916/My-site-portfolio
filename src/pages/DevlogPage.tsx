import { devlogEntries } from '../shared/data/devlog';
import { PageIntro } from '../shared/ui/PageIntro';
import { Reveal } from '../shared/ui/Reveal';

export function DevlogPage() {
  return (
    <div className="page-shell devlog-page">
      <PageIntro
        title="Devlog"
        description="Notes on projects, stack changes, and what I’ve been building."
      />
      <section className="timeline">
        {devlogEntries.map((entry, index) => (
          <Reveal className="timeline__entry" key={`${entry.date}-${entry.title}`} delay={index * 0.04}>
            <time>{entry.date}</time>
            <div><h2>{entry.title}</h2><p>{entry.text}</p></div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}