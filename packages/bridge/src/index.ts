/**
 * Flutter Bridge - H5 与 Flutter 交互桥接库
 *
 * @example
 * ```typescript
 * import { setup, getDeviceInfo, navigateTo, on } from '@pengmeng/flutter-bridge';
 *
 * // 初始化
 * setup();
 *
 * // 获取设备信息
 * const res = await getDeviceInfo();
 * if (res.success) {
 *   console.log(res.data);
 * }
 *
 * // 导航
 * navigateTo({ path: '/home', params: { id: 1 } });
 *
 * // 监听事件
 * on('userLogin', (data) => {
 *   console.log('用户登录:', data);
 * });
 * ```
 */

// 导出核心方法
export { setup, invoke, send, on, off, once, isInFlutter } from "./core";

// 导出常用方法
export {
  // 设备相关
  getDeviceInfo,
  getNetworkStatus,
  getStatusBarHeight,
  // 用户相关
  getUserInfo,
  getToken,
  logout,
  // 导航相关
  navigateTo,
  navigateBack,
  closePage,
  setTitle,
  setNavBarVisible,
  // 分享相关
  share,
  shareToWechat,
  shareToWechatMoment,
  // 媒体相关
  scanCode,
  pickImage,
  previewImage,
  saveImage,
  // 位置相关
  getLocation,
  openMap,
  // 剪贴板
  copyToClipboard,
  readClipboard,
  // UI 相关
  showToast,
  showLoading,
  hideLoading,
  showConfirm,
  // 存储相关
  setStorage,
  getStorage,
  removeStorage,
  // 其他
  openUrl,
  callPhone,
  vibrate,
  pageReady,
} from "./methods";

// 导出类型
export type {
  BridgeMessage,
  BridgeResponse,
  BridgeCallback,
  EventListener,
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
