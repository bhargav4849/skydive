<div align="center">

<img src="assets/icon.svg" width="96" alt="Bhargav logo" />

# Bhargav

**Control your desktop with your voice.** Ask Bhargav to open an app, type a note or scroll through a page while you keep your hands free. Works in English, Hindi and Hinglish.

[![Download for Windows](https://img.shields.io/badge/Download-Windows-2563eb?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/Bhargav916/bhargav_skydive/releases/latest/download/Bhargav-Windows-Setup.exe)
[![Download for Mac](https://img.shields.io/badge/Download-Mac%20(Apple%20silicon)-111111?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/Bhargav916/bhargav_skydive/releases/latest/download/Bhargav-Mac-AppleSilicon.dmg)

<img src="media/home.png" width="900" alt="Bhargav home screen in the Doomsday theme" />

</div>

## Download

| Platform | File | Notes |
| --- | --- | --- |
| **Windows 10/11** (64-bit) | [Bhargav-Windows-Setup.exe](https://github.com/Bhargav916/bhargav_skydive/releases/latest/download/Bhargav-Windows-Setup.exe) | Installer. Adds Bhargav to the Start menu. |
| **Windows** (portable) | [Bhargav-Windows-Portable.zip](https://github.com/Bhargav916/bhargav_skydive/releases/latest/download/Bhargav-Windows-Portable.zip) | Unzip anywhere and run `Bhargav.exe`. No install. |
| **macOS** (Apple silicon) | [Bhargav-Mac-AppleSilicon.dmg](https://github.com/Bhargav916/bhargav_skydive/releases/latest/download/Bhargav-Mac-AppleSilicon.dmg) | Open the disk image and drag Bhargav to Applications. |

All versions are on the [Releases page](https://github.com/Bhargav916/bhargav_skydive/releases). The update icon at the top turns yellow when a new version is available.

**First launch:** the Windows build is unsigned and the Mac build is not notarized. Voice and desktop control need Microphone, Screen Recording and Accessibility permissions.

## What Bhargav can do

- 🎙️ **Hands-free voice.** Say **"Hey Bhargav"**, **"Hello Bhargav"** or **"Okay Bhargav"**. A soft chime tells you it's listening.
- 🌐 **Multilingual.** English, Hindi and Hinglish, with replies in the language you pick under Settings → Language.
- 👀 **Sees your screen.** Bhargav finds the right button, link or search box by name.
- 🖱️ **Clicks like a human.** If a click misses or the page changes, Bhargav looks again and tries another way.
- 🙌 **Hands-free by default.** Bhargav acts without asking for approval. Press **Esc** or **Stop** to interrupt. To review actions first, use **Connections → Approvals**.
- 🧩 **Floating bar.** Press **Ctrl + Space** (Windows) to type a command from anywhere.
- 🎨 **Doomsday theme.** A dark, green-lit look with your own assistant name. Change it under **Voice → Assistant name**.

## Getting started

1. **Install** Bhargav and open it.
2. **Connect an AI.** Go to **Connections → Add API key**. Bhargav works best with **Gemini Live** (get a key from [Google AI Studio](https://aistudio.google.com/apikey)). OpenAI, OpenRouter and other providers work too.
3. **Turn on "Hey Bhargav"** (Windows). Open **Voice** and click **Enable "Hey Bhargav"**.
4. **Talk.** Say *"Hey Bhargav"*, wait for the chime, then for example:
   - *"Open YouTube and play Arijit Singh songs"*
   - *"Open Notepad and write: meeting tomorrow at 10"*
   - *"Scroll this page down"*
   - *"Open a new tab in Chrome and search the weather"*

## Desktop tasks

Name a window for follow-up commands, such as *"Snap Chrome to the left"*, *"Minimize Chrome"* or *"Close Chrome"*. With several windows open, Bhargav uses the active one. Closing a window respects its save prompts.

Say *"Show desktop"* or *"Press Windows D"* to show the desktop. Say *"Take a screenshot"* to save a PNG in **Pictures/Bhargav**, or *"Save the screenshot to the Desktop"* to pick another place. **Connections → Choose file** selects an existing file for Bhargav to use. It is remembered until you clear it or quit.

For email attachments, sign in to Gmail in your browser first and give the full recipient address, subject and message. In hands-free mode Bhargav sends as soon as you ask. On Mac, or with a custom file picker, select the file yourself.

## Screenshots

| Voice | Connections |
| --- | --- |
| <img src="media/voice.png" alt="Voice settings with Hey Bhargav" /> | <img src="media/connections.png" alt="Connections and approvals" /> |

## Privacy and safety

- **Your API key stays on your computer.** It is encrypted with your operating system's secure storage and sent only to the AI provider you chose.
- **Screen and voice** go only to your chosen AI provider, and only while a session is running. Close sensitive windows first.
- **"Hey Bhargav"** is recognized locally by Windows speech recognition. No audio leaves your computer until you wake Bhargav.
- **Hands-free acts without asking.** Bhargav can misread a request or click the wrong control, including Send, uploads and purchases. Keep the screen in view and press **Esc** to stop.
- **Usage analytics** are off by default. To opt in or out, open **Activity → Share usage with Google Analytics**. Your commands, keys, screenshots and recordings are never sent. See [ANALYTICS.md](ANALYTICS.md).
- Live AI providers charge for usage. Check your provider's pricing.

## Build from source

You need [Node.js 22.13+](https://nodejs.org) and Git.

```bash
git clone https://github.com/Bhargav916/bhargav_skydive.git
cd bhargav_skydive
npm ci
npm start            # run Bhargav in development
npm test             # run the tests
npx electron-builder --win   # build the Windows installer into dist/
```

Mac builds must be made on a Mac (`npx electron-builder --mac`). Releases are built by GitHub Actions when a version tag such as `v0.6.2` is pushed. See [.github/workflows/release.yml](.github/workflows/release.yml).

---

<div align="center">

Made with ❤️ by **Bhargav** · Released under the [MIT License](LICENSE).

</div>
