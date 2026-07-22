import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
export default defineConfig({ integrations: [tailwind()], site: 'https://autoridade-demo.vercel.app', output: 'static', server: { port: 4328 } });