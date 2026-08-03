// ==UserScript==
// @name         YouTube Hold-to-Speed / 按住方向键倍速
// @namespace    https://github.com/pumpkinperson996/youtube-hold-to-speed
// @version      1.0.0
// @description  Hold Right Arrow for fast playback, tap it to seek 5s as usual. 按住右方向键倍速播放，轻点照旧跳 5 秒。
// @author       pumpkinperson996
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// @license      MIT
// @downloadURL  https://raw.githubusercontent.com/pumpkinperson996/youtube-hold-to-speed/main/youtube-hold-to-speed.user.js
// @updateURL    https://raw.githubusercontent.com/pumpkinperson996/youtube-hold-to-speed/main/youtube-hold-to-speed.user.js
// ==/UserScript==

// ---- config / 配置 ----
const RATE = 3;              // playback rate while held / 按住时的倍速 (Chrome mutes audio above 4)
const KEY  = 'ArrowRight';   // key to bind / 绑定的按键, e.g. 'ArrowUp'
const SEEK = 5;              // seconds per tap / 轻点跳过的秒数
// -----------------------

const vid = () => document.querySelector('.html5-main-video') || document.querySelector('video');
let oldRate = 0;

addEventListener('keydown', e => {
  if (e.key !== KEY || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.target instanceof Element && e.target.closest('input,textarea,[contenteditable]')) return;
  const v = vid();
  if (!v) return;
  e.stopImmediatePropagation();
  e.preventDefault();
  // First keydown does nothing; the OS key-repeat is what marks it as "held".
  // 第一下先不动，等系统的按键重复来判定"按住"。
  if (!e.repeat) return;
  if (!oldRate) oldRate = v.playbackRate;
  v.playbackRate = RATE;
}, true);

addEventListener('keyup', e => {
  if (e.key !== KEY) return;
  const v = vid();
  if (!v) return;
  if (oldRate) { v.playbackRate = oldRate; oldRate = 0; }  // released a hold / 松开长按 → 回原速
  else v.currentTime += SEEK;                              // it was a tap / 只是轻点 → 跳 5 秒
}, true);
