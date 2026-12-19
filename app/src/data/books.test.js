// Resolver invariants: every pdf resource in the plan resolves to a real, in-range page span.
import { describe, it, expect } from 'vitest';
import { loadAudit, loadBookPages, resourcesOf } from './content-audit-lib.js';
import { resolveLocalResource, LOCAL_BOOKS } from './books.js';

const { plan } = loadAudit();
const pages = loadBookPages();
const all = [...plan.days, ...plan.careerDays, ...plan.optionalDays];

const pdfFor = (bookId, title) =>
  resolveLocalResource({ bookId, title, url: '' });

describe('books resolver', () => {
  it('no pdf resource in the plan resolves to a null/empty range', () => {
    const bad = [];
    for (const d of all) for (const r of resourcesOf(d)) {
      const m = resolveLocalResource(r);
      if (m?.mode === 'pdf' && !m.ranges?.length) bad.push(`${d.id}: ${r.title}`);
    }
    expect(bad).toEqual([]);
  });

  it('every range is inside the book page count', () => {
    const bad = [];
    for (const d of all) for (const r of resourcesOf(d)) {
      const m = resolveLocalResource(r);
      if (m?.mode !== 'pdf') continue;
      const n = pages[m.bookId]?.pages;
      for (const [a, b] of m.ranges) if (!(a >= 1 && b >= a && b <= n)) bad.push(`${d.id}: ${r.title} ${a}-${b}/${n}`);
    }
    expect(bad).toEqual([]);
  });

  it('LOCAL_BOOKS page counts match the fixture', () => {
    for (const [id, b] of Object.entries(LOCAL_BOOKS)) expect(b.pages, id).toBe(pages[id].pages);
  });

  const cases = [
    ['ds-weiss', 'Weiss chapter 3.5', 110],
    ['ds-weiss', 'Weiss chapter 3.6', 122],
    ['ds-weiss', 'Weiss chapter 4.3.1–4.3.4', 153],
    ['ds-weiss', 'Weiss chapter 4.4', 163],
    ['ds-weiss', 'Weiss chapter 5.5–5.8', 227],
    ['ds-weiss', 'Weiss chapter 7.4', 315],
    ['ds-weiss', 'Weiss chapter 8.4–8.6', 376],
    ['ds-weiss', 'Weiss chapter 8.5', 379],
    ['cph', 'CPH chapter 3', 35],
    ['cph', 'CPH chapter 6.1–6.3', 67],
    ['cph', 'CPH chapter 7.5', 84],
    ['cph', 'CPH chapter 13.3', 139],
    ['clean-code', 'Clean Code 9 Unit Tests', 152],
    ['hfdp', 'Head First Chapter 6', 229],
    ['alex-xu', 'Alex Xu, System Design Interview chapter 9', 132],
    ['ddia', 'DDIA 2e chapter 6: Replication (single-leader, lag)', 167],
    ['ddia', 'DDIA 2e chapter 8: Transactions', 235],
  ];
  it.each(cases)('%s "%s" starts at page %i', (bookId, title, start) => {
    expect(pdfFor(bookId, title).ranges[0][0]).toBe(start);
  });

  it('section ends stop before the next section', () => {
    expect(pdfFor('cph', 'CPH chapter 6.1–6.3').ranges).toEqual([[67, 71]]);
    expect(pdfFor('ds-weiss', 'Weiss chapter 7.7.6').ranges).toEqual([[340, 341]]);
    expect(pdfFor('ds-weiss', 'Weiss chapter 4.1–4.2 & 4.6').ranges).toEqual([[140, 150], [185, 186]]);
  });

  it('OSTEP resolves to the whole chapter PDF', () => {
    const m = resolveLocalResource({ title: 'OSTEP chapters 28–29', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' });
    expect(m.ranges).toEqual([[1, 22]]);
    expect(m.ostepChapters.map(c => c.ranges[0][1])).toEqual([22, 16]);
  });

  it('DDIA (1st-edition PDF) maps 2e chapter numbers to 1e pages', () => {
    expect(pdfFor('ddia', 'DDIA 2e chapter 11: Batch Processing').ranges).toEqual([[399, 446]]);
    expect(pdfFor('ddia', 'DDIA 2e (optional)').ranges.length).toBeGreaterThan(0);
  });
});
