#!/usr/bin/env node
// Repo guard: PII field names, banned vocabulary, network calls, UTC date slicing.
// Usage: node scripts/check-guards.mjs   (exit 1 + list on violation, exit 0 otherwise)
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.html'])
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git'])
// Tests may legitimately assert rejected keys, so rules 1-2 skip them.
const TEST_RE = /\.test\.[cm]?[jt]sx?$/

const RULES = [
  {
    name: 'pii-field',
    re: /\b(?:phoneNumber|phone|address|bankName|accountNumber|ewallet|notes)\b\s*\??:/gi,
    skipTests: true,
  },
  {
    name: 'banned-vocab',
    re: /\b(?:revenue|income|sales|jualan\s+bersih)\b/gi,
    skipTests: true,
    lineSkip: (line) => /\bnot (revenue|profit)\b|\bbukan\b[^']*\bjualan\s+bersih\b/i.test(line),
  },
  {
    name: 'network',
    re: /fetch\(|XMLHttpRequest|navigator\.sendBeacon|axios|WebSocket\(/g,
    skipTests: false,
  },
  {
    name: 'utc-date',
    re: /toISOString\(\)\.slice\(\s*0\s*,\s*10\s*\)/g,
    skipTests: false,
  },
]

const rel = (file) => path.relative(ROOT, file).split(path.sep).join('/')

function walk(dir, out = []) {
  let entries
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out)
    } else if (entry.isFile() && EXTS.has(path.extname(entry.name).toLowerCase())) {
      out.push(full)
    }
  }
  return out
}

function scan(file, rules) {
  const hits = []
  let text
  try {
    text = readFileSync(file, 'utf8')
  } catch {
    return hits
  }
  const name = rel(file)
  const isTest = TEST_RE.test(name)
  text.split(/\r?\n/).forEach((line, i) => {
    for (const rule of rules) {
      if (rule.skipTests && isTest) continue
      if (rule.lineSkip?.(line)) continue
      for (const m of line.matchAll(rule.re)) {
        hits.push(`${name}:${i + 1}: ${rule.name}: ${m[0]}`)
      }
    }
  })
  return hits
}

const violations = []

const src = path.join(ROOT, 'src')
if (statSync(src, { throwIfNoEntry: false })?.isDirectory()) {
  for (const file of walk(src)) violations.push(...scan(file, RULES))
}

// AGENTS.md lives in docs/ since the app/docs split; support flat layout too.
const agentsCandidates = [
  path.join(ROOT, '..', 'docs', 'AGENTS.md'),
  path.join(ROOT, 'docs', 'AGENTS.md'),
  path.join(ROOT, 'AGENTS.md'),
]
for (const agents of agentsCandidates) {
  if (statSync(agents, { throwIfNoEntry: false })?.isFile()) {
    violations.push(...scan(agents, RULES.slice(0, 2)))
    break
  }
}

if (violations.length === 0) {
  console.log('guards ok')
  process.exit(0)
}

violations.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
for (const v of violations) console.log(v)
process.exit(1)
