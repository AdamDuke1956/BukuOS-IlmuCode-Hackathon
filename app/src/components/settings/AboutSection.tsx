import { Button } from '@astryxdesign/core/Button';
import { Github } from 'lucide-react';
import type { CopyBundle } from '../../i18n/dictionary';

const REPO_URL = 'https://github.com/AdamDuke1956/IlmuCode-Hackathon';

interface AboutSectionProps {
  copy: CopyBundle;
}

export function AboutSection({ copy }: AboutSectionProps) {
  const { privacy, about } = copy.settings;

  return (
    <>
      <section className="buku-ledger-card p-4" aria-labelledby="settings-privacy">
        <h3 id="settings-privacy" className="buku-heading text-lg">{privacy.title}</h3>
        <p className="mt-2 text-sm leading-relaxed">{privacy.body}</p>
      </section>

      <section className="buku-ledger-card p-4" aria-labelledby="settings-about">
        <h3 id="settings-about" className="buku-heading text-lg">{about.title}</h3>
        <p className="mt-2 font-bold">{about.name}</p>
        <p className="buku-note mt-1">{about.purpose}</p>
        <Button href={REPO_URL} target="_blank" rel="noreferrer" variant="ghost"
          className="mt-3"
          icon={<Github size={18} aria-hidden="true" />} label={about.repo} />
      </section>
    </>
  );
}
