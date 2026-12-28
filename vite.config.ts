import tsdownConfig from './tsdown.config.js';

import { defineConfig } from 'vite-plus';

export default defineConfig({
  pack: tsdownConfig,
  staged: { '*': 'vp check --fix' },
  lint: { options: { typeAware: true, typeCheck: true } },
  fmt: { singleQuote: true, printWidth: 100 },
});
