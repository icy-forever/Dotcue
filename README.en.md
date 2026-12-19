<p align="center"><img src="src/shared/brand-assets/dotcue.svg" width="72" height="72" alt="Dotcue"></p>

<h1 align="center">Dotcue</h1>

<p align="center"><strong>Record raw. Cue the camera later.</strong></p>

<p align="center">An offline screen recorder and editor for Windows. Camera moves follow your clicks, the cursor is smoothed but still lands where you clicked, and you can drop markers while recording. Exports to MP4 and GIF.</p>

<p align="center">
  <a href="https://github.com/icy-forever/Dotcue/releases"><img src="https://img.shields.io/github/v/release/icy-forever/Dotcue?include_prereleases&label=release&color=ff6838" alt="Release"></a>
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011%20x64-0078D6" alt="Windows 10 | 11 x64">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-blue" alt="GPL-3.0-only"></a>
  <img src="https://img.shields.io/badge/100%25-offline-2f3a2c" alt="100% offline">
</p>

<p align="center">
  <a href="https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64-setup.exe"><strong>Download for Windows</strong></a>　·　<a href="#how-it-compares">How it compares</a>　·　<a href="docs/ROADMAP.md">Roadmap (Chinese)</a>　·　<a href="README.md">简体中文</a>
</p>

> [!IMPORTANT]
> The app UI is currently **Simplified Chinese only**. An English UI is on the roadmap. If you would like to help translate, please open an issue.

![The Dotcue editor: preview on the left, cursor panel on the right, and the frame, camera, marker, click and audio tracks below](docs/workbench.png)

The hard part of a software tutorial is post-production: pushing in on a button, cutting out the waiting, and making a tiny cursor readable. Dotcue moves all of those decisions into editing. While recording you just use the software, and press a hotkey whenever something is worth coming back to. When you stop, the camera has already been cued from your clicks and the cursor has been cleaned up. All that's left is fine-tuning.

## Why Dotcue

- **Mark moments while you record.** Press `Ctrl + Alt + Shift + M` and a marker appears on the timeline. No scrubbing through the whole take to find it again.
- **A smoother cursor that still hits its target.** The pointer path is smoothed with zero lag, which removes hand tremor and zig-zags, yet every click lands exactly where you clicked. That is where the Chinese name 落点 ("landing point") comes from.
- **Everything stays editable.** Raw footage and input events are kept in the project, so camera, cursor, background and layout can be changed at any time. Re-cueing the auto camera keeps the shots you adjusted by hand.
- **Fully offline.** Recording, editing and export happen on your machine with no account. A built-in network policy blocks outgoing requests. The recording toolbar stays out of the shot, and redaction tools hide sensitive areas.

## Features

| Stage | What you can do |
| --- | --- |
| Record | Screen, window or custom region; microphone, system audio and webcam; pause and resume; global hotkeys; toolbar excluded from capture |
| Camera | Auto camera cued from clicks; manual focus that follows the cursor or stays fixed; several easing curves; motion blur |
| Edit | Trim, split and cut; per-range speed; jump between markers, clicks and the audio waveform; undo and redo; autosave |
| Cursor | Several shapes; size, colour and smoothing; hide when idle; tilt on movement; click ripples and sounds |
| Frame | 16:9, 9:16, 1:1, 4:3 or original; solid, gradient, wallpaper or custom background; webcam picture-in-picture, fullscreen and split layouts |
| Annotate | Text, arrows and boxes; Gaussian blur or mosaic redaction; keystroke display |
| Export | MP4 (720p–2160p, 30 or 60 fps) with automatic GPU encoding (NVENC / QSV / AMF) and a software fallback; GIF (10–25 fps) |

## Download

The current release is **v0.1.0-beta.1** (preview) for Windows 10 / 11 x64. The runtime and FFmpeg are bundled.

| File | Usage |
| --- | --- |
| [Installer · EXE](https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64-setup.exe) | Run the setup wizard and launch from the Start menu |
| [Portable · ZIP](https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64.zip) | Extract the whole folder, then run `Dotcue.exe` |

> [!NOTE]
> Preview builds are not code-signed yet, so Windows SmartScreen may warn on first launch. Choose **More info → Run anyway**. To verify a download, compare `Get-FileHash` with `SHA256SUMS.txt` on the release page.

## Quick start

