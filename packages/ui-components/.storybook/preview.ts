import type { Preview } from "@storybook/vue3";

// 引入 Ant Design Vue 样式
import "ant-design-vue/dist/reset.css";

// 引入组件库全局样式
import "../src/styles/index.less";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    docs: {
      toc: {
        title: "目录",
        headingSelector: "h2, h3",
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1f1f1f" },
        { name: "gray", value: "#f5f5f5" },
      ],
    },
  },
  globalTypes: {
    locale: {
      description: "Internationalization locale",
      defaultValue: "zh-CN",
      toolbar: {
        icon: "globe",
        items: [
          { value: "zh-CN", title: "中文" },
          { value: "en-US", title: "English" },
        ],
      },
    },
  },
};

export default preview;

