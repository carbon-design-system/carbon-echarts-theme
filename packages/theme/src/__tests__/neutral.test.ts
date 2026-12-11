import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const SRC = join(__dirname, '..')

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : sourceFiles(path)
    return path.endsWith('.ts') ? [path] : []
  })
}

describe('engine-neutral theme package boundary', () => {
  it('semiotic subpath imports neither `semiotic` nor `echarts`', () => {
    const semioticFiles = sourceFiles(join(SRC, 'semiotic'))
    const offenders = semioticFiles.filter((file) =>
      /(?:from\s+|import\s*\(\s*|require\s*\(\s*)['"](?:semiotic|echarts)(?:\/[^'"]*)?['"]/.test(
        readFileSync(file, 'utf8'),
      ),
    )
    expect(offenders.map((f) => relative(SRC, f))).toEqual([])
  })

  it('shared core files (tokens, palettes, skeleton, font, transform) import neither `echarts` nor `semiotic`', () => {
    const sharedFiles = [
      join(SRC, 'tokens.ts'),
      join(SRC, 'palettes.ts'),
      join(SRC, 'skeleton.ts'),
      join(SRC, 'font.ts'),
      join(SRC, 'transform.ts'),
    ]
    const offenders = sharedFiles.filter((file) =>
      /(?:from\s+|import\s*\(\s*|require\s*\(\s*)['"](?:semiotic|echarts)(?:\/[^'"]*)?['"]/.test(
        readFileSync(file, 'utf8'),
      ),
    )
    expect(offenders.map((f) => relative(SRC, f))).toEqual([])
  })
})