1. Pick a screen, window or region and choose whether to record the microphone, system audio and webcam. Start with a short clip that contains no private information.
2. Start recording. Add a marker with the hotkey or from the toolbar whenever something important happens.
3. Stop to open the editor. Jump between markers, adjust the cued shots and trim what you don't need.
4. Style the cursor in the cursor panel, then export to MP4 or GIF.

| Default hotkey | Action |
| --- | --- |
| `Ctrl + Shift + R` | Start / stop recording |
| `Ctrl + Shift + P` | Pause / resume |
| `Ctrl + Alt + Shift + M` | Add marker |

## How it compares

| | Dotcue | [OpenScreen](https://github.com/getopenscreen/openscreen) | [Cap](https://github.com/CapSoftware/Cap) | Screen Studio | FocuSee |
| --- | --- | --- | --- | --- | --- |
| Platforms | Windows | Windows / macOS / Linux | macOS / Windows / Linux | macOS only | Windows / macOS |
| Open source | GPL-3.0 | MIT | Mostly AGPL-3.0 | No | No |
| Focus | Offline, re-editable tutorial recording | Free Screen Studio alternative | Instant shareable links | Polished product demos | Commercial all-in-one auto editing |

**Which one should you pick?** Choose Dotcue if you record on Windows, want your footage to stay on your machine, and want to keep reworking the camera and cursor after recording. For macOS or Linux, a localized UI or automatic captions, try OpenScreen. If you mainly want to record and share a link right away, Cap is a better fit.

## An open project folder

A Dotcue project is a plain folder. The parts that matter are plain text, so people can read them and scripts or AI agents can pick up where you left off:

```text
my-tutorial/
├─ project.json     Editing decisions: camera, cuts, speed, markers, annotations, cursor and frame style (JSON)
├─ events.jsonl     Mouse and keyboard events captured while recording, one per line (JSON Lines)
├─ media/           Raw screen, system audio, microphone and webcam footage
├─ backups/         Copies kept before the project format is upgraded
└─ thumbnail.png    Project thumbnail
```

- `project.json` carries a format version. Older projects are backed up, then upgraded when opened.
- Raw footage is never rewritten. Every editing decision lives in `project.json`, so you can always start over.
- Close the project in the editor before editing `project.json` by hand. A command-line tool for scripts and AI agents is being designed; see the roadmap.

## Projects and privacy

- New projects are saved under `Videos\Dotcue\Projects`. A project folder contains raw video, audio, webcam footage, mouse events and, if enabled, keystrokes.
- **Only share the exported video.** Never attach raw projects or input logs to public issues.

## Known limitations

- Audio and video may be briefly out of sync when playback starts. Mixed-DPI multi-monitor setups and different capture devices need more testing.
- If Dotcue cannot confirm that the system will exclude the recording toolbar from the capture, it hides the toolbar. You can still stop from the main window or with the hotkey. Do a short test recording before anything important.

Found a bug? [Open an issue](https://github.com/icy-forever/Dotcue/issues/new/choose). Questions and ideas are welcome in [Discussions](https://github.com/icy-forever/Dotcue/discussions).

## Build from source

Requires Windows x64, Node.js 24 and npm 11. The first dependency install and FFmpeg download need internet access.

```sh
git clone https://github.com/icy-forever/Dotcue.git
cd Dotcue
npm ci
npm run fetch:ffmpeg
npm run build
npm start
```

Run `npm test` for the test suite and `npm run dist:win` to build the installer and ZIP into `dist/`. See [CONTRIBUTING.md](CONTRIBUTING.md) for code layout and conventions.

## Support Dotcue

Dotcue is free and open source, with no paid features now or later. If it saves you editing time, you can [sponsor it on Afdian](https://afdian.com/a/TODO-AFDIAN-ID). Sponsorships help pay for Windows code signing and testing on more monitors and devices. They are entirely voluntary, unlock nothing and do not affect issue priority. The app never asks for donations and never goes online.

## Credits and license

Created and maintained by [icy-forever](https://github.com/icy-forever), who owns product direction and acceptance testing. AI coding assistants (OpenAI Codex and the Dot cloud agent) contributed to implementation, on-device verification and release packaging. Dotcue was spun off from [FocusCast](https://github.com/icy-forever/FocusCast), where early design discussions remain.

Released under [GPL-3.0-only](LICENSE). Third-party components and their licenses are listed in [THIRD_PARTY.md](THIRD_PARTY.md).

<p align="center"><sub><strong>Every dot deserves its cue.</strong></sub></p>
