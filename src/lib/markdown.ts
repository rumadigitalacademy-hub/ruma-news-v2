import { Marked } from 'marked';

// Safe Markdown -> HTML for articles written in the admin dashboard.
// Raw HTML typed inside an article is shown as plain text (never run),
// and only http(s), mailto, relative and # links/images are allowed.
const esc = (s: unknown): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const safeUrl = (u: unknown): string | null => {
  const url = String(u ?? '').trim();
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url) ? url : null;
};

const md = new Marked({ gfm: true, breaks: false });

md.use({
  renderer: {
    // Works with both the older (text) and newer (token object) marked styles.
    html(this: any, a: any) {
      return esc(typeof a === 'object' && a !== null ? a.text ?? a.raw : a);
    },
    link(this: any, a: any, b?: any, c?: any) {
      let href: unknown, title: unknown, text: string;
      if (a && typeof a === 'object') {
        href = a.href; title = a.title; text = this.parser.parseInline(a.tokens);
      } else {
        href = a; title = b; text = c ?? '';
      }
      const safe = safeUrl(href);
      if (!safe) return text;
      const external = /^https?:\/\//i.test(safe);
      return (
        `<a href="${esc(safe)}"` +
        (title ? ` title="${esc(title)}"` : '') +
        (external ? ' target="_blank" rel="noopener noreferrer nofollow"' : '') +
        `>${text}</a>`
      );
    },
    image(this: any, a: any, b?: any, c?: any) {
      let href: unknown, title: unknown, text: unknown;
      if (a && typeof a === 'object') {
        href = a.href; title = a.title; text = a.text;
      } else {
        href = a; title = b; text = c;
      }
      const safe = safeUrl(href);
      if (!safe) return '';
      return `<img src="${esc(safe)}" alt="${esc(text)}"${title ? ` title="${esc(title)}"` : ''} loading="lazy" decoding="async">`;
    },
  },
});

export function renderMarkdown(source: string): string {
  return md.parse(source ?? '', { async: false }) as string;
}
