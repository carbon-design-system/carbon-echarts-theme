/**
 * IBM Plex Sans font stack — identical to Carbon Charts' $font-family token
 * resolved from @carbon/type font-family('sans').
 * Load the font via @ibm/plex or a CDN <link> in your app shell; this package
 * does not bundle the font files.
 */
export const IBM_PLEX_FONT_FAMILY = '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif' as const

/**
 * IBM Plex Sans Condensed — matches Carbon Charts' $font-family-condensed token.
 * Used for axis tick labels when horizontal space is constrained.
 */
export const IBM_PLEX_FONT_FAMILY_CONDENSED =
  '"IBM Plex Sans Condensed", "Helvetica Neue", Arial, sans-serif' as const
