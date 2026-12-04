import { defineConfig } from 'vite';

export default defineConfig({
  // Relative assets allow the safe test build to run inside the Android APK.
  base: './',
});
