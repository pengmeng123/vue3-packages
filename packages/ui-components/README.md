# @pengmeng/ui-components-vue3

企业级 Vue 3 UI 组件库

## 安装

```bash
npm install @pengmeng/ui-components-vue3
# 或
pnpm add @pengmeng/ui-components-vue3
```

## 使用

### 全量引入

```typescript
import { createApp } from 'vue';
import App from './App.vue';
import UIComponents from '@pengmeng/ui-components-vue3';
import '@pengmeng/ui-components-vue3/es/index.css';

const app = createApp(App);
app.use(UIComponents);
app.mount('#app');
```

### 按需引入

```typescript
import { createApp } from 'vue';
import App from './App.vue';
import { Button, Card, SearchInput } from '@pengmeng/ui-components-vue3';
import '@pengmeng/ui-components-vue3/es/index.css';

const app = createApp(App);
app.use(Button);
app.use(Card);
app.use(SearchInput);
app.mount('#app');
```

## 组件列表

### Button 按钮

```vue
<template>
  <p-button type="primary">主要按钮</p-button>
  <p-button>默认按钮</p-button>
  <p-button type="dashed">虚线按钮</p-button>
  <p-button type="text">文字按钮</p-button>
  <p-button type="link">链接按钮</p-button>
</template>
```

#### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 按钮类型 | `'primary' \| 'default' \| 'dashed' \| 'text' \| 'link'` | `'default'` |
| size | 按钮尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| disabled | 是否禁用 | `boolean` | `false` |
| loading | 是否加载中 | `boolean` | `false` |
| danger | 是否危险按钮 | `boolean` | `false` |
| block | 是否块级按钮 | `boolean` | `false` |
| htmlType | 原生 button 的 type 属性 | `'button' \| 'submit' \| 'reset'` | `'button'` |

### Card 卡片

```vue
<template>
  <p-card title="卡片标题">
    <template #extra>
      <a href="#">更多</a>
    </template>
    卡片内容
  </p-card>
</template>
```

#### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 卡片标题 | `string` | - |
| bodyStyle | 内容区域样式 | `CSSProperties \| string` | - |
| headerStyle | 头部区域样式 | `CSSProperties \| string` | - |

#### Slots

| 插槽名 | 说明 |
| --- | --- |
| default | 卡片内容 |
| title | 自定义标题 |
| extra | 卡片右上角操作区域 |

### SearchInput 搜索框

```vue
<template>
  <p-search-input 
    v-model="keyword" 
    placeholder="请输入搜索内容"
    @search="handleSearch" 
  />
</template>

<script setup>
import { ref } from 'vue';

const keyword = ref('');

const handleSearch = (value) => {
  console.log('搜索:', value);
};
</script>
```

#### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue / v-model | 输入值 | `string` | `''` |
| placeholder | 占位文本 | `string` | `'请输入搜索内容'` |
| allowClear | 是否允许清除 | `boolean` | `true` |
| loading | 是否加载中 | `boolean` | `false` |
| disabled | 是否禁用 | `boolean` | `false` |
| buttonText | 按钮文字 | `string` | `'搜索'` |

#### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| search | 点击搜索按钮或按回车时触发 | `(value: string) => void` |
| clear | 点击清除按钮时触发 | `() => void` |

## 开发

```bash
# 安装依赖
pnpm install

# 启动 Storybook 开发服务
pnpm dev

# 构建组件库
pnpm build

# 构建 Storybook 文档
pnpm build:docs
```

## 目录结构

```
ui-components/
├── .storybook/           # Storybook 配置
├── scripts/              # 构建脚本
│   └── generate-entry.js # 自动生成入口文件
├── src/
│   ├── components/       # 组件源码
│   │   ├── Button/
│   │   ├── Card/
│   │   └── SearchInput/
│   ├── styles/           # 全局样式
│   │   ├── index.less
│   │   └── vars.less
│   └── index.ts          # 入口文件
├── package.json
├── rollup.config.js      # Rollup 打包配置
├── tsconfig.json         # TypeScript 配置
└── vite.config.ts        # Vite 配置（Storybook 使用）
```

## License

UNLICENSED

