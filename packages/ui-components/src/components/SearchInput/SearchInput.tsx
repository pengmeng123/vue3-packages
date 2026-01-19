import { defineComponent, ref, watch } from "vue";
import { Input, Button } from "ant-design-vue";
import styles from "./SearchInput.module.less";

export interface SearchInputProps {
  modelValue?: string;
  placeholder?: string;
  allowClear?: boolean;
  loading?: boolean;
  disabled?: boolean;
  buttonText?: string;
}

export default defineComponent({
  name: "PSearchInput",

  props: {
    modelValue: {
      type: String,
      default: "",
    },
    placeholder: {
      type: String,
      default: "请输入搜索内容",
    },
    allowClear: {
      type: Boolean,
      default: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    buttonText: {
      type: String,
      default: "搜索",
    },
  },

  emits: ["update:modelValue", "search", "clear"],

  setup(props, { emit }) {
    const inputValue = ref(props.modelValue);

    watch(
      () => props.modelValue,
      (val) => {
        inputValue.value = val;
      }
    );

    const handleInput = (value: string) => {
      inputValue.value = value;
      emit("update:modelValue", value);
    };

    const handleSearch = () => {
      if (props.disabled || props.loading) return;
      emit("search", inputValue.value);
    };

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        handleSearch();
      }
    };

    const handleClear = () => {
      inputValue.value = "";
      emit("update:modelValue", "");
      emit("clear");
    };

    return () => {
      const { placeholder, allowClear, loading, disabled, buttonText } = props;

      return (
        <div class={styles.searchInput}>
          <Input
            class={styles.input}
            value={inputValue.value}
            placeholder={placeholder}
            allowClear={allowClear}
            disabled={disabled}
            onUpdate:value={handleInput}
            onKeypress={handleKeyPress}
            onChange={(e: any) => {
              // 处理清除按钮点击
              if (!e.target?.value && allowClear) {
                handleClear();
              }
            }}
          />
          <Button
            class={styles.button}
            type="primary"
            loading={loading}
            disabled={disabled}
            onClick={handleSearch}
          >
            {buttonText}
          </Button>
        </div>
      );
    };
  },
});
