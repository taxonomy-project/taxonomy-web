import { describe, expect, it } from 'vitest';
import { createPlaceholderImage } from './placeholder-image';

describe('createPlaceholderImage', () => {
  it('returns an inline SVG data URI with XML-escaped label', () => {
    const uri = createPlaceholderImage({
      label: 'Nước rửa chén & Eco <3>',
      tone: 'green',
      width: 640,
      height: 480,
    });
    expect(uri.startsWith('data:image/svg+xml;charset=UTF-8,')).toBe(true);
    const decoded = decodeURIComponent(uri);
    expect(decoded).toContain('Nước rửa chén &amp; Eco &lt;3&gt;');
    expect(decoded).toContain('width="640"');
    expect(decoded).toContain('height="480"');
  });
});
