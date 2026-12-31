import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Hosted Windows runners can be several times slower than the others.
    testTimeout: 20_000,
    include: ['src/**/*.test.ts'],
  },
});
