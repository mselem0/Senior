// Notes -> Code Studio bridge: a fenced code block opened in a sheet to run / visualize / edit, then saved back into the note.
import { useState } from 'preact/hooks';
import { Playground } from './Playground.jsx';
import { Button } from '../ui/index.js';
import { dir, tr } from '../lib/i18n.js';

export function RunSheet({ lang, text, onSave, onClose }) {
  const [value, setValue] = useState(text), [stdin, setStdin] = useState('');
  return <div class="cs-sheet" dir={dir()}>
    <Playground lang={lang} value={value} onChange={setValue} stdin={stdin} onStdin={setStdin}
      toolbar={<Button size="sm" variant="tinted" icon="check" disabled={value === text} onClick={() => onSave(value)}>{tr('Save to note', 'احفظ في النوت')}</Button>} />
    <Button variant="plain" onClick={onClose}>{tr('Close', 'إغلاق')}</Button>
  </div>;
}
