'use client';

import { useState } from 'react';
import InvitePanel from './InvitePanel';
import GiftsPanel from './GiftsPanel';

type Tab = 'invite' | 'gifts';

export default function Invitation() {
  const [tab, setTab] = useState<Tab>('invite');

  function show(next: Tab) {
    setTab(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="shell">
      <div className="hero" role="img" aria-label="Ilustração delicada de animais do fundo do mar" />
      <nav className="nav" aria-label="Páginas do convite">
        <button type="button" className={tab === 'invite' ? 'active' : ''} aria-pressed={tab === 'invite'} onClick={() => show('invite')}>💌 Convite</button>
        <button type="button" className={tab === 'gifts' ? 'active' : ''} aria-pressed={tab === 'gifts'} onClick={() => show('gifts')}>🎁 Presentes</button>
      </nav>
      {tab === 'invite' ? <InvitePanel /> : <GiftsPanel onBack={() => show('invite')} />}
      <div className="footer">Com amor, esperamos você para comemorar! 🐠🫧</div>
    </main>
  );
}
