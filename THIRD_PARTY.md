# Third-party software

Dotcue is distributed under [GPL-3.0-only](LICENSE). The Windows packages include third-party components with their own licenses. See `resources/licenses` and `resources/ffmpeg` in the installed application.

## FFmpeg

Dotcue invokes the unmodified FFmpeg and ffprobe programs as separate processes. Both come from the [Gyan 9.1 essentials Windows build](https://github.com/GyanD/codexffmpeg/releases/tag/9.1), distributed under GPLv3. Copyright the FFmpeg developers and contributors.

- [Corresponding FFmpeg source at 74e4393595](https://github.com/FFmpeg/FFmpeg/tree/74e4393595cf2b5857f0da925c4e0dd74ea306e5) and [downloadable source archive](https://codeload.github.com/FFmpeg/FFmpeg/tar.gz/74e4393595cf2b5857f0da925c4e0dd74ea306e5).
- [Upstream build information and external libraries](https://www.gyan.dev/ffmpeg/builds/#libraries) and [FFmpeg build and library documentation](https://ffmpeg.org/general.html).
- The pinned binary archive and its SHA-256 are recorded in [scripts/fetch-ffmpeg.mjs](scripts/fetch-ffmpeg.mjs). The release includes the license, upstream archive metadata and actual compiler configuration in `resources/licenses/ffmpeg-build.txt`.
- To substitute a compatible Windows build, replace both programs under `resources/ffmpeg`. Screen and window recording require the capture filters used by the project.

## Global input and native bindings

- [uiohook-napi 1.5.5](https://github.com/SnosMe/uiohook-napi) is licensed under MIT. Its native module includes libUIOHook, copyright Alexander Barker and contributors, under [LGPL-3.0-or-later](licenses/LGPL-3.0.txt). The [exact npm archive](https://registry.npmjs.org/uiohook-napi/-/uiohook-napi-1.5.5.tgz) includes the corresponding Windows C sources and `binding.gyp`. The module can be rebuilt with node-gyp and replaced under `resources/app.asar.unpacked/node_modules/uiohook-napi/prebuilds/win32-x64`.
- [Koffi](https://github.com/Koromix/koffi) and its platform binary provide Win32 access under MIT.

## Runtime and UI

[Electron](https://github.com/electron/electron), [React, React DOM and Scheduler](https://github.com/facebook/react), [Zod](https://github.com/colinhacks/zod), [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) and [node-gyp-build](https://github.com/prebuild/node-gyp-build) are included under their respective MIT licenses. The package includes their notices, Electron's license and Chromium's `LICENSES.chromium.html`. Exact dependency versions and integrity metadata are in [package-lock.json](package-lock.json).
