import type { App, Plugin } from "vue";
import Card from "./Card";

export type { CardProps } from "./Card";

// Vue 3 插件安装方法
Card.install = function (app: App): void {
  app.component("PCard", Card);
};

export default Card as typeof Card & Plugin;

