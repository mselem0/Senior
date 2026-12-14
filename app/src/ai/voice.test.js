import { describe, expect, it } from 'vitest';
import { cleanForSpeech, formatDuration, pickVoice } from './voice.js';

describe('cleanForSpeech', () => {
  it('strips markdown formatting and summarizes code blocks (Arabic and English)', () => {
    const rawAr = '## شرح سريع\nاستخدم `cout` كده:\n```cpp\ncout << "hi";\n```\n> مهم **جداً**';
    expect(cleanForSpeech(rawAr)).toBe('شرح سريع استخدم cout كده: الكود مكتوب قدامك في الشات. مهم جداً');
    const rawEn = '## Quick note\nUse `cout` like this:\n```cpp\ncout << "hi";\n```\n> Very **important**';
    expect(cleanForSpeech(rawEn)).toBe('Quick note Use cout like this: The code is shown in the chat. Very important');
  });
});

describe('formatDuration', () => {
  it('formats milliseconds as m:ss', () => {
    expect(formatDuration(0)).toBe('0:00');
    expect(formatDuration(9500)).toBe('0:09');
    expect(formatDuration(65000)).toBe('1:05');
  });
});

describe('pickVoice', () => {
  it('prefers Egyptian or Saudi Arabic voice for Arabic text', () => {
    const voices = [
      { lang: 'en-US', name: 'Samantha' },
      { lang: 'ar-SA', name: 'Maged' },
      { lang: 'ar-EG', name: 'Salma' },
    ];
    expect(pickVoice(voices, 'أهلاً يا بشمهندس')?.name).toBe('Salma');
  });

  it('picks English voice for English-only text', () => {
    const voices = [
      { lang: 'ar-EG', name: 'Salma' },
      { lang: 'en-US', name: 'Samantha' },
    ];
    expect(pickVoice(voices, 'Pointers and arrays')?.name).toBe('Samantha');
  });
});
