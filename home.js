import { verses } from './verses.js?v=phone-1';
import { phoneLines,fitVerse } from './mobile-verses.js';
const phone = matchMedia('(max-width:700px) and (orientation:portrait)');
const heading = document.querySelector('#passage');
const toggle = document.querySelector('#toggle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let playing = !reduced.matches;
let timer;
const verseTiming = .8;
function render(animate) {
  const [language, text, citation] = verses[index];
  heading.style.removeProperty('font-size');
  heading.lang = language;
  heading.classList.remove('enter');
  // Keep Japanese and Chinese words together while allowing the browser to wrap at word boundaries.
  const useWordJoiners = /^(ja|zh)(-|$)/.test(language) && typeof Intl.Segmenter === 'function';
  const wrappedText = useWordJoiners
    ? Array.from(new Intl.Segmenter(language, {granularity: 'word'}).segment(text))
        .map((part, i, parts) => {
          if (!part.isWordLike) return part.segment;
          const boundary = parts[i - 1]?.isWordLike ? '\u200B' : '';
          return boundary + Array.from(part.segment).join('\u2060');
        }).join('')
    : text;
  heading.textContent = wrappedText;
  // Measure the browser's own line breaks, including East Asian text.
  const node = heading.firstChild;
  const range = document.createRange();
  const lines = (phone.matches && phoneLines(language,text)) || (text.includes('\n') ? text.split('\n') : []);
  if (!lines.length) {
    let lastTop, offset = 0;
    const segments = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(language).segment(wrappedText), part => part.segment)
      : Array.from(wrappedText);
    for (const char of segments) {
      range.setStart(node, offset);
      offset += char.length;
      if (/^[\u2060\u200B]+$/.test(char)) continue;
      range.setEnd(node, offset);
      const top = range.getBoundingClientRect().top;
      if (lastTop === undefined || Math.abs(top - lastTop) > 3) {
        lines.push('');
        lastTop = top;
      }
      lines[lines.length - 1] += char;
    }
  }
  heading.replaceChildren(...[...lines, citation].map((line, i) => {
    const span = document.createElement('span');
    span.className = 'line';
    span.textContent = line.replace(/[\u2060\u200B]/g, '').trim();
    span.style.setProperty('--offset', i % 2 ? '8%' : '-8%');
    const progress = i / lines.length;
    span.style.setProperty('--duration', Math.round((1800 + 1500 * progress) * verseTiming) + 'ms');
    span.style.setProperty('--delay', i * 140 * verseTiming + 'ms');
    return span;
  }));
  if (phone.matches) fitVerse(heading);
  if (animate && !reduced.matches) heading.classList.add('enter');
}
function schedule() {
  clearTimeout(timer);
  toggle.textContent = playing ? '일시정지' : '재생';
  if (playing && !document.hidden && !heading.closest('[hidden]')) timer = setTimeout(() => {
    index = (index + 1) % verses.length;
    render(true);
    schedule();
  }, 12500 * verseTiming);
}
toggle.hidden = false;
toggle.onclick = () => { playing = !playing; schedule(); };
document.addEventListener('visibilitychange', schedule);
window.addEventListener('panelchange', schedule);
reduced.addEventListener('change', () => { playing = !reduced.matches; schedule(); });
let width, height;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width > 0 && (width !== entry.contentRect.width || (phone.matches && height !== entry.contentRect.height))) {
    height = entry.contentRect.height;
    width = entry.contentRect.width;
    render(width > 0 && index === 0);
  }
}).observe(heading.parentElement);
render(true);
schedule();
