import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  claudeDevtools: {
    enabled: true,
    claude: {
      command: "claude",
      args: [],
    },
  },
  devServer: {
    host: "127.0.0.1",
    port: 3000,
  },
  modules: [
    "@pinia/nuxt",
    "@nuxtjs/seo",
    "@nuxt/image",
    "@nuxt/fonts",
    "@nuxt/ui",
    "nuxt-ai-ready",
    "@nuxtjs/storybook",
    "@oro.ad/nuxt-claude-devtools",
    "@vite-pwa/nuxt",
    "motion-v/nuxt",
  ],
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  pwa: {
    /* PWA options */
  },
});
