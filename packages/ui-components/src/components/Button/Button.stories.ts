import type { Meta, StoryObj } from "@storybook/vue3";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Button 按钮",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
按钮组件，用于触发操作。

## 何时使用
- 标记了一个（或封装一组）操作命令，响应用户点击行为，触发相应的业务逻辑。
- 在 Ant Design 中，我们有 5 种按钮类型：
  - **主要按钮**：用于主行动点，一个操作区域只能有一个主按钮。
  - **默认按钮**：用于没有主次之分的一组行动点。
  - **虚线按钮**：常用于添加操作。
  - **文本按钮**：用于最次级的行动点。
  - **链接按钮**：一般用于链接，即导航至某位置。
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["primary", "default", "dashed", "text", "link"],
      description: "按钮类型",
      table: {
        type: { summary: "primary | default | dashed | text | link" },
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: { type: "select" },
      options: ["large", "default", "small"],
      description: "按钮尺寸",
      table: {
        type: { summary: "large | default | small" },
        defaultValue: { summary: "default" },
      },
    },
    disabled: {
      control: "boolean",
      description: "是否禁用",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    loading: {
      control: "boolean",
      description: "是否加载中",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    danger: {
      control: "boolean",
      description: "是否危险按钮",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    block: {
      control: "boolean",
      description: "是否块级按钮",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    htmlType: {
      control: { type: "select" },
      options: ["button", "submit", "reset"],
      description: "设置 button 原生的 type 值",
      table: {
        type: { summary: "button | submit | reset" },
        defaultValue: { summary: "button" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

/**
 * 按钮有五种类型：主按钮、默认按钮、虚线按钮、文本按钮和链接按钮。
 * 主按钮在同一个操作区域最多出现一次。
 */
export const 基础用法: Story = {
  name: "基础用法",
  render: () => ({
    components: { PButton: Button },
    template: `
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <p-button type="primary">主要按钮</p-button>
        <p-button>默认按钮</p-button>
        <p-button type="dashed">虚线按钮</p-button>
        <p-button type="text">文字按钮</p-button>
        <p-button type="link">链接按钮</p-button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "按钮有五种类型：主按钮、默认按钮、虚线按钮、文本按钮和链接按钮。",
      },
      source: {
        code: `<template>
  <div>
    <p-button type="primary">主要按钮</p-button>
    <p-button>默认按钮</p-button>
    <p-button type="dashed">虚线按钮</p-button>
    <p-button type="text">文字按钮</p-button>
    <p-button type="link">链接按钮</p-button>
  </div>
</template>

<script>
export default {
  // 按钮组件使用示例
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 按钮有大、中、小三种尺寸。
 * 通过设置 size 为 large small 分别把按钮设为大、小尺寸。若不设置 size，则尺寸为中。
 */
export const 按钮尺寸: Story = {
  name: "按钮尺寸",
  render: () => ({
    components: { PButton: Button },
    template: `
      <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <p-button type="primary" size="large">大号按钮</p-button>
        <p-button type="primary">默认按钮</p-button>
        <p-button type="primary" size="small">小号按钮</p-button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "按钮有大、中、小三种尺寸。通过设置 `size` 为 `large` `small` 分别把按钮设为大、小尺寸。若不设置 `size`，则尺寸为中。",
      },
      source: {
        code: `<template>
  <div>
    <p-button type="primary" size="large">大号按钮</p-button>
    <p-button type="primary">默认按钮</p-button>
    <p-button type="primary" size="small">小号按钮</p-button>
  </div>
</template>

<script>
export default {
  // size: large | default | small
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 添加 disabled 属性即可让按钮处于不可用状态，同时按钮样式也会改变。
 */
export const 禁用状态: Story = {
  name: "禁用状态",
  render: () => ({
    components: { PButton: Button },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <p-button type="primary">主要按钮</p-button>
          <p-button type="primary" disabled>主要按钮(禁用)</p-button>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <p-button>默认按钮</p-button>
          <p-button disabled>默认按钮(禁用)</p-button>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <p-button type="dashed">虚线按钮</p-button>
          <p-button type="dashed" disabled>虚线按钮(禁用)</p-button>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <p-button type="text">文字按钮</p-button>
          <p-button type="text" disabled>文字按钮(禁用)</p-button>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <p-button type="link">链接按钮</p-button>
          <p-button type="link" disabled>链接按钮(禁用)</p-button>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "添加 `disabled` 属性即可让按钮处于不可用状态，同时按钮样式也会改变。",
      },
      source: {
        code: `<template>
  <div>
    <p-button type="primary" disabled>主要按钮(禁用)</p-button>
    <p-button disabled>默认按钮(禁用)</p-button>
    <p-button type="dashed" disabled>虚线按钮(禁用)</p-button>
  </div>
</template>

<script>
export default {
  // disabled: true
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 添加 loading 属性即可让按钮处于加载状态。
 */
export const 加载状态: Story = {
  name: "加载状态",
  render: () => ({
    components: { PButton: Button },
    template: `
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <p-button type="primary" loading>加载中</p-button>
        <p-button loading>加载中</p-button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "添加 `loading` 属性即可让按钮处于加载状态，最后两个按钮演示点击后进入加载状态。",
      },
      source: {
        code: `<template>
  <div>
    <p-button type="primary" loading>加载中</p-button>
    <p-button loading>加载中</p-button>
  </div>
</template>

<script>
export default {
  // loading: true
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 危险是一种按钮属性而不是按钮类型。
 */
export const 危险按钮: Story = {
  name: "危险按钮",
  render: () => ({
    components: { PButton: Button },
    template: `
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <p-button type="primary" danger>危险主按钮</p-button>
        <p-button danger>危险默认按钮</p-button>
        <p-button type="dashed" danger>危险虚线按钮</p-button>
        <p-button type="text" danger>危险文字按钮</p-button>
        <p-button type="link" danger>危险链接按钮</p-button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "`danger` 是一种按钮属性而不是按钮类型，可以与任何类型组合使用。",
      },
      source: {
        code: `<template>
  <div>
    <p-button type="primary" danger>危险主按钮</p-button>
    <p-button danger>危险默认按钮</p-button>
    <p-button type="dashed" danger>危险虚线按钮</p-button>
    <p-button type="text" danger>危险文字按钮</p-button>
    <p-button type="link" danger>危险链接按钮</p-button>
  </div>
</template>

<script>
export default {
  // danger: true
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * block 属性将使按钮适合其父宽度。
 */
export const 块级按钮: Story = {
  name: "块级按钮",
  render: () => ({
    components: { PButton: Button },
    template: `
      <div style="width: 100%; max-width: 400px; display: flex; flex-direction: column; gap: 12px;">
        <p-button type="primary" block>主要按钮</p-button>
        <p-button block>默认按钮</p-button>
        <p-button type="dashed" block>虚线按钮</p-button>
        <p-button type="link" block>链接按钮</p-button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "`block` 属性将使按钮适合其父宽度。",
      },
      source: {
        code: `<template>
  <div style="width: 400px;">
    <p-button type="primary" block>主要按钮</p-button>
    <p-button block>默认按钮</p-button>
    <p-button type="dashed" block>虚线按钮</p-button>
    <p-button type="link" block>链接按钮</p-button>
  </div>
</template>

<script>
export default {
  // block: true
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 可以在 Playground 中通过 Controls 面板调整按钮的各种属性。
 */
export const Playground: Story = {
  name: "Playground",
  args: {
    type: "primary",
    size: "default",
    disabled: false,
    loading: false,
    danger: false,
    block: false,
  },
  render: (args) => ({
    components: { PButton: Button },
    setup() {
      return { args };
    },
    template: `<p-button v-bind="args">按钮文字</p-button>`,
  }),
  parameters: {
    docs: {
      description: {
        story: "通过 Controls 面板调整按钮的各种属性，实时预览效果。",
      },
    },
  },
};
