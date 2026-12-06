<p align="center">
  <img src="icons/logo.svg" alt="TabHop logo" width="128" height="128">
</p>

<h1 align="center">TabHop</h1>

<p align="center">Scan it, take it and go.</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/manifest-v3-4f46e5.svg" alt="Manifest V3">
</p>

TabHop is a Chrome extension. It shows a QR code of the URL in your current tab. Scan the QR code with your phone to open the same page on your phone.

## Table of contents

- [Why TabHop](#why-tabhop)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Keyboard shortcut](#keyboard-shortcut)
- [Permissions](#permissions)
- [Project structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Why TabHop

You find a page on your computer. You want to open it on your phone. Usually, you must send the link to yourself on WhatsApp, Discord, or email. Then you must open that app on your phone and find the message.

TabHop removes these steps. Push one shortcut and scan the code. The page opens on your phone.

## Features

- Shows a QR code of the current tab URL in a popup.
- Opens with one keyboard shortcut.
- Works offline. The extension does not send data to a server.
- Uses one permission only.
- Supports long URLs and URLs with non-ASCII characters.
- Supports light mode and dark mode.

## Installation

TabHop is not in the Chrome Web Store at this time. Load it manually:

1. Download or clone this repository.
2. In Chrome, go to `chrome://extensions`.
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked**.
5. Select the `tabHop` folder.

The TabHop icon shows in the Chrome toolbar. If you cannot see it, click the puzzle icon and pin TabHop.

## Usage

1. Open the page that you want to share.
2. Push `Ctrl+Shift+L` or click the TabHop icon.
3. Scan the QR code with the camera of your phone.
4. Open the link on your phone.

TabHop shows a QR code for `http` and `https` pages only. Pages such as `chrome://settings` or local files do not open on a different device.

## Keyboard shortcut

The default shortcut is `Ctrl+Shift+L`. On macOS, the default shortcut is `Command+Shift+L`.

Chrome does not set the shortcut if a different extension uses it. To set or change the shortcut:

1. Go to `chrome://extensions/shortcuts`.
2. Find **TabHop**.
3. Set a new shortcut for **Activate the extension**.

## Permissions

TabHop uses the `activeTab` permission only. This permission lets TabHop read the URL of the current tab when you open the popup. TabHop cannot read your other tabs or your browser history.

## Project structure

```
tabHop/
├── icons/          Extension icons and logo
├── lib/qrcode.js   QR code library
├── manifest.json   Extension configuration
├── popup.html      Popup layout
├── popup.css       Popup style
└── popup.js        Popup logic
```

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you send a change.

## License

This project uses the MIT License. Refer to [LICENSE](LICENSE) for the full text.

## Acknowledgements

- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT License) makes the QR codes.
- QR Code is a registered trademark of DENSO WAVE INCORPORATED.
