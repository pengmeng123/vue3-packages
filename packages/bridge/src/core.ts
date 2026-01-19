/**
 * Flutter Bridge 核心实现
 */

import type {
  BridgeMessage,
  BridgeResponse,
  BridgeCallback,
  EventListener,
} from "./types";

/** 生成唯一回调 ID */
let callbackIdCounter = 0;
function generateCallbackId(): string {
  return `cb_${Date.now()}_${++callbackIdCounter}`;
}

/** 初始化全局回调存储 */
function initCallbackStorage(): void {
  if (!window.__FLUTTER_BRIDGE_CALLBACKS__) {
    window.__FLUTTER_BRIDGE_CALLBACKS__ = new Map();
  }
  if (!window.__FLUTTER_BRIDGE_LISTENERS__) {
    window.__FLUTTER_BRIDGE_LISTENERS__ = new Map();
  }
}

/** 判断是否在 Flutter WebView 环境中 */
export function isInFlutter(): boolean {
  return !!(
    window.flutter_inappwebview ||
    window.FlutterChannel ||
    window.AndroidBridge ||
    window.webkit?.messageHandlers?.FlutterBridge
  );
}

/**
 * 发送消息到 Flutter
 */
function postMessageToFlutter(message: string): void {
  // 优先使用 flutter_inappwebview（InAppWebView 插件）
  if (window.flutter_inappwebview) {
    window.flutter_inappwebview.callHandler("FlutterBridge", message);
    return;
  }

  // Flutter WebView 通道
  if (window.FlutterChannel) {
    window.FlutterChannel.postMessage(message);
    return;
  }

  // Android Bridge
  if (window.AndroidBridge) {
    window.AndroidBridge.postMessage(message);
    return;
  }

  // iOS Bridge
  if (window.webkit?.messageHandlers?.FlutterBridge) {
    window.webkit.messageHandlers.FlutterBridge.postMessage(message);
    return;
  }

  console.warn("[FlutterBridge] 未检测到 Flutter 环境，消息发送失败:", message);
}

/**
 * 调用 Flutter 方法
 * @param method 方法名
 * @param params 参数
 * @returns Promise
 */
export function invoke<T = unknown, P = unknown>(
  method: string,
  params?: P
): Promise<BridgeResponse<T>> {
  return new Promise((resolve) => {
    initCallbackStorage();

    const callbackId = generateCallbackId();

    // 注册回调
    window.__FLUTTER_BRIDGE_CALLBACKS__!.set(callbackId, (response) => {
      window.__FLUTTER_BRIDGE_CALLBACKS__!.delete(callbackId);
      resolve(response as BridgeResponse<T>);
    });

    // 构造消息
    const message: BridgeMessage<P> = {
      method,
      params,
      callbackId,
    };

    // 发送消息
    postMessageToFlutter(JSON.stringify(message));

    // 超时处理（30秒）
    setTimeout(() => {
      if (window.__FLUTTER_BRIDGE_CALLBACKS__!.has(callbackId)) {
        window.__FLUTTER_BRIDGE_CALLBACKS__!.delete(callbackId);
        resolve({
          success: false,
          error: "Bridge call timeout",
          errorCode: -1,
        });
      }
    }, 30000);
  });
}

/**
 * 调用 Flutter 方法（无需等待响应）
 * @param method 方法名
 * @param params 参数
 */
export function send<P = unknown>(method: string, params?: P): void {
  const message: BridgeMessage<P> = {
    method,
    params,
  };
  postMessageToFlutter(JSON.stringify(message));
}

/**
 * 监听 Flutter 事件
 * @param event 事件名
 * @param listener 监听器
 * @returns 取消监听函数
 */
export function on<T = unknown>(
  event: string,
  listener: EventListener<T>
): () => void {
  initCallbackStorage();

  if (!window.__FLUTTER_BRIDGE_LISTENERS__!.has(event)) {
    window.__FLUTTER_BRIDGE_LISTENERS__!.set(event, new Set());
  }

  window
    .__FLUTTER_BRIDGE_LISTENERS__!.get(event)!
    .add(listener as EventListener);

  // 返回取消监听函数
  return () => {
    off(event, listener);
  };
}

/**
 * 取消监听 Flutter 事件
 * @param event 事件名
 * @param listener 监听器（不传则取消所有）
 */
export function off<T = unknown>(
  event: string,
  listener?: EventListener<T>
): void {
  initCallbackStorage();

  if (!listener) {
    window.__FLUTTER_BRIDGE_LISTENERS__!.delete(event);
    return;
  }

  const listeners = window.__FLUTTER_BRIDGE_LISTENERS__!.get(event);
  if (listeners) {
    listeners.delete(listener as EventListener);
  }
}

/**
 * 单次监听 Flutter 事件
 * @param event 事件名
 * @param listener 监听器
 */
export function once<T = unknown>(
  event: string,
  listener: EventListener<T>
): () => void {
  const wrapper: EventListener<T> = (data) => {
    off(event, wrapper);
    listener(data);
  };
  return on(event, wrapper);
}

/**
 * Flutter 调用 H5 的入口函数
 * 需要在初始化时调用 setup() 注册到 window
 */
export function handleFlutterMessage(messageStr: string): void {
  initCallbackStorage();

  try {
    const message = JSON.parse(messageStr) as {
      type: "callback" | "event";
      callbackId?: string;
      event?: string;
      data?: unknown;
    };

    // 处理回调响应
    if (message.type === "callback" && message.callbackId) {
      const callback = window.__FLUTTER_BRIDGE_CALLBACKS__!.get(
        message.callbackId
      );
      if (callback) {
        callback(message.data as BridgeResponse);
      }
      return;
    }

    // 处理事件通知
    if (message.type === "event" && message.event) {
      const listeners = window.__FLUTTER_BRIDGE_LISTENERS__!.get(message.event);
      if (listeners) {
        listeners.forEach((listener) => {
          try {
            listener(message.data);
          } catch (e) {
            console.error("[FlutterBridge] Event listener error:", e);
          }
        });
      }
      return;
    }
  } catch (e) {
    console.error("[FlutterBridge] Parse message error:", e);
  }
}

/**
 * 初始化 Bridge
 * 注册 Flutter 调用 H5 的入口函数
 */
export function setup(): void {
  initCallbackStorage();
  window.onFlutterMessage = handleFlutterMessage;
  console.log("[FlutterBridge] Setup complete, isInFlutter:", isInFlutter());
}
