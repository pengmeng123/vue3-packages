import { defineComponent, PropType, CSSProperties } from "vue";
import styles from "./Card.module.less";

export interface CardProps {
  title?: string;
  bodyStyle?: CSSProperties | string;
  headerStyle?: CSSProperties | string;
}

export default defineComponent({
  name: "PCard",

  props: {
    title: {
      type: String,
      default: "",
    },
    bodyStyle: {
      type: [Object, String] as PropType<CSSProperties | string>,
      default: undefined,
    },
    headerStyle: {
      type: [Object, String] as PropType<CSSProperties | string>,
      default: undefined,
    },
  },

  setup(props, { slots }) {
    return () => {
      const { bodyStyle, headerStyle } = props;
      const title = slots.title?.() || props.title;
      const extra = slots.extra?.();
      const body = slots.default?.() || slots.body?.();

      return (
        <div class={styles.root}>
          {title && (
            <div class={styles.header} style={headerStyle}>
              <div class={styles.title}>{title}</div>
              {extra && <div class={styles.extra}>{extra}</div>}
            </div>
          )}

          {body && (
            <div class={styles.body} style={bodyStyle}>
              {body}
            </div>
          )}
        </div>
      );
    };
  },
});

