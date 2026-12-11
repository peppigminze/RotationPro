// Gemeinsame peppigminze-Leiste (js/pm-kit.js, als klassisches Script vor der App geladen):
// Rück-Link zum Hub, Ton und Anleitung – im selben Look wie alle Spiele und Apps auf peppigminze.com.
// Eigene Zeile über der Kopfzeile; Farben kommen aus den CSS-Variablen (Tag- und Nacht-Theme).
import { state, persist } from './store.js';
import { getLang } from '../i18n.js';

const INFO = {
  de: {
    title: 'So funktioniert RotationPro',
    intro: 'Plane Aufstellungen, verstehe Rotationen und trainiere deine Position – auch offline.',
    sections: [
      {
        h: 'Bereiche',
        keys: [
          ['Feld', 'Spieler per Tippen oder Ziehen auf die Positionen 1–6 setzen, rotieren, Phasen mit Laufwegen ansehen'],
          ['Lernen', 'Lektionen zu Grundlagen, Systemen und Rollen – mit Animation'],
          ['Quiz', 'Fragen zu Rotation, Überlappung und Libero-Wechsel'],
          ['Match', 'Schnelle Reaktions-Modi mit Timer, Streak und Highscores'],
          ['Mehr', 'Kader, Systeme, Statistik, Taktiktafel und Einstellungen'],
        ],
      },
      {
        h: 'Tipps',
        list: [
          'Oben rechts wählst du deine Rolle – Quiz und Lektionen richten sich danach.',
          'Sprache und Tag-/Nacht-Darstellung wechselst du mit den Knöpfen in der Kopfzeile.',
          'Alles wird lokal im Browser gespeichert und lässt sich in den Einstellungen sichern.',
        ],
      },
    ],
  },
  en: {
    label: 'Guide',
    title: 'How RotationPro works',
    intro: 'Plan lineups, understand rotations and train your position – offline too.',
    sections: [
      {
        h: 'Sections',
        keys: [
          ['Court', 'Tap or drag players onto positions 1–6, rotate, view phases with running paths'],
          ['Learn', 'Lessons on basics, systems and roles – animated'],
          ['Quiz', 'Questions on rotation, overlap and libero swaps'],
          ['Match', 'Fast reaction modes with timer, streak and high scores'],
          ['More', 'Squad, systems, stats, tactics board and settings'],
        ],
      },
      {
        h: 'Tips',
        list: [
          'Pick your role at the top right – quizzes and lessons follow it.',
          'Switch language and day/night mode with the buttons in the header.',
          'Everything is stored locally in your browser and can be backed up in the settings.',
        ],
      },
    ],
  },
};

let kit = null;

export function mountBar(container) {
  if (typeof window === 'undefined' || !window.PMKit || !container) return null;
  const lang = getLang();
  kit = window.PMKit.mount({
    id: 'rotationpro',
    name: 'RotationPro',
    lang,
    container,
    plain: true,
    theme: {
      bg: 'var(--bg)',
      surface: 'var(--surface)',
      text: 'var(--text)',
      muted: 'var(--muted)',
      accent: 'var(--accent)',
      onAccent: 'var(--accent-ink)',
      line: 'var(--line)',
      lineStrong: 'var(--accent)',
      font: 'var(--font)',
      head: 'var(--font-d)',
      radius: 12,
    },
    mode: 'home', // App ohne laufende Runde: Link immer sichtbar, gespeichert wird laufend
    sound: {
      get: () => !!state.settings.sound,
      set: (on) => {
        state.settings.sound = !!on;
        persist('settings');
      },
    },
    info: INFO[lang] || INFO.de,
  });
  return kit;
}

// Nach einem Sprachwechsel aufrufen
export function syncBarLang() {
  if (!kit) return;
  const lang = getLang();
  kit.setLang(lang);
  kit.setInfo(INFO[lang] || INFO.de);
}
