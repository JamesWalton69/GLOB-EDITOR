export const UI_STYLES = [
  { id: 'paper', name: 'Paper', swatch: '#f4f1e9', chrome: '#fbfaf6' },
  { id: 'brutalist', name: 'Brutalist', swatch: '#0b0b0b', chrome: '#0d0d0d' },
  { id: 'ocean', name: 'Ocean', swatch: '#0a1426', chrome: '#0c182c' },
  { id: 'rose', name: 'Rose', swatch: '#f8eee9', chrome: '#fff8f6' },
  { id: 'swiss', name: 'Swiss', swatch: '#ffffff', chrome: '#ffffff' },
];

const valid = new Set(UI_STYLES.map(style => style.id));
const requested = new URLSearchParams(window.location.search).get('ui');
const saved = localStorage.getItem('globeditor.ui');
const initial = valid.has(requested) ? requested : valid.has(saved) ? saved : 'paper';
document.documentElement.dataset.ui = initial;

function syncThemeColor() {
  const style = UI_STYLES.find(item => item.id === document.documentElement.dataset.ui) || UI_STYLES[0];
  document.querySelectorAll('meta[name="theme-color"]').forEach(meta => meta.setAttribute('content', style.chrome));
}
syncThemeColor();

export const getUI = () => document.documentElement.dataset.ui;

export const isDarkStyle = (id = getUI()) => ['brutalist', 'ocean'].includes(id);

// Monaco cannot be themed from CSS, so derive its fallback from the active style.
export const getMonacoTheme = () => isDarkStyle() ? 'vs-dark' : 'vs';

export function setUI(id) {
  if (!valid.has(id)) return;
  document.documentElement.dataset.ui = id;
  localStorage.setItem('globeditor.ui', id);
  syncThemeColor();
  window.dispatchEvent(new CustomEvent('globeditor:ui-change'));
}
