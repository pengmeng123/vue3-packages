/**
 * Flutter Bridge 类型定义
 */

/** 桥接消息结构 */
export interface BridgeMessage<T = unknown> {
  /** 方法名 */
  method: string;
  /** 参数 */
  params?: T;
  /** 回调 ID */
  callbackId?: string;
}

/** 桥接响应结构 */
export interface BridgeResponse<T = unknown> {
  /** 是否成功 */
  success: boolean;
  /** 返回数据 */
  data?: T;
  /** 错误信息 */
  error?: string;
  /** 错误码 */
  errorCode?: number;
}

/** 回调函数类型 */
export type BridgeCallback<T = unknown> = (response: BridgeResponse<T>) => void;

/** 事件监听器类型 */
export type EventListener<T = unknown> = (data: T) => void;

/** 设备信息 */
export interface DeviceInfo {
  /** 平台：ios | android */
  platform: "ios" | "android";
  /** 系统版本 */
  osVersion: string;
  /** App 版本 */
  appVersion: string;
  /** 设备型号 */
  model: string;
  /** 设备 ID */
  deviceId: string;
  /** 状态栏高度 */
  statusBarHeight: number;
  /** 底部安全区高度 */
  bottomSafeHeight: number;
  /** 屏幕宽度 */
  screenWidth: number;
  /** 屏幕高度 */
  screenHeight: number;
}

/** 用户信息 */
export interface UserInfo {
  /** 用户 ID */
  userId: string;
  /** 用户名 */
  username: string;
  /** 头像 */
  avatar?: string;
  /** Token */
  token?: string;
  /** 其他自定义字段 */
  [key: string]: unknown;
}

/** 分享参数 */
export interface ShareParams {
  /** 分享标题 */
  title: string;
  /** 分享描述 */
  description?: string;
  /** 分享链接 */
  url?: string;
  /** 分享图片 */
  imageUrl?: string;
  /** 分享类型 */
  type?: "link" | "image" | "text";
  /** 分享渠道 */
  channel?: "wechat" | "wechatMoment" | "qq" | "weibo" | "system";
}

/** 导航参数 */
export interface NavigateParams {
  /** 页面路径 */
  path: string;
  /** 页面参数 */
  params?: Record<string, unknown>;
  /** 是否替换当前页面 */
  replace?: boolean;
}

/** 扫码结果 */
export interface ScanResult {
  /** 扫码内容 */
  content: string;
  /** 码类型 */
  type: "qrcode" | "barcode";
}

/** 图片选择参数 */
export interface ImagePickerParams {
  /** 来源 */
  source?: "camera" | "album" | "both";
  /** 最大选择数量 */
  maxCount?: number;
  /** 是否压缩 */
  compress?: boolean;
  /** 压缩质量 0-1 */
  quality?: number;
}

/** 图片选择结果 */
export interface ImagePickerResult {
  /** 图片列表 */
  images: Array<{
    /** 图片路径 */
    path: string;
    /** 图片 Base64 */
    base64?: string;
    /** 文件大小 */
    size: number;
    /** 宽度 */
    width: number;
    /** 高度 */
    height: number;
  }>;
}

/** 位置信息 */
export interface LocationInfo {
  /** 纬度 */
  latitude: number;
  /** 经度 */
  longitude: number;
  /** 地址 */
  address?: string;
  /** 城市 */
  city?: string;
  /** 省份 */
  province?: string;
  /** 区/县 */
  district?: string;
}

/** 剪贴板操作 */
export interface ClipboardParams {
  /** 要复制的文本 */
  text: string;
}

/** Toast 参数 */
export interface ToastParams {
  /** 消息内容 */
  message: string;
  /** 持续时间（毫秒） */
  duration?: number;
  /** 位置 */
  position?: "top" | "center" | "bottom";
}

/** Loading 参数 */
export interface LoadingParams {
  /** 是否显示 */
  show: boolean;
  /** 提示文字 */
  text?: string;
}

/** 存储参数 */
export interface StorageParams {
  /** 键名 */
  key: string;
  /** 值（设置时使用） */
  value?: string;
}

/** 网络状态 */
export interface NetworkStatus {
  /** 是否联网 */
  isConnected: boolean;
  /** 网络类型 */
  type: "wifi" | "4g" | "5g" | "3g" | "2g" | "none" | "unknown";
}

/** Window 扩展 - Flutter 注入的全局对象 */
declare global {
  interface Window {
    /** Flutter 注入的消息通道 */
    flutter_inappwebview?: {
      callHandler: (handlerName: string, ...args: unknown[]) => Promise<unknown>;
    };
    /** Flutter WebView 通道 */
    FlutterChannel?: {
      postMessage: (message: string) => void;
    };
    /** Android JSBridge */
    AndroidBridge?: {
      postMessage: (message: string) => void;
    };
    /** iOS JSBridge */
    webkit?: {
      messageHandlers?: {
        FlutterBridge?: {
          postMessage: (message: string) => void;
        };
      };
    };
    /** Bridge 回调处理 */
    __FLUTTER_BRIDGE_CALLBACKS__?: Map<string, BridgeCallback>;
    /** Bridge 事件监听 */
    __FLUTTER_BRIDGE_LISTENERS__?: Map<string, Set<EventListener>>;
    /** Flutter 调用 H5 的入口 */
    onFlutterMessage?: (message: string) => void;
  }
}

