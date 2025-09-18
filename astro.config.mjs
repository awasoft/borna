        // @ts-check
        import { defineConfig } from 'astro/config';

        import mdx from '@astrojs/mdx';
        import sitemap from '@astrojs/sitemap';
        import tailwind from "@astrojs/tailwind"; // <-- این خط را اضافه کنید

        // https://astro.build/config
        export default defineConfig({
          site: 'https://example.com',
          // tailwind() را به ابتدای آرایه اضافه کنید
          integrations: [tailwind(), mdx(), sitemap()],
        });
