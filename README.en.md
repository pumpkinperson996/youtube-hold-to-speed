# YouTube Hold-to-Speed

**English** | [中文](README.md)

A 20-line userscript: **hold the Right Arrow key to play at 3x, release to go back to normal — tap it and it still seeks 5 seconds like it always did.**

YouTube has a built-in press-and-hold 2x, but the multiplier is hardcoded and the speed menu caps at 2x. This binds fast playback to the keyboard instead, at whatever rate you want.

## Controls

| Action | Effect |
|--------|--------|
| Tap `→` | Seek forward 5s (same as stock YouTube) |
| Hold `→` | Play at 3x |
| Release `→` | Back to the previous rate |
| `←` | Untouched — still seeks back 5s |

"Held" is detected via the OS key-repeat delay (~0.5s on Windows by default). If it feels slow to kick in, shorten it in `Control Panel → Keyboard → Repeat delay`.

## Installation

1. **Install Tampermonkey** ([Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) / [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) / [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/)).

2. **⚠️ Chrome / Edge users must enable Developer mode**: open `chrome://extensions` (`edge://extensions` on Edge) and flip the **Developer mode** toggle in the top-right. Since MV3, Tampermonkey runs no userscripts at all without it — this is by far the most common reason "nothing happens".

3. **Install the script**: click the link below and Tampermonkey will open its install page.

   👉 [youtube-hold-to-speed.user.js](https://raw.githubusercontent.com/pumpkinperson996/youtube-hold-to-speed/main/youtube-hold-to-speed.user.js)

   Or do it by hand: Tampermonkey → Create a new script → paste [the whole file](youtube-hold-to-speed.user.js) → `Ctrl+S`.

4. **Reload your YouTube tab.**

## Usage

Open any YouTube video and hold `→`. Playback jumps to 3x until you let go. Tap `→` instead and you get the usual 5-second skip.

You don't need to click the video first to focus the player — the script listens on the whole page.

## Configuration

Edit the three constants at the top of the script:

```js
const RATE = 3;              // playback rate while held
const KEY  = 'ArrowRight';   // rebind, e.g. 'ArrowUp'
const SEEK = 5;              // seconds per tap
```

Save with `Ctrl+S` and reload the page.

## Troubleshooting

Nothing happens after installing? Check in this order:

1. Is **Developer mode** on in `chrome://extensions`? (See step 2 above.)
2. Does the Tampermonkey icon show a `1` badge on youtube.com? If not, the script is disabled or didn't match.
3. Hold `→`, press `F12`, and run in the console:

   ```js
   document.querySelector('video').playbackRate
   ```

   `3` means it works. `1` means the script never loaded — go back to step 1.

## Known limitations

- **Chrome mutes audio above 4x** and only renders video. That's a browser limit, not a script bug, so 4x is the practical ceiling.
- Only runs on `www.youtube.com` — not YouTube Music, not embedded players on other sites.

## License

MIT
