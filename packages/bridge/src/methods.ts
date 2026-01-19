/**
 * Flutter Bridge 常用方法封装
 */

import { invoke, send } from "./core";
import type {
  BridgeResponse,
  DeviceInfo,
  UserInfo,
  ShareParams,
  NavigateParams,
  ScanResult,
  ImagePickerParams,
  ImagePickerResult,
  LocationInfo,
  ClipboardParams,
  ToastParams,
  LoadingParams,
  StorageParams,
  NetworkStatus,
} from "./types";

// ==================== 设备相关 ====================

/**
 * 获取设备信息
 */
export function getDeviceInfo(): Promise<BridgeResponse<DeviceInfo>> {
  return invoke<DeviceInfo>("getDeviceInfo");
}

/**
 * 获取网络状态
 */
export function getNetworkStatus(): Promise<BridgeResponse<NetworkStatus>> {
  return invoke<NetworkStatus>("getNetworkStatus");
}

/**
 * 获取状态栏高度
 */
export function getStatusBarHeight(): Promise<BridgeResponse<number>> {
  return invoke<number>("getStatusBarHeight");
}

// ==================== 用户相关 ====================

/**
 * 获取用户信息
 */
export function getUserInfo(): Promise<BridgeResponse<UserInfo>> {
  return invoke<UserInfo>("getUserInfo");
}

/**
 * 获取 Token
 */
export function getToken(): Promise<BridgeResponse<string>> {
  return invoke<string>("getToken");
}

/**
 * 退出登录
 */
export function logout(): Promise<BridgeResponse<void>> {
  return invoke<void>("logout");
}

// ==================== 导航相关 ====================

/**
 * 导航到原生页面
 * @param params 导航参数
 */
export function navigateTo(
  params: NavigateParams
): Promise<BridgeResponse<void>> {
  return invoke<void, NavigateParams>("navigateTo", params);
}

/**
 * 返回上一页
 * @param delta 返回层数，默认 1
 */
export function navigateBack(delta = 1): Promise<BridgeResponse<void>> {
  return invoke<void, { delta: number }>("navigateBack", { delta });
}

/**
 * 关闭当前 WebView
 */
export function closePage(): Promise<BridgeResponse<void>> {
  return invoke<void>("closePage");
}

/**
 * 设置页面标题
 * @param title 标题
 */
export function setTitle(title: string): Promise<BridgeResponse<void>> {
  return invoke<void, { title: string }>("setTitle", { title });
}

/**
 * 设置导航栏显示/隐藏
 * @param visible 是否显示
 */
export function setNavBarVisible(
  visible: boolean
): Promise<BridgeResponse<void>> {
  return invoke<void, { visible: boolean }>("setNavBarVisible", { visible });
}

// ==================== 分享相关 ====================

/**
 * 分享
 * @param params 分享参数
 */
export function share(params: ShareParams): Promise<BridgeResponse<void>> {
  return invoke<void, ShareParams>("share", params);
}

/**
 * 分享到微信好友
 */
export function shareToWechat(
  params: Omit<ShareParams, "channel">
): Promise<BridgeResponse<void>> {
  return share({ ...params, channel: "wechat" });
}

/**
 * 分享到微信朋友圈
 */
export function shareToWechatMoment(
  params: Omit<ShareParams, "channel">
): Promise<BridgeResponse<void>> {
  return share({ ...params, channel: "wechatMoment" });
}

// ==================== 媒体相关 ====================

/**
 * 扫码
 */
export function scanCode(): Promise<BridgeResponse<ScanResult>> {
  return invoke<ScanResult>("scanCode");
}

/**
 * 选择图片
 * @param params 选择参数
 */
export function pickImage(
  params?: ImagePickerParams
): Promise<BridgeResponse<ImagePickerResult>> {
  return invoke<ImagePickerResult, ImagePickerParams>("pickImage", params);
}

/**
 * 预览图片
 * @param urls 图片链接列表
 * @param current 当前显示的图片索引
 */
