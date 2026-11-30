import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
export default defineConfig({build:{rollupOptions:{input:fileURLToPath(new URL('./preview/workspace.html',import.meta.url))}}});
