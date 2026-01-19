# @pengmeng/flutter-bridge

H5 与 Flutter 交互桥接库，提供统一的通信接口。

## 安装

```bash
npm install @pengmeng/flutter-bridge
# 或
pnpm add @pengmeng/flutter-bridge
```

## 快速开始

```typescript
import { setup, getDeviceInfo, navigateTo, on } from '@pengmeng/flutter-bridge';

// 1. 初始化 Bridge（在应用入口调用）
setup();

// 2. 调用 Flutter 方法
async function init() {
  const res = await getDeviceInfo();
  if (res.success) {
    console.log('设备信息:', res.data);
  }
}

// 3. 监听 Flutter 事件
on('userLogin', (data) => {
  console.log('用户登录:', data);
});
```

## API 文档

### 核心方法

#### `setup()`

初始化 Bridge，注册 Flutter 调用 H5 的入口函数。**应用启动时必须调用**。

```typescript
import { setup } from '@pengmeng/flutter-bridge';
setup();
```

#### `invoke<T>(method, params?)`

调用 Flutter 方法，返回 Promise。

```typescript
import { invoke } from '@pengmeng/flutter-bridge';

const res = await invoke<string>('customMethod', { key: 'value' });
if (res.success) {
  console.log(res.data);
}
```

#### `send(method, params?)`

发送消息到 Flutter，不等待响应。

```typescript
import { send } from '@pengmeng/flutter-bridge';
send('logEvent', { event: 'pageView', page: '/home' });
```

#### `on(event, listener)`

监听 Flutter 事件，返回取消监听函数。

```typescript
import { on } from '@pengmeng/flutter-bridge';

const unsubscribe = on('networkChange', (status) => {
  console.log('网络状态变化:', status);
});

// 取消监听
unsubscribe();
```

#### `off(event, listener?)`

取消监听 Flutter 事件。

```typescript
import { off } from '@pengmeng/flutter-bridge';
off('networkChange'); // 取消所有监听
off('networkChange', myListener); // 取消特定监听
```

#### `isInFlutter()`

判断是否在 Flutter WebView 环境中。

```typescript
import { isInFlutter } from '@pengmeng/flutter-bridge';

if (isInFlutter()) {
  // Flutter 环境
} else {
  // 浏览器环境
}
```

### 设备相关

```typescript
import { getDeviceInfo, getNetworkStatus, getStatusBarHeight } from '@pengmeng/flutter-bridge';

// 获取设备信息
const deviceInfo = await getDeviceInfo();
// { platform, osVersion, appVersion, model, deviceId, statusBarHeight, ... }

// 获取网络状态
const network = await getNetworkStatus();
// { isConnected: true, type: 'wifi' }

// 获取状态栏高度
const height = await getStatusBarHeight();
```

### 用户相关

```typescript
import { getUserInfo, getToken, logout } from '@pengmeng/flutter-bridge';

// 获取用户信息
const user = await getUserInfo();

// 获取 Token
const token = await getToken();

// 退出登录
await logout();
```

### 导航相关

```typescript
import { navigateTo, navigateBack, closePage, setTitle } from '@pengmeng/flutter-bridge';

// 导航到原生页面
await navigateTo({
  path: '/user/profile',
  params: { userId: '123' },
  replace: false,
});

// 返回上一页
await navigateBack();
await navigateBack(2); // 返回两层

// 关闭当前 WebView
await closePage();

// 设置页面标题
await setTitle('新标题');
```

### 分享相关

```typescript
import { share, shareToWechat, shareToWechatMoment } from '@pengmeng/flutter-bridge';

// 通用分享
await share({
  title: '分享标题',
  description: '分享描述',
  url: 'https://example.com',
  imageUrl: 'https://example.com/image.png',
  channel: 'wechat',
});

// 分享到微信好友
await shareToWechat({
  title: '分享标题',
  url: 'https://example.com',
});

// 分享到朋友圈
await shareToWechatMoment({
  title: '分享标题',
  imageUrl: 'https://example.com/image.png',
});
```

