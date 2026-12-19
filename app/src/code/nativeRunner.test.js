import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCodeCapabilities, needsStdin, resetCapabilitiesCache } from './nativeRunner.js';

describe('nativeRunner helpers', () => {
  afterEach(() => {
    resetCapabilitiesCache();
    vi.restoreAllMocks();
  });

  it('detects C++ stdin calls while ignoring comments', () => {
    expect(needsStdin('cpp', 'int main() { float rad; cin >> rad; }')).toBe(true);
    expect(needsStdin('cpp', 'std::cin >> x;')).toBe(true);
    expect(needsStdin('cpp', 'string s; getline(cin, s);')).toBe(true);
    expect(needsStdin('cpp', 'int n; scanf("%d", &n);')).toBe(true);
    expect(needsStdin('cpp', '// cin >> x;\n/* scanf("%d", &n); */\ncout << 42;')).toBe(false);
    expect(needsStdin('cpp', 'int main() { cout << "hi"; }')).toBe(false);
  });

  it('detects Python input calls while ignoring comments', () => {
    expect(needsStdin('python', 'x = input("val: ")')).toBe(true);
    expect(needsStdin('python', 'import sys\ndata = sys.stdin.read()')).toBe(true);
    expect(needsStdin('python', '# input("skip")\nprint(123)')).toBe(false);
  });

  it('falls back safely when capabilities endpoint is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const caps = await getCodeCapabilities({ force: true });
    expect(caps).toEqual({ native: false, cpp: null, python: null });
  });

  it('returns parsed native capabilities when server responds ok', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ native: true, cpp: { compiler: 'clang++', std: 'c++20' }, python: { runtime: 'python3' } }),
    }));
    const caps = await getCodeCapabilities({ force: true });
    expect(caps.native).toBe(true);
    expect(caps.cpp.compiler).toBe('clang++');
    expect(caps.python.runtime).toBe('python3');
  });
});
