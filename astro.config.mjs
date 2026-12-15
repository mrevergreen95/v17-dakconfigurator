// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const addLazyLoading = () => {
  return {
    name: 'add-lazy-loading',
    visitor: {
      img(node) {
        if (!node.properties) return;
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
        node.properties.width = node.properties.width ?? 1200;
        node.properties.height = node.properties.height ?? 675;
        node.properties.class = 'blog-inline-img';
      },
    },
  };
};

export default defineConfig({
  site: 'https://abcloodgieter.nl',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
  markdown: {
    rehypePlugins: [addLazyLoading],
  },
});
