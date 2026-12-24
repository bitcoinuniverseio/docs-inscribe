#!/usr/bin/env node
// Phone pictures of the live app, one form and one cost picture per workflow.
// Read only: nothing but GET requests leaves the browser and no wallet is
// connected. Run it after a release so the guides show what people see:
//   npm run capture:screens            (all)
//   npm run capture:screens vw-src20-mint
// CHROME_PATH picks an installed browser instead of Playwright's own.
import { mkdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { loadManifest } from '@universe/inscribe-learning'

const APP = 'https://inscribe.bitcoinuniverse.io'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'screens')
const listFile = join(root, 'src', 'data', 'live-screens.json')
const only = process.argv.slice(2)

const ORDINALS = {
  'ordinals-transfer': '/send',
  'ordinals-collection': '/inscribe?sub=parent',
  'ordinals-inscribe-file': '/inscribe?sub=file',
  'ordinals-inscribe-batch': '/inscribe?sub=text',
  'ordinals-inscribe': '/inscribe?sub=text',
  'ordinals-inscribe-text': '/inscribe?sub=text',
}
function address(id) {
  const name = id.slice(3)
  if (ORDINALS[name]) return ORDINALS[name]
  if (name.startsWith('stamps')) return '/stamps'
  const plain = name.replace(/-file$/, '')
  const cut = plain.lastIndexOf('-')
  return `/${plain.slice(0, cut)}?action=${plain.slice(cut + 1)}`
}

mkdirSync(out, { recursive: true })
const list = existsSync(listFile) ? JSON.parse(readFileSync(listFile, 'utf8')) : { screens: {} }
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--disable-dev-shm-usage'] })
const failed = []
for (const { id } of loadManifest().walkthroughs) {
  if (/recovery|lifecycle/.test(id) || (only.length && !only.includes(id))) continue
  const url = address(id)
  const context = await browser.newContext({
    viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, hasTouch: true,
    colorScheme: 'light', reducedMotion: 'reduce', serviceWorkers: 'block',
  })
  await context.route('**/*', (route) => (route.request().method() === 'GET' ? route.continue() : route.abort()))
  const page = await context.newPage()
  try {
    await page.goto(APP + url, { waitUntil: 'domcontentloaded', timeout: 60_000 })
    await page.waitForTimeout(6000)
    const cookies = page.getByRole('button', { name: 'Essential only' })
    if (await cookies.isVisible().catch(() => false)) await cookies.click()
    if (id === 'vw-ordinals-inscribe-batch') await page.getByText('Bulk', { exact: true }).first().click({ timeout: 4000 }).catch(() => {})
    await page.waitForTimeout(600)
    const text = await page.locator('main').first().innerText()
    if (/page not found|did not load|temporarily unavailable/i.test(text)) throw new Error('the page shows an error')
    const save = async (step) =>
      sharp(await page.screenshot()).webp({ quality: 82 }).toFile(join(out, `${id}-${step}.webp`))
    await save(1)
    let steps = 1
    const fee = page.getByText('Network fee', { exact: true }).filter({ visible: true }).first()
    if (await fee.count()) {
      await fee.evaluate((node) => node.scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(500)
      await save(2)
      steps = 2
    }
    list.screens[id] = { url, steps, takenOn: new Date().toISOString().slice(0, 10) }
    console.log(id, steps)
  } catch (error) {
    failed.push(`${id}: ${error.message.split('\n')[0]}`)
  }
  await context.close()
}
await browser.close()
list.source = APP
list.screens = Object.fromEntries(Object.entries(list.screens).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(listFile, `${JSON.stringify(list, null, 2)}\n`)
if (failed.length) {
  console.error(failed.join('\n'))
  process.exit(1)
}
