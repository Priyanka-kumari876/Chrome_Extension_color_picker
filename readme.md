# Color Picker Extension

A simple and handy Chrome extension that lets you pick any color from your screen, display its hex value, and automatically copy it to the clipboard.

---

## Features

- Click a button to launch the system color picker (`EyeDropper` API).
- Displays the selected color visually (with a box showing the color).
- Shows the hex code (e.g., `#FF5733`) of the selected color.
- Automatically copies the hex code to clipboard for easy pasting.
- Simple clean dark-themed UI with minimal elements for clarity.

---

## Project Structure

/Color-Extension/
manifest.json
popup.html
popup.css
popup.js
background.js ← if you use a service worker for manifest v3
/images/
icon32.png
icon48.png
icon128.png

**Key files**:

- `manifest.json` — metadata, permissions, icons
- `popup.html` — the UI that opens when you click the extension icon
- `popup.css` — styling of the popup (wrapper, button, display box)
- `popup.js` — logic: trigger color picker, display result, copy to clipboard
- `background.js` — service worker (if required)

---

## Installation & Usage

1. Clone or download the project folder to your machine.
2. Open Google Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (toggle at top right).
4. Click **“Load unpacked”**, then select your extension folder.
5. You’ll see the extension icon in the toolbar.
6. Click the icon → the popup appears.
7. Click **“Pick color”** button → move your cursor and select a color → the hex value appears and is copied to clipboard.

---

## Technical Details

- Uses `EyeDropper()` API to allow user to pick any color from the screen.
- On selection, we destructure `{ sRGBHex }` from the result:
  ```js
  const { sRGBHex } = await eyeDropper.open();
  ```
