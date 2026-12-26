import { defineIcon, WHITE, at, clamp01 } from '../packages/core/src/kit.js';
import { card, bar, ROWS } from './_files-text.js';
import { stagger } from './_interface.js';

// Both margins, and where the word gap of each line opens.
const X0 = 8.6, X1 = 22.4, GAP = 2.6;
const AT = [14, 17, 15.2];

export default defineIcon({
  name: 'align-justify',
  zh: '两端对齐',
  category: 'text',
  tags: ['align', 'justify', 'justified', 'paragraph', 'text', 'format', '对齐'],
  // Lines of text set full width; on hover a word gap opens in each one after another, while both ends stay on the margins.
  svg: (u) => card(u, ROWS.map((_, i) => `<path data-n="r${i}" ${WHITE}/>`).join('')),
  target: (h) => ({ o: h ? 1 : 0 }),
  draw(p, E) {
    ROWS.forEach((y, i) => {
      // The second word lies under the end of the first until that has drawn back from it.
      const t = stagger(clamp01(p.o), i, 3, 0.6), left = AT[i] - GAP / 2, right = AT[i] + GAP / 2;
      at(E['r' + i], { d: bar(X0, y, X1 - X0 + (left - X1) * t) + bar(right, y, X1 - right) });
    });
  }
});
