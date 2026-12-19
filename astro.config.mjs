// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    // the old section pages now live as sections of the front-page notebook
    redirects: {
        '/projects': '/#projects',
        '/archive': '/#archive',
        '/about': '/#about',
    },
});
