import { readFile } from 'node:fs/promises';

const files = {
  hero: await readFile(new URL('../src/components/Hero.module.scss', import.meta.url), 'utf8'),
  sections: await readFile(new URL('../src/styles/sections.module.scss', import.meta.url), 'utf8'),
  map: await readFile(new URL('../src/components/MapBlock.module.scss', import.meta.url), 'utf8'),
};

const checks = [
  {
    name: 'hero price card keeps amount and currency together',
    pass: /\.cardOne[\s\S]*?strong[\s\S]*?white-space:\s*nowrap/.test(files.hero),
  },
  {
    name: 'services heading is protected from desktop wrapping',
    pass: /@media\s*\(min-width:\s*1180px\)[\s\S]*?\.headRow[\s\S]*?h2[\s\S]*?white-space:\s*nowrap/.test(files.sections),
  },
  {
    name: 'dark seasonal heading avoids mid-word desktop breaks',
    pass:
      /\.darkInner[\s\S]*?h2[\s\S]*?overflow-wrap:\s*normal/.test(files.sections) &&
      /@media\s*\(min-width:\s*861px\)[\s\S]*?\.darkInner[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1\.18fr\)/.test(files.sections),
  },
  {
    name: 'contacts panel is full bleed on mobile',
    pass: /@media\s*\(max-width:\s*560px\)[\s\S]*?\.mapBlock\s*{(?:(?!}).)*width:\s*100%/s.test(files.map),
  },
  {
    name: 'quick lead mobile shimmer layer is disabled',
    pass: /@media\s*\(max-width:\s*620px\)[\s\S]*?\.quickLeadBoard::after[\s\S]*?display:\s*none/.test(files.sections),
  },
];

const failures = checks.filter((check) => !check.pass);

console.log(
  checks
    .map((check) => `${check.pass ? 'PASS' : 'FAIL'} ${check.name}`)
    .join('\n'),
);

if (failures.length > 0) {
  throw new Error(`${failures.length} layout check(s) failed`);
}
