# YouTube 按住方向键倍速

[English](README.en.md) | **中文**

一个 20 行的油猴脚本：**按住右方向键 = 倍速播放，松手回原速；轻点 = 照旧跳 5 秒。**

YouTube 自带长按画面 2 倍速，但倍数写死了改不了，速度菜单也封顶 2x。这个脚本把倍速绑到键盘上，倍数随便调。

## 操作方法

| 操作 | 效果 |
|------|------|
| 轻点 `→` | 跳过 5 秒（和 YouTube 原生一样） |
| 按住 `→` | 3 倍速播放 |
| 松开 `→` | 回到原来的速度 |
| `←` | 未改动，照旧后退 5 秒 |

"按住"的判定用的是系统按键重复延迟（Windows 默认约 0.5 秒）。嫌触发慢就去 `控制面板 → 键盘 → 重复延迟` 调短。

## 安装方法

1. **装 Tampermonkey**（[Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) / [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) / [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/)）。

2. **⚠️ Chrome / Edge 必须开"开发者模式"**：打开 `chrome://extensions`（Edge 是 `edge://extensions`），把右上角的**开发者模式**开关打开。MV3 之后不开这个，Tampermonkey 里所有脚本都不会运行——这是"装了没反应"最常见的原因。

3. **装脚本**：点下面的链接，Tampermonkey 会自动弹出安装页面，点"安装"。

   👉 [youtube-hold-to-speed.user.js](https://raw.githubusercontent.com/pumpkinperson996/youtube-hold-to-speed/main/youtube-hold-to-speed.user.js)

   手动安装也行：Tampermonkey → 新建脚本 → 把 [脚本内容](youtube-hold-to-speed.user.js) 整个粘进去 → `Ctrl+S` 保存。

4. **刷新 YouTube 页面**。

## 使用方法

打开任意 YouTube 视频，按住 `→` 不放，画面开始 3 倍速播放，松手恢复。想跳段就轻点一下 `→`，还是跳 5 秒。

不需要先点一下画面让播放器获得焦点，脚本监听的是整个页面。

## 自定义

改脚本开头这三行：

```js
const RATE = 3;              // 倍速，想 4 倍改成 4
const KEY  = 'ArrowRight';   // 换键，比如 'ArrowUp'
const SEEK = 5;              // 轻点跳过的秒数
```

改完 `Ctrl+S` 保存，刷新页面生效。

## 排查

装完没反应，按这个顺序查：

1. `chrome://extensions` 里**开发者模式**开了没（见上面第 2 步）。
2. 打开 youtube.com 后，Tampermonkey 图标上有没有角标数字 `1`。没有就是脚本没启用或没匹配上。
3. 按住 `→` 的同时按 `F12`，控制台里敲：

   ```js
   document.querySelector('video').playbackRate
   ```

   显示 `3` 就是通了；显示 `1` 说明脚本压根没加载，回到第 1 步。

## 已知限制

- **超过 4 倍速 Chrome 不出声**，只放画面。这是浏览器的限制，不是脚本的问题，所以 4 倍是实用上限。
- 只在 `www.youtube.com` 生效，不管 YouTube Music 和嵌入在别的网站里的播放器。

## License

MIT
