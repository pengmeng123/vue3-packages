import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import SearchInput from "./SearchInput";

const meta: Meta<typeof SearchInput> = {
  title: "SearchInput 搜索框",
  component: SearchInput,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
搜索输入框组件，支持输入关键词并触发搜索。

## 何时使用

- 需要进行搜索操作时使用。
- 支持输入框 + 搜索按钮的组合形式。

## 功能特性

- ✅ 支持 v-model 双向绑定
- ✅ 支持 Enter 键触发搜索
- ✅ 支持清除按钮
- ✅ 支持加载状态
- ✅ 支持禁用状态
- ✅ 支持自定义按钮文字
        `,
      },
    },
  },
  argTypes: {
    modelValue: {
      control: "text",
      description: "输入值（支持 v-model）",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "''" },
      },
    },
    placeholder: {
      control: "text",
      description: "占位文本",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "请输入搜索内容" },
      },
    },
    buttonText: {
      control: "text",
      description: "按钮文字",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "搜索" },
      },
    },
    allowClear: {
      control: "boolean",
      description: "是否允许清除",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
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
    disabled: {
      control: "boolean",
      description: "是否禁用",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

/**
 * 基础的搜索输入框，点击搜索按钮或按 Enter 键触发搜索事件。
 */
export const 基础用法: Story = {
  name: "基础用法",
  render: () => ({
    components: { PSearchInput: SearchInput },
    template: `
      <p-search-input 
        placeholder="请输入企业名称" 
        @search="onSearch" 
        style="width: 400px;"
      />
    `,
    methods: {
      onSearch(value: string) {
        alert("搜索关键词: " + value);
      },
    },
  }),
  parameters: {
    docs: {
      description: {
        story:
          "基础的搜索输入框，点击搜索按钮或按 `Enter` 键触发 `search` 事件。",
      },
      source: {
        code: `<template>
  <p-search-input 
    placeholder="请输入企业名称" 
    @search="onSearch" 
  />
</template>

<script setup>
const onSearch = (value) => {
  console.log('搜索关键词:', value);
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 使用 v-model 实现双向绑定，实时获取输入值。
 */
export const 双向绑定: Story = {
  name: "双向绑定",
  render: () => ({
    components: { PSearchInput: SearchInput },
    setup() {
      const keyword = ref("阿里巴巴");
      const onSearch = (value: string) => {
        alert("搜索关键词: " + value);
      };
      return { keyword, onSearch };
    },
    template: `
      <div style="width: 400px;">
        <p-search-input 
          v-model="keyword" 
          placeholder="请输入关键词" 
          @search="onSearch" 
        />
        <div style="margin-top: 16px; padding: 12px; background: #f5f5f5; border-radius: 4px;">
          <span style="color: #666;">当前输入值：</span>
          <strong style="color: #1890ff;">{{ keyword || '(空)' }}</strong>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "使用 `v-model` 实现双向绑定，可以实时获取输入框的值。",
      },
      source: {
        code: `<template>
  <div>
    <p-search-input 
      v-model="keyword" 
      placeholder="请输入关键词" 
      @search="onSearch" 
    />
    <p>当前输入值：{{ keyword }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const keyword = ref('阿里巴巴');

const onSearch = (value) => {
  console.log('搜索关键词:', value);
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 设置 loading 属性显示加载状态，通常用于搜索请求中。
 */
export const 加载状态: Story = {
  name: "加载状态",
  render: () => ({
    components: { PSearchInput: SearchInput },
    setup() {
      const loading = ref(false);
      const keyword = ref("");

      const onSearch = (value: string) => {
        loading.value = true;
        setTimeout(() => {
          loading.value = false;
          alert("搜索完成: " + value);
        }, 2000);
      };

      return { loading, keyword, onSearch };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; width: 400px;">
        <p-search-input 
          v-model="keyword"
          :loading="loading" 
          placeholder="点击搜索体验加载效果" 
          @search="onSearch"
        />
        <p-search-input 
          loading 
          placeholder="始终加载中状态"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "设置 `loading` 属性显示加载状态。第一个搜索框点击搜索后会显示 2 秒加载动画。",
      },
      source: {
        code: `<template>
  <p-search-input 
    :loading="loading" 
    placeholder="点击搜索体验加载效果" 
    @search="onSearch"
  />
</template>

<script setup>
import { ref } from 'vue';

const loading = ref(false);

const onSearch = (value) => {
  loading.value = true;
  // 模拟异步请求
  setTimeout(() => {
    loading.value = false;
  }, 2000);
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 设置 disabled 属性禁用搜索框。
 */
export const 禁用状态: Story = {
  name: "禁用状态",
  render: () => ({
    components: { PSearchInput: SearchInput },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; width: 400px;">
        <p-search-input 
          disabled 
          placeholder="输入框已禁用" 
        />
        <p-search-input 
          disabled 
          model-value="已禁用的输入框"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "设置 `disabled` 属性可以禁用输入框和搜索按钮。",
      },
      source: {
        code: `<template>
  <p-search-input 
    disabled 
    placeholder="输入框已禁用" 
  />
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
 * 通过 button-text 属性自定义搜索按钮文字。
 */
export const 自定义按钮文字: Story = {
  name: "自定义按钮文字",
  render: () => ({
    components: { PSearchInput: SearchInput },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; width: 400px;">
        <p-search-input 
          button-text="查询" 
          placeholder="使用「查询」作为按钮文字"
        />
        <p-search-input 
          button-text="Go" 
          placeholder="使用「Go」作为按钮文字"
        />
        <p-search-input 
          button-text="🔍 搜索" 
          placeholder="带图标的按钮文字"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "通过 `button-text` 属性可以自定义搜索按钮的文字，支持文字和 emoji。",
      },
      source: {
        code: `<template>
  <div>
    <p-search-input button-text="查询" placeholder="输入关键词" />
    <p-search-input button-text="Go" placeholder="输入关键词" />
    <p-search-input button-text="🔍 搜索" placeholder="输入关键词" />
  </div>
</template>

<script>
export default {
  // buttonText: '查询'
};
</script>`,
        language: "html",
      },
    },
  },
};

/**
 * 可以在 Playground 中通过 Controls 面板调整搜索框的各种属性。
 */
export const Playground: Story = {
  name: "Playground",
  args: {
    placeholder: "请输入搜索内容",
    buttonText: "搜索",
    allowClear: true,
    loading: false,
    disabled: false,
  },
  render: (args) => ({
    components: { PSearchInput: SearchInput },
    setup() {
      return { args };
    },
    template: `<p-search-input v-bind="args" style="width: 400px;" />`,
  }),
  parameters: {
    docs: {
      description: {
        story: "通过 Controls 面板调整搜索框的各种属性，实时预览效果。",
      },
    },
  },
};
