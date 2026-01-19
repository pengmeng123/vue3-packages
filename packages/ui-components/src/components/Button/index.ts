import type { App, Plugin } from "vue";
import Button from "./Button";

export type { ButtonProps, ButtonType, ButtonSize } from "./Button";

// Vue 3 插件安装方法
Button.install = function (app: App): void {
  app.component("PButton", Button);
};

export default Button as typeof Button & Plugin;

