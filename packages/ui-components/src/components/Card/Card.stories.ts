import type { Meta, StoryObj } from "@storybook/vue3";
import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "Card 卡片",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
卡片容器组件，用于信息展示。

## 何时使用

- 最基础的卡片容器，可承载文字、列表、图片、段落，常用于后台概览页面。
- 需要一个盒子容器来承载内容时使用。

## 功能特性

- 支持标题和额外操作区域
- 支持自定义头部和内容区域样式
- 支持通过插槽自定义标题和额外内容
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "卡片标题",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "-" },
      },
    },
    bodyStyle: {
      control: "object",
      description: "内容区域样式",
      table: {
        type: { summary: "CSSProperties | string" },
        defaultValue: { summary: "-" },
      },
    },
    headerStyle: {
      control: "object",
      description: "头部区域样式",
      table: {
        type: { summary: "CSSProperties | string" },
        defaultValue: { summary: "-" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

/**
 * 包含标题、内容、操作区域。
 */
export const 基础用法: Story = {
  name: "基础用法",
  render: () => ({
    components: { PCard: Card },
    template: `
      <p-card title="卡片标题" style="width: 350px;">
        <template #extra>
          <a href="#" style="color: #1890ff; text-decoration: none;">更多</a>
        </template>
        <p>卡片内容</p>
        <p>卡片内容</p>
        <p>卡片内容</p>
      </p-card>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "一个基础的卡片容器，包含标题、内容区域以及额外的操作区域。",
      },
      source: {
        code: `<template>
  <p-card title="卡片标题">
    <template #extra>
      <a href="#">更多</a>
    </template>
    <p>卡片内容</p>
    <p>卡片内容</p>
    <p>卡片内容</p>
  </p-card>
</template>

<script>
export default {
  // 基础卡片使用示例
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 卡片可以只有内容区域，不设置标题。
 */
export const 简洁卡片: Story = {
  name: "简洁卡片",
  render: () => ({
    components: { PCard: Card },
    template: `
      <p-card style="width: 350px;">
        <p>这是一个没有标题的卡片内容。</p>
        <p>可以放置任意内容，如文字、图片等。</p>
        <p>适用于简单的信息展示场景。</p>
      </p-card>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "不设置 `title` 属性时，卡片将只显示内容区域。",
      },
      source: {
        code: `<template>
  <p-card>
    <p>这是一个没有标题的卡片内容。</p>
    <p>可以放置任意内容，如文字、图片等。</p>
  </p-card>
</template>

<script>
export default {
  // 简洁卡片，不设置 title
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 通过 bodyStyle 和 headerStyle 属性自定义卡片样式。
 */
export const 自定义样式: Story = {
  name: "自定义样式",
  render: () => ({
    components: { PCard: Card },
    template: `
      <div style="display: flex; gap: 16px; flex-wrap: wrap;">
        <p-card 
          title="渐变头部" 
          :header-style="{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#fff'
          }"
          style="width: 280px;"
        >
          <p>自定义头部背景色</p>
          <p>使用渐变效果</p>
        </p-card>
        
        <p-card 
          title="自定义内容区" 
          :body-style="{ 
            padding: '32px', 
            backgroundColor: '#f5f5f5',
            textAlign: 'center'
          }"
          style="width: 280px;"
        >
          <p style="font-size: 24px; margin: 0;">💡</p>
          <p>自定义内边距和背景</p>
        </p-card>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "通过 `bodyStyle` 和 `headerStyle` 属性可以自定义内容区域和头部区域的样式。",
      },
      source: {
        code: `<template>
  <p-card 
    title="自定义样式" 
    :body-style="{ padding: '32px', backgroundColor: '#f5f5f5' }"
    :header-style="{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }"
  >
    <p>自定义内容区域背景和内边距</p>
  </p-card>
</template>

<script>
export default {
  // 通过 bodyStyle 和 headerStyle 自定义样式
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 使用 #title 插槽可以自定义标题内容。
 */
export const 自定义标题: Story = {
  name: "自定义标题",
  render: () => ({
    components: { PCard: Card },
    template: `
      <p-card style="width: 350px;">
        <template #title>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 20px;">🎉</span>
            <span style="font-weight: bold; color: #1890ff;">自定义标题内容</span>
          </div>
        </template>
        <template #extra>
          <span style="color: #52c41a; cursor: pointer;">✓ 完成</span>
        </template>
        <p>使用 #title 插槽自定义标题内容，</p>
        <p>可以添加图标、徽章等元素。</p>
      </p-card>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "使用 `#title` 插槽可以放置任意自定义的标题内容，如带图标的标题。",
      },
      source: {
        code: `<template>
  <p-card>
    <template #title>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 20px;">🎉</span>
        <span>自定义标题内容</span>
      </div>
    </template>
    <template #extra>
      <span>✓ 完成</span>
    </template>
    <p>卡片内容...</p>
  </p-card>
</template>

<script>
export default {
  // 使用 #title 和 #extra 插槽
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 多个卡片可以垂直排列展示相关内容。
 */
export const 卡片列表: Story = {
  name: "卡片列表",
  render: () => ({
    components: { PCard: Card },
    template: `
      <div style="background: #f0f2f5; padding: 24px; border-radius: 8px;">
        <p-card title="项目概览">
          <template #extra><a href="#" style="color: #1890ff; text-decoration: none;">全部项目</a></template>
          <p>活跃项目：<strong>12</strong></p>
          <p>已完成：<strong>24</strong></p>
        </p-card>
        <p-card title="团队成员" style="margin-top: 16px;">
          <template #extra><a href="#" style="color: #1890ff; text-decoration: none;">管理</a></template>
          <p>开发人员：<strong>8</strong></p>
          <p>设计师：<strong>3</strong></p>
        </p-card>
        <p-card title="最近动态" style="margin-top: 16px;">
          <template #extra><a href="#" style="color: #1890ff; text-decoration: none;">更多</a></template>
          <p>张三 提交了代码</p>
          <p>李四 完成了需求评审</p>
        </p-card>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "在灰色背景上排列多个卡片，常用于概览页面。",
      },
      source: {
        code: `<template>
  <div style="background: #f0f2f5; padding: 24px;">
    <p-card title="项目概览">
      <template #extra><a href="#">全部项目</a></template>
      <p>活跃项目：<strong>12</strong></p>
    </p-card>
    <p-card title="团队成员" style="margin-top: 16px;">
      <template #extra><a href="#">管理</a></template>
      <p>开发人员：<strong>8</strong></p>
    </p-card>
  </div>
</template>

<script>
export default {
  // 多卡片列表布局
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 可以在 Playground 中通过 Controls 面板调整卡片的各种属性。
 */
export const Playground: Story = {
  name: "Playground",
  args: {
    title: "卡片标题",
  },
  render: (args) => ({
    components: { PCard: Card },
    setup() {
      return { args };
    },
    template: `
      <p-card v-bind="args" style="width: 350px;">
        <template #extra>
          <a href="#" style="color: #1890ff; text-decoration: none;">更多</a>
        </template>
        <p>卡片内容</p>
        <p>可以放置任意内容</p>
      </p-card>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "通过 Controls 面板调整卡片的各种属性，实时预览效果。",
      },
    },
  },
};
