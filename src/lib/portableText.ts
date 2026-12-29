type PortableTextSpan = {
  _type?: string;
  text?: string;
  marks?: string[];
};

type PortableTextMarkDef = {
  _key: string;
  _type: string;
  href?: string;
};

type PortableTextBlock = {
  _type?: string;
  style?: string;
  listItem?: 'bullet' | 'number';
  children?: PortableTextSpan[];
  markDefs?: PortableTextMarkDef[];
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderSpans(
  children: PortableTextSpan[] = [],
  markDefs: PortableTextMarkDef[] = []
): string {
  return children
    .map((span) => {
      if (span._type && span._type !== 'span') return '';
      let html = escapeHtml(span.text || '');
      const marks = span.marks || [];
      for (const mark of marks) {
        if (mark === 'strong') {
          html = `<strong>${html}</strong>`;
        } else if (mark === 'em') {
          html = `<em>${html}</em>`;
        } else if (mark === 'code') {
          html = `<code>${html}</code>`;
        } else {
          const def = markDefs.find((d) => d._key === mark);
          if (def && def._type === 'link' && def.href) {
            const href = escapeHtml(def.href);
            html = `<a href="${href}" class="text-[#0B6FA4] underline hover:text-[#082442]">${html}</a>`;
          }
        }
      }
      return html;
    })
    .join('');
}

/**
 * Renders Sanity Portable Text blocks (or a plain string fallback) into semantic HTML
 * supporting H1, H2, H3, H4, P, UL, OL, bold, italic, and links.
 */
export function renderPortableText(value: unknown): string {
  if (!value) return '';

  // Backward-compatibility: if existing Sanity document still stores plain string
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return '';
    return trimmed
      .split(/\n\s*\n/)
      .map((para) => `<p>${escapeHtml(para.trim()).replace(/\n/g, '<br />')}</p>`)
      .join('');
  }

  if (!Array.isArray(value)) return '';

  const blocks = value as PortableTextBlock[];
  const out: string[] = [];
  let openList: 'ul' | 'ol' | null = null;

  const closeList = () => {
    if (openList) {
      out.push(`</${openList}>`);
      openList = null;
    }
  };

  for (const block of blocks) {
    if (!block || block._type !== 'block') continue;
    const inner = renderSpans(block.children, block.markDefs);

    if (block.listItem) {
      const tag = block.listItem === 'number' ? 'ol' : 'ul';
      if (openList && openList !== tag) {
        closeList();
      }
      if (!openList) {
        openList = tag;
        out.push(`<${tag}>`);
      }
      out.push(`<li>${inner}</li>`);
      continue;
    }

    closeList();

    const style = block.style || 'normal';
    if (style === 'h1') {
      out.push(`<h1>${inner}</h1>`);
    } else if (style === 'h2') {
      out.push(`<h2>${inner}</h2>`);
    } else if (style === 'h3') {
      out.push(`<h3>${inner}</h3>`);
    } else if (style === 'h4') {
      out.push(`<h4>${inner}</h4>`);
    } else if (style === 'blockquote') {
      out.push(`<blockquote>${inner}</blockquote>`);
    } else {
      out.push(`<p>${inner}</p>`);
    }
  }

  closeList();
  return out.join('');
}
