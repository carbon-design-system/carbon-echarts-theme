/**
 * Structural subset of Semiotic's `SemioticTheme`. Declared locally so this
 * package does not depend on `semiotic`. Assignable to `SemioticTheme`.
 */
export interface CarbonSemioticTheme {
  mode: 'light' | 'dark'
  colors: {
    primary: string
    secondary: string
    categorical: string[]
    sequential: string
    background: string
    surface: string
    text: string
    textSecondary: string
    grid: string
    border: string
    cellBorder: string
    focus: string
    annotation: string
    success: string
    danger: string
    warning: string
    error: string
    info: string
  }
  typography: {
    fontFamily: string
    titleSize: number
    labelSize: number
    tickSize: number
    titleFontWeight: number
    titleFontSize: number
    titleFontFamily: string
    legendSize: number
    legendFontFamily: string
    tickFontFamily: string
  }
  tooltip: {
    chrome: 'default'
    background: string
    text: string
    fontSize: string
    shadow: string
  }
}
