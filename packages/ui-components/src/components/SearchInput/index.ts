import type { App, Plugin } from "vue";
import SearchInput from "./SearchInput";

export type { SearchInputProps } from "./SearchInput";

// Vue 3 插件安装方法
SearchInput.install = function (app: App): void {
  app.component("PSearchInput", SearchInput);
};

export default SearchInput as typeof SearchInput & Plugin;

