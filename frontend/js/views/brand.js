// Centralized branding: change the name, tagline or mark here and every screen follows.
export const BRAND = { name: 'Bariwala', tagline: 'Property management' };

export const logoMark = (size = 32) =>
  `<span class="logo" style="--s:${size}px" aria-hidden="true"><svg width="${Math.round(size * .6)}" height="${Math.round(size * .6)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/></svg></span>`;

export const brand = (size = 32) => `<span class="brand">${logoMark(size)}<span class="bname">${BRAND.name}</span></span>`;
