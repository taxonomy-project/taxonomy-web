export type PlaceholderTone = 'yellow' | 'green' | 'cream' | 'neutral';

export interface PlaceholderImageOptions {
  label: string;
  subtitle?: string;
  width?: number;
  height?: number;
  tone?: PlaceholderTone;
}

const TONE_PALETTE: Record<
  PlaceholderTone,
  { bg: string; accent: string; fg: string; badge: string }
> = {
  yellow: {
    bg: '#FFF8DB',
    accent: '#F9CC26',
    fg: '#552C2D',
    badge: '#4E7A33',
  },
  green: {
    bg: '#F5FAF0',
    accent: '#A9CB87',
    fg: '#1F2E1A',
    badge: '#4E7A33',
  },
  cream: {
    bg: '#FDFEFD',
    accent: '#FFF8DB',
    fg: '#552C2D',
    badge: '#F9CC26',
  },
  neutral: {
    bg: '#F5F5F5',
    accent: '#D6E0D1',
    fg: '#552C2D',
    badge: '#4E7A33',
  },
};

function escapeXml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/**
 * Generates a clean inline SVG data URI matching FUWA3E brand tokens.
 * Keeps Phase 1 UI independent of Google Drive assets; swap to `/images/...`
 * inside `src/data/*.ts` once real assets are synced.
 */
export function createPlaceholderImage({
  label,
  subtitle = 'FUWA3E • Eco-Enzyme',
  width = 800,
  height = 600,
  tone = 'yellow',
}: PlaceholderImageOptions): string {
  const palette = TONE_PALETTE[tone];
  const safeLabel = escapeXml(label.slice(0, 64));
  const safeSub = escapeXml(subtitle.slice(0, 48));
  const titleSize = Math.max(20, Math.round(Math.min(width, height) * 0.055));
  const subSize = Math.max(13, Math.round(titleSize * 0.52));

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${safeLabel}">`,
    `<rect width="100%" height="100%" fill="${palette.bg}"/>`,
    `<circle cx="${Math.round(width * 0.85)}" cy="${Math.round(height * 0.18)}" r="${Math.round(Math.min(width, height) * 0.22)}" fill="${palette.accent}" opacity="0.35"/>`,
    `<circle cx="${Math.round(width * 0.14)}" cy="${Math.round(height * 0.84)}" r="${Math.round(Math.min(width, height) * 0.18)}" fill="${palette.badge}" opacity="0.16"/>`,
    `<text x="50%" y="47%" dominant-baseline="middle" text-anchor="middle" font-family="Montserrat, system-ui, sans-serif" font-weight="700" font-size="${titleSize}" fill="${palette.fg}">${safeLabel}</text>`,
    `<text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" font-family="Montserrat, system-ui, sans-serif" font-weight="600" font-size="${subSize}" fill="${palette.badge}">${safeSub}</text>`,
    `</svg>`,
  ].join('');

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