### 媒体相关

```typescript
import { scanCode, pickImage, previewImage, saveImage } from '@pengmeng/flutter-bridge';

// 扫码
const scanResult = await scanCode();
// { content: '...', type: 'qrcode' }

// 选择图片
const images = await pickImage({
  source: 'both', // 'camera' | 'album' | 'both'
  maxCount: 9,
  compress: true,
  quality: 0.8,
});

// 预览图片
await previewImage(['url1', 'url2'], 0);

// 保存图片到相册
await saveImage('https://example.com/image.png');
```

### 位置相关

```typescript
import { getLocation, openMap } from '@pengmeng/flutter-bridge';

// 获取当前位置
const location = await getLocation();
// { latitude, longitude, address, city, ... }

// 打开地图导航
await openMap({
  latitude: 39.9042,
  longitude: 116.4074,
  address: '北京市天安门',
});
```

### UI 相关

```typescript
import { showToast, showLoading, hideLoading, showConfirm } from '@pengmeng/flutter-bridge';

// 显示 Toast
await showToast('操作成功');
await showToast({
  message: '操作成功',
  duration: 2000,
  position: 'center',
});

// 显示 Loading
await showLoading({ show: true, text: '加载中...' });
await hideLoading();

// 显示确认弹窗
const confirmed = await showConfirm('提示', '确定要删除吗？');
if (confirmed.data) {
  // 用户点击确定
}
```

### 存储相关

```typescript
import { setStorage, getStorage, removeStorage } from '@pengmeng/flutter-bridge';

// 设置存储
await setStorage('key', 'value');

// 获取存储
const value = await getStorage('key');

// 删除存储
await removeStorage('key');
```

### 其他

```typescript
import { copyToClipboard, openUrl, callPhone, vibrate, pageReady } from '@pengmeng/flutter-bridge';

// 复制到剪贴板
await copyToClipboard('要复制的文本');

// 打开外部链接
await openUrl('https://example.com');

// 拨打电话
await callPhone('10086');

// 震动
await vibrate('medium'); // 'light' | 'medium' | 'heavy'

// 页面就绪通知
pageReady();
```

## Flutter 端对接

Flutter 端需要实现相应的 Handler 来处理 H5 的调用：

```dart
// Flutter 端示例（使用 flutter_inappwebview）
webViewController.addJavaScriptHandler(
  handlerName: 'FlutterBridge',
  callback: (args) async {
    final message = json.decode(args[0]);
    final method = message['method'];
    final params = message['params'];
    final callbackId = message['callbackId'];

    // 处理不同的方法
    switch (method) {
      case 'getDeviceInfo':
        final deviceInfo = await getDeviceInfo();
        // 发送响应给 H5
        _sendResponse(callbackId, deviceInfo);
        break;
      // ... 其他方法
    }
  },
);

// 发送响应给 H5
void _sendResponse(String callbackId, dynamic data) {
  final response = json.encode({
    'type': 'callback',
    'callbackId': callbackId,
    'data': {
      'success': true,
      'data': data,
    },
  });
  webViewController.evaluateJavascript(
    source: 'window.onFlutterMessage && window.onFlutterMessage(\'$response\')',
  );
}

// 发送事件给 H5
void _sendEvent(String event, dynamic data) {
  final message = json.encode({
    'type': 'event',
    'event': event,
    'data': data,
  });
  webViewController.evaluateJavascript(
    source: 'window.onFlutterMessage && window.onFlutterMessage(\'$message\')',
  );
}
```

## TypeScript 类型支持

所有方法都提供完整的 TypeScript 类型支持：

```typescript
import type {
  BridgeResponse,
  DeviceInfo,
  UserInfo,
  ShareParams,
  LocationInfo,
  // ... 更多类型
} from '@pengmeng/flutter-bridge';
```

## License

UNLICENSED

