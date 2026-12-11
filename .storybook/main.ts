import { defineMain } from "@storybook-vue/nuxt/node";

export default defineMain({
  stories: [
    "../components/**/*.mdx",
    "../components/**/*.stories.@(js|jsx|ts|tsx|mdx)",
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook-vue/nuxt",
});
