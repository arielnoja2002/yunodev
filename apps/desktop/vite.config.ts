import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import electron from 'vite-plugin-electron/simple';
import path from 'node:path';

export default defineConfig({
  root: path.join(__dirname, 'src/renderer'),
  build: {
    outDir: path.join(__dirname, 'dist'),
    emptyOutDir: true,
  },
  plugins: [
    tailwindcss(),
    svelte(),
    electron({
      main: {
        entry: path.join(__dirname, 'src/main/index.ts'),
        onstart(options) {
          // Suppress taskkill noise caused by vite-plugin-electron on Windows
          const originalWrite = process.stderr.write;
          // @ts-ignore
          process.stderr.write = function (chunk, encoding, callback) {
            if (chunk && chunk.toString().includes('ERROR: The process') && chunk.toString().includes('not found')) {
              return true; // Ignore the taskkill error
            }
            return originalWrite.apply(process.stderr, arguments as any);
          };
          
          options.startup();
        },
        vite: {
          build: {
            outDir: path.join(__dirname, 'dist-electron/main'),
          },
        },
      },
      preload: {
        input: path.join(__dirname, 'src/preload/index.ts'),
        vite: {
          build: {
            outDir: path.join(__dirname, 'dist-electron/preload'),
          },
        },
      },
      renderer: {},
    }),
  ],
  resolve: {
    alias: {
      $lib: path.resolve(__dirname, './src/renderer/src/lib'),
      $components: path.resolve(__dirname, './src/renderer/src/components'),
    },
  },
});
