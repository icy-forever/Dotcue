<p align="center"><img src="src/shared/brand-assets/dotcue.svg" width="72" height="72" alt=""></p>

<h1 align="center">Dotcue · 落点</h1>

<p align="center"><strong>先录下操作，再决定观众该看哪里。</strong></p>

<p align="center">An offline screen recorder and editor for Windows. Reframe your recording, restyle the pointer and export to MP4 or GIF.</p>

<p align="center"><a href="https://github.com/icy-forever/Dotcue/releases/tag/v0.1.0-beta.1"><strong>下载 Windows x64 预览版</strong></a>　·　<a href="#自己构建">从源码构建</a>　·　<a href="https://github.com/icy-forever/Dotcue/issues">反馈问题</a></p>

![Dotcue 剪辑台，右侧可试用和修改指针，下方为画面、镜头、标记和点击轨道](docs/workbench.png)

录一段软件教程时，往往要放大一个按钮、剪掉等待时间，再把指针调到看得清的大小。Dotcue 把这些选择留给剪辑阶段。录制时只需操作软件，遇到想回看的地方，按一次快捷键打个标记。

## 下载与试用

当前版本为 **v0.1.0-beta.1**，面向 Windows 10 / 11 x64，界面为简体中文。发行包包含运行环境和 FFmpeg，无需安装 Node.js。

| 文件 | 用法 |
| --- | --- |
| [安装程序 · EXE](https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64-setup.exe) | 按安装向导选择目录，从开始菜单启动 |
| [免安装版 · ZIP](https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64.zip) | 完整解压，再运行文件夹中的 `Dotcue.exe`。请保留同目录的运行库和资源 |

首个预览版没有 Windows 代码签名。可用 PowerShell 的 `Get-FileHash` 将下载文件的 SHA-256 与[发布页](https://github.com/icy-forever/Dotcue/releases/tag/v0.1.0-beta.1)上的 `SHA256SUMS.txt` 对照。

### 第一次录制

1. 选择屏幕、窗口或区域，按需开启麦克风、系统声音和摄像头。先录一段不含私人信息的短片。
2. 点击录制。可拖动浮窗的握柄或时间区域，在重要操作处添加标记。
3. 停止后进入剪辑台。沿标记回到对应时刻，调整自动生成的缩放，也可以手动定焦、分割和修剪片段。
4. 在「指针」中试用外形、尺寸、颜色和点击反馈。确认画面后，导出 MP4 或 GIF。

| 默认快捷键 | 操作 |
| --- | --- |
| `Ctrl + Shift + R` | 开始或停止录制 |
| `Ctrl + Shift + P` | 暂停或继续 |
| `Ctrl + Alt + Shift + M` | 添加标记 |

### 工程与隐私

录制、剪辑和导出在本机完成。新工程默认保存在 Windows「视频」目录下的 `Dotcue\Projects`。项目文件夹可能包含原始画面、音频、摄像头素材、鼠标事件和按需开启的按键信息。**交付成片时只分享导出的文件**，不要在公开 Issue 中附上原始工程或输入日志。

从 FocusCast 迁移时，请复制完整工程目录，再通过「打开工程」选择副本。Dotcue 不会自动搬动原目录。

### 预览版已知限制

- 起播时可能出现短暂的音画偏差。混合缩放多屏、不同采集设备和驱动组合仍需更多实测。
- 若无法确认系统会排除录制浮窗，Dotcue 会收起浮窗。仍可用主窗口或快捷键结束录制。正式录制前请先回放短片，核实画面、声音和浮窗排除效果。

## 自己构建

Windows x64，建议 Node.js 24 和 npm 11。首次安装依赖和获取 FFmpeg 需要联网。

```sh
git clone https://github.com/icy-forever/Dotcue.git
cd Dotcue
npm ci
npm run fetch:ffmpeg
npm run build
npm start
```

运行 `npm test` 执行默认测试。用 `npm run dist:win` 生成安装程序和 ZIP，输出位于 `dist/`。详见[贡献指南](CONTRIBUTING.md)。

## 贡献与许可

- [icy-forever](https://github.com/icy-forever) 发起并维护项目，负责产品方向和体验验收。
- **OpenAI Codex** 作为 AI 编程助手，参与代码实现、Windows 实机验证、回归修复和发布打包。Dot 云端智能体参与工作台、录制与剪辑功能的开发。

本项目从 [FocusCast 的 Dotcue 整合版](https://github.com/icy-forever/FocusCast/commit/8881ee8a66eb63408b02bde5a373412e24e769b3) 独立发布。历史设计讨论和早期开发记录保留在原仓库。

按 [GNU GPL 第 3 版](LICENSE)（`GPL-3.0-only`）发布。第三方组件、许可和源码获取方式见 [THIRD_PARTY.md](THIRD_PARTY.md)。
