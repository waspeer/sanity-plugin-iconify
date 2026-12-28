import { defineConfig } from 'vite-plus/pack';

export default defineConfig({
  entry: 'src/index.ts',
  format: ['esm'],
  dts: true,
  tsconfig: 'tsconfig.dist.json',
  publint: true,
  deps: {
    // @iconify/types is a type-only import — bundling into declarations is intentional
    onlyBundle: false,
  },
});
