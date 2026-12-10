// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import { linkCard } from "./src/plugins/linkCard.ts";

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  // 日本語が基準(URL に接頭辞なし)。英語ページは src/pages/en/ に置くと /en/... になる
  i18n: {
    locales: ["ja", "en"],
    defaultLocale: "ja",
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    processor: satteri({
      mdastPlugins: [
        linkCard({
          cache: true,
          shortenUrl: true,
          thumbnailPosition: "right",
        }),
      ],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