export function previewImage(
  urls: string[],
  current = 0
): Promise<BridgeResponse<void>> {
  return invoke<void, { urls: string[]; current: number }>("previewImage", {
    urls,
    current,
  });
}

/**
 * 保存图片到相册
 * @param url 图片链接
 */
export function saveImage(url: string): Promise<BridgeResponse<void>> {
  return invoke<void, { url: string }>("saveImage", { url });
}

// ==================== 位置相关 ====================

/**
 * 获取当前位置
 */
export function getLocation(): Promise<BridgeResponse<LocationInfo>> {
  return invoke<LocationInfo>("getLocation");
}

/**
 * 打开地图导航
 * @param location 目标位置
 */
export function openMap(location: LocationInfo): Promise<BridgeResponse<void>> {
  return invoke<void, LocationInfo>("openMap", location);
}

// ==================== 剪贴板 ====================

/**
 * 复制到剪贴板
 * @param text 文本内容
 */
export function copyToClipboard(text: string): Promise<BridgeResponse<void>> {
  return invoke<void, ClipboardParams>("copyToClipboard", { text });
}

/**
 * 读取剪贴板
 */
export function readClipboard(): Promise<BridgeResponse<string>> {
  return invoke<string>("readClipboard");
}

// ==================== UI 相关 ====================

/**
 * 显示 Toast
 * @param params Toast 参数
 */
export function showToast(
  params: ToastParams | string
): Promise<BridgeResponse<void>> {
  const toastParams: ToastParams =
    typeof params === "string" ? { message: params } : params;
  return invoke<void, ToastParams>("showToast", toastParams);
}

/**
 * 显示/隐藏 Loading
 * @param params Loading 参数
 */
export function showLoading(
  params: LoadingParams | boolean
): Promise<BridgeResponse<void>> {
  const loadingParams: LoadingParams =
    typeof params === "boolean" ? { show: params } : params;
  return invoke<void, LoadingParams>("showLoading", loadingParams);
}

/**
 * 隐藏 Loading
 */
export function hideLoading(): Promise<BridgeResponse<void>> {
  return showLoading(false);
}

/**
 * 显示确认弹窗
 * @param title 标题
 * @param message 内容
 */
export function showConfirm(
  title: string,
  message: string
): Promise<BridgeResponse<boolean>> {
  return invoke<boolean, { title: string; message: string }>("showConfirm", {
    title,
    message,
  });
}

// ==================== 存储相关 ====================

/**
 * 设置本地存储
 * @param key 键
 * @param value 值
 */
export function setStorage(
  key: string,
  value: string
): Promise<BridgeResponse<void>> {
  return invoke<void, StorageParams>("setStorage", { key, value });
}

/**
 * 获取本地存储
 * @param key 键
 */
export function getStorage(key: string): Promise<BridgeResponse<string>> {
  return invoke<string, StorageParams>("getStorage", { key });
}

/**
 * 删除本地存储
 * @param key 键
 */
export function removeStorage(key: string): Promise<BridgeResponse<void>> {
  return invoke<void, StorageParams>("removeStorage", { key });
}

// ==================== 其他 ====================

/**
 * 打开外部链接
 * @param url 链接地址
 */
export function openUrl(url: string): Promise<BridgeResponse<void>> {
  return invoke<void, { url: string }>("openUrl", { url });
}

/**
 * 拨打电话
 * @param phone 电话号码
 */
export function callPhone(phone: string): Promise<BridgeResponse<void>> {
  return invoke<void, { phone: string }>("callPhone", { phone });
}

/**
 * 震动
 * @param type 震动类型
 */
export function vibrate(
  type: "light" | "medium" | "heavy" = "medium"
): Promise<BridgeResponse<void>> {
  return invoke<void, { type: string }>("vibrate", { type });
}

/**
 * 页面就绪通知
 * 告知 Flutter H5 页面已加载完成
 */
export function pageReady(): void {
  send("pageReady");
}
