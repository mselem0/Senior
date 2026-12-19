import { describe, it, expect } from 'vitest';
import { bidiSegments, isPureLatin } from './bidi.js';

const ltr = s => bidiSegments(s).filter(x => x.ltr).map(x => x.text);
describe('bidiSegments', () => {
  it('detects pure Latin technical titles cleanly', () => {
    expect(isPureLatin('First C++ Program: cout, cin & Variables')).toBe(true);
    expect(isPureLatin('DDIA 2e · Ch 3: Storage')).toBe(true);
    expect(isPureLatin('أول برنامج C++: cout و cin')).toBe(false);
    expect(isPureLatin('مرحبا بالعالم')).toBe(false);
  });
  it('keeps the colon outside the Latin run', () => {
    expect(ltr('C++: تثبيت اللغة والأدوات')).toEqual(['C++']);
    expect(bidiSegments('C++: تثبيت')[1].text).toBe(': تثبيت');
  });
  it('isolates consecutive Latin tokens split by a colon separately', () => {
    expect(ltr('أول برنامج C++: cout و cin')).toEqual(['C++', 'cout', 'cin']);
  });
  it('keeps :: and spaces inside one run', () => {
    expect(ltr('استخدم std::vector<int> هنا')).toEqual(['std::vector<int>']);
    expect(ltr('Tell me about yourself')).toEqual(['Tell me about yourself']);
  });
  it('keeps a trailing period outside the run', () => {
    expect(ltr('ده مش رصيد Google.')).toEqual(['Google']);
    expect(bidiSegments('رصيد Google.').at(-1)).toEqual({ text: '.', ltr: false });
  });
  it('leaves Arabic and digits-only text alone', () => {
    expect(ltr('مرحبا بالعالم')).toEqual([]);
    expect(bidiSegments('').length).toBe(0);
  });
});
