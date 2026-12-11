import { defineMain } from "@storybook-vue/nuxt/node";

export default defineMain({
  stories: [
    "../app/components/**/*.mdx",
    "../app/components/**/*.stories.@(js|jsx|ts|tsx|mdx)",
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook-vue/nuxt",
});
