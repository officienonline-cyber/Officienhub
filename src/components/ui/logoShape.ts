/**
 * The OfficienHub mark, redrawn from the supplied logo.png so it stays sharp at
 * any size. Coordinates are the pixels of that file, moved to start near 0,0.
 */
export const LOGO_VIEWBOX = { width: 676, height: 467 } as const;

export const LOGO_PATHS = {
  o: 'M401 122A221 221 0 1 0 321 439V329A130 130 0 1 1 323 167Z',
  door: 'M332 175L411 128V466L332 425Z',
  h: 'M411 128L481 175V228H596V54L675 1V466H596V306H481V466H411Z',
} as const;
