import { describe, it, expect, beforeEach } from 'vitest';
import { setLangCache } from '../lib/i18n.js';
import { learnPrompt, hintPrompt, reviewPrompt, redTeamPrompt, recallPrompt } from './aiPrompts.js';

const stage = { id: 'systems', title: 'Databases & Distributed Systems' };
const v2Day = {
  day: 1200,
  id: 'sys.ddia.tx',
  title: 'DDIA 8 (1/2): Distributed Transactions & Isolation',
  lesson: { learn: 'Weak Isolation Levels, lost updates, write skew, 2PC.', apply: 'Reproduce write skew and diagram 2PC failure.' },
  extra: 'Reproduce write skew and diagram 2PC failure.',
  recall: ['Why participants block when the 2PC coordinator crashes?'],
};
const v1Day = {
  day: 9,
  title: 'References, Overloading & Recursion',
  read: [{ start: 'ch 5 p. 190', stop: 'p. 204' }],
  focus: ['Pass by reference vs value', 'Function overloading rules'],
  extra: 'Write swap(int& a, int& b) without pointers.',
  recall: ['When should a parameter be const T&?'],
};
const prob = { src: 'lc', id: 'lru-cache', name: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/' };

describe('aiPrompts', () => {
  beforeEach(() => setLangCache('en'));

  it('builds anti-summary learn prompts for both v2 and v1 days', () => {
    const p2 = learnPrompt(v2Day, stage);
    expect(p2).toContain(v2Day.title);
    expect(p2).toContain('Do NOT summarize');
    const p1 = learnPrompt(v1Day, { title: 'C++' });
    expect(p1).toContain(v1Day.title);
    expect(p1).toContain('Pass by reference vs value');
  });

  it('embeds saved Code Studio solution or clear placeholder in hint and review prompts', () => {
    const hEmpty = hintPrompt(v2Day, prob, '');
    expect(hEmpty).toContain('LRU Cache');
    expect(hEmpty).toContain('Do NOT write the solution code');
    expect(hEmpty).toContain('[PASTE');

    const rWithCode = reviewPrompt(v2Day, prob, 'class LRUCache {};');
    expect(rWithCode).toContain('class LRUCache {};');
    expect(rWithCode).toContain('edge cases');
  });

  it('builds red-team apply and closed-book recall prompts in both EN and AR', () => {
    const rt = redTeamPrompt(v2Day, stage);
    expect(rt).toContain('Red-Teamer');
    expect(rt).toContain('Reproduce write skew');

    setLangCache('ar');
    const rcAr = recallPrompt(v2Day, stage);
    expect(rcAr).toContain(v2Day.title);
    expect(rcAr).toContain('سؤال واحد');
    expect(rcAr).toContain('Mistake Log');
  });
});
