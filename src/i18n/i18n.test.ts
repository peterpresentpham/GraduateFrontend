import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import en from './en.json';
import vi from './vi.json';

const withoutPlural = (key: string) => key.replace(/_(one|other)$/, '');
const keysOf = (language: object) => new Set(Object.keys(language).map(withoutPlural));

it('has the same texts in both languages', () => {
  expect(keysOf(en)).toEqual(keysOf(vi));
});

it('has every text the code asks for', () => {
  const root = join(import.meta.dirname, '..');
  const code = readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.includes('.test.'))
    .map((file) => readFileSync(join(root, file), 'utf8'))
    .join('\n');
  const used = [...code.matchAll(/\bt\(\s*'(\w+)'/g), ...code.matchAll(/text: '(\w+)'/g)];
  expect(used.length).toBeGreaterThan(100);
  const known = keysOf(vi);
  expect(used.map((match) => match[1]!).filter((key) => !known.has(key))).toEqual([]);
});
