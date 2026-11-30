import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
export default defineConfig({build:{rollupOptions:{input:{workspace:fileURLToPath(new URL('./preview/workspace.html',import.meta.url)),presentation:fileURLToPath(new URL('./preview/presentation.html',import.meta.url))}}}});
