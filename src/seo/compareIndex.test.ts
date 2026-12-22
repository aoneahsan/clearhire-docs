/**
 * THE COMPARE INDEX DATES EACH GUIDE AS THE GUIDE DOES (2026-12-22). Every "Checked" cell on `/compare/` is the day
 * its guide was last read, written in the index's own language, and every guide has exactly one row. The refresh of
 * 20 December re-dated 36 guides and left all 39 rows at 1 December in five languages: nothing read the two files
 * together. Reads the sources, so it runs without a build (`yarn seo:contract`).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();

/** The folder holding one language's guides; English is the source tree. */
function folderOf(locale: string): string {
  return locale === 'en'
    ? join(ROOT, 'docs', 'compare')
    : join(ROOT, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current', 'compare');
}

/** `last_update.date` from a guide's front matter. */
function updatedOn(file: string): string {
  const found = /^last_update:\r?\n\s+date:\s*(\d{4}-\d{2}-\d{2})\s*$/m.exec(readFileSync(file, 'utf8'))?.[1];
  if (found === undefined) throw new Error(`${file} has no last_update.date`);
  return found;
}

/** A front-matter date as the index prints it: "1 December 2026", "1er décembre 2026", "2026 年 12 月 1 日". */
function asWritten(iso: string, locale: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (locale === 'zh-Hans') return `${String(year)} 年 ${String(month)} 月 ${String(day)} 日`;
  const text = new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
  return locale === 'fr' && day === 1 ? text.replace(/^1 /, '1er ') : text;
}

/** The guide a reader in this language opens: its own page, or the English one Docusaurus falls back to. */
function guideFile(locale: string, slug: string): string {
  const own = join(folderOf(locale), `${slug}.md`);
  return existsSync(own) ? own : join(folderOf('en'), `${slug}.md`);
}

const GUIDES = readdirSync(folderOf('en'))
  .filter((name) => name.endsWith('.md') && name !== 'index.md')
  .map((name) => name.slice(0, -'.md'.length))
  .sort();
/** English first, then each translation (`i18n/en` holds only labels, so it is not a second English). */
const LOCALES = ['en', ...readdirSync(join(ROOT, 'i18n')).filter((locale) => locale !== 'en')].filter((locale) =>
  existsSync(join(folderOf(locale), 'index.md')),
);

describe('the compare index', () => {
  it('exists in English and in each language that translates it', () => {
    expect(LOCALES[0]).toBe('en');
    expect(LOCALES.length).toBeGreaterThan(1);
  });

  it.each(LOCALES)('lists every guide once and dates it as the guide does (%s)', (locale) => {
    const indexFile = join(folderOf(locale), 'index.md');
    const rows = [...readFileSync(indexFile, 'utf8').matchAll(/^\| \[[^\]]+\]\(\/compare\/([a-z0-9-]+)\) \|[^|\n]*\| ([^|\n]+?) \|$/gm)].map(
      (match) => ({ slug: match[1] ?? '', cell: match[2] ?? '' }),
    );
    expect(rows.map((row) => row.slug).sort()).toEqual(GUIDES);

    const wrong = rows.flatMap(({ slug, cell }) => {
      const want = asWritten(updatedOn(guideFile(locale, slug)), locale);
      return cell === want ? [] : [`${slug}: "${cell}" where the guide says "${want}"`];
    });
    expect(wrong).toEqual([]);

    const newest = rows.map(({ slug }) => updatedOn(guideFile(locale, slug))).sort().at(-1) ?? '';
    expect(updatedOn(indexFile) >= newest, `the index's own last_update is older than ${newest}`).toBe(true);
  });
});
