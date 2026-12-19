<p align="center"><img src="src/shared/brand-assets/dotcue.svg" width="72" height="72" alt="Dotcue"></p>

<h1 align="center">Dotcue · 落点</h1>

<p align="center"><strong>先录下操作，再决定观众该看哪里。</strong></p>

<p align="center">Windows 上的离线录屏与剪辑工具：按点击自动运镜，指针平滑又准，录制时随手打标记，导出 MP4 / GIF。</p>

<p align="center">
  <a href="https://github.com/icy-forever/Dotcue/releases"><img src="https://img.shields.io/github/v/release/icy-forever/Dotcue?include_prereleases&label=release&color=ff6838" alt="Release"></a>
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011%20x64-0078D6" alt="Windows 10 | 11 x64">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-blue" alt="GPL-3.0-only"></a>
  <img src="https://img.shields.io/badge/100%25-offline-2f3a2c" alt="100% offline">
</p>

<p align="center">
  <a href="https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64-setup.exe"><strong>下载 Windows 安装版</strong></a>　·　<a href="#与同类工具的区别">和同类工具比</a>　·　<a href="docs/ROADMAP.md">路线图</a>　·　<a href="README.en.md">English</a>
</p>

<!-- TODO(hero): 用真实工程（含音轨）重截剪辑台；之后用 Dotcue 自己录 6–8 秒前后对比动图 docs/media/hero.gif 替换本图。 -->
![Dotcue 剪辑台：左侧预览，右侧指针面板，下方为画面、镜头、标记、点击和音频轨道](docs/workbench.png)

录软件教程时，真正耗时间的是后期：推近按钮、剪掉等待、把细小的指针调到看得清。Dotcue 把这些决定都留到剪辑阶段。录制时只管操作，遇到想回看的地方按一下快捷键打标记；停止后，镜头已经按你的点击排好，指针也处理干净了，余下的只是微调。

## 为什么是 Dotcue

- **录制时打标记，剪辑时直达。** 按 `Ctrl + Alt + Shift + M` 记下关键时刻，标记会出现在时间轴上，不用回看整段素材找位置。
- **指针更顺，落点不偏。** 指针轨迹经过零延迟平滑，手抖和折线都被抹平，每次点击仍然精确落在你实际点下的位置。「落点」这个名字就来自这里。
- **一切都能重来。** 原始画面和输入事件完整保留在工程里，镜头、指针、背景、布局随时可改；「重排自动镜头」不会动你手调过的镜头。
- **完全离线。** 录制、剪辑、导出都在本机完成，不需要账号；应用内置网络策略，拦截所有对外请求。录制浮窗不会入画，打码工具可以遮住敏感信息。

## 功能一览

| 环节 | 能做什么 |
| --- | --- |
| 录制 | 屏幕、窗口或自选区域；麦克风、系统声音、摄像头；暂停与继续；全局快捷键；录制浮窗不入画 |
| 镜头 | 按点击自动排镜头；手动定焦，可选跟随或固定；多种缓动曲线；运动模糊 |
| 剪辑 | 修剪、切分、删除片段；分段变速；沿标记、点击和音频波形快速定位；撤销 / 重做；自动保存 |
| 指针 | 落针、经典箭头、圆点、取景环等外形；尺寸、颜色、平滑度；闲置隐藏；移动倾斜；点击涟漪与音效 |
| 画面 | 16:9、9:16、1:1、4:3 或原始比例；纯色、渐变、壁纸或自定义背景；摄像头画中画、全屏、分屏布局 |
| 标注 | 文字、箭头、矩形框；高斯模糊或马赛克打码；按键提示 |
| 导出 | MP4（720p–2160p，30 / 60 fps），自动启用显卡硬件编码（NVENC / QSV / AMF），不支持时回退到软件编码；GIF（10–25 fps） |

## 下载

当前版本为 **v0.1.0-beta.1**（预览版），支持 Windows 10 / 11 x64，界面为简体中文。安装包已包含运行环境和 FFmpeg。

| 文件 | 用法 |
| --- | --- |
| [安装版 · EXE](https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64-setup.exe) | 按向导安装，从开始菜单启动 |
| [免安装版 · ZIP](https://github.com/icy-forever/Dotcue/releases/download/v0.1.0-beta.1/Dotcue-0.1.0-beta.1-windows-x64.zip) | 完整解压后运行 `Dotcue.exe`，不要单独拿出 exe |

> [!NOTE]
> 预览版尚未进行代码签名，首次运行时 Windows SmartScreen 可能提示「已保护你的电脑」，点「更多信息 → 仍要运行」即可。如需核验文件，可用 `Get-FileHash` 对照发布页的 `SHA256SUMS.txt`。

## 快速上手

1. 选择屏幕、窗口或区域，按需开启麦克风、系统声音和摄像头。建议先录一段不含私人信息的短片。
2. 开始录制。遇到重要操作，按快捷键或点浮窗打标记。
3. 停止后进入剪辑台：沿标记跳到关键时刻，调整排好的镜头，修剪多余片段。
4. 在「指针」面板里调外形、大小和点击效果，满意后导出 MP4 或 GIF。

| 默认快捷键 | 操作 |
| --- | --- |
| `Ctrl + Shift + R` | 开始 / 停止录制 |
| `Ctrl + Shift + P` | 暂停 / 继续 |
| `Ctrl + Alt + Shift + M` | 添加标记 |

## 与同类工具的区别

| | Dotcue | [OpenScreen](https://github.com/getopenscreen/openscreen) | [Cap](https://github.com/CapSoftware/Cap) | Screen Studio | FocuSee |
| --- | --- | --- | --- | --- | --- |
| 平台 | Windows | Windows / macOS / Linux | macOS / Windows / Linux | 仅 macOS | Windows / macOS |
| 开源 | GPL-3.0 | MIT | 主体 AGPL-3.0 | 否 | 否 |
| 侧重 | 离线、可反复修改的教程录制 | 免费的 Screen Studio 替代品 | 录完即分享的云端链接 | 精致的产品演示 | 商业化的一站式自动剪辑 |

**怎么选：** 如果你在 Windows 上录中文教程，希望素材不离开本机、做完还能随时改镜头和指针，适合用 Dotcue。如果需要 macOS / Linux、多语言界面或自动字幕，可以先看 OpenScreen；如果主要想录完立刻发链接，Cap 更合适。

## 开放的工程文件夹

Dotcue 的工程就是一个普通文件夹，核心内容是明文，人可以读，脚本和 AI 助手也能接着改：

```text
我的教程/
├─ project.json     剪辑决定：镜头、剪切、变速、标记、标注、指针与画面样式（明文 JSON）
├─ events.jsonl     录制时的鼠标与按键事件，一行一条（明文 JSON Lines）
├─ media/           原始画面、系统声音、麦克风、摄像头素材
├─ backups/         升级工程格式前自动留存的备份
└─ thumbnail.png    工程缩略图
```

- `project.json` 带有格式版本号。旧工程打开时会先备份，再自动升级。
- 原始素材始终不被改写，所有剪辑决定都只记在 `project.json` 里，随时可以推倒重来。
- 手动编辑 `project.json` 前，请先在剪辑台中关闭该工程。面向脚本和 AI 助手的命令行工具正在设计中，见[路线图](docs/ROADMAP.md)。

## 工程与隐私

- 新工程默认保存在「视频\Dotcue\Projects」。工程文件夹里有原始画面、音频、摄像头素材、鼠标事件，以及按需开启的按键记录。
- **对外只分享导出的成片**，不要在公开 Issue 中附上原始工程或输入日志。
- 从 FocusCast 迁移的方法见[迁移说明](docs/migrating-from-focuscast.md)。

## 已知限制

- 开始播放时可能有短暂的音画不同步；混合 DPI 的多屏环境和不同采集设备的组合还需要更多实测。
- 如果无法确认系统能把录制浮窗排除在画面外，Dotcue 会收起浮窗，此时仍可用主窗口或快捷键结束录制。正式录制前请先试录回放。

遇到问题请[提交 Issue](https://github.com/icy-forever/Dotcue/issues/new/choose)，想法和用法交流欢迎发到 [Discussions](https://github.com/icy-forever/Dotcue/discussions)。

## 从源码构建

需要 Windows x64、Node.js 24 和 npm 11。首次安装依赖和获取 FFmpeg 时需要联网。

```sh
git clone https://github.com/icy-forever/Dotcue.git
cd Dotcue
npm ci
npm run fetch:ffmpeg
npm run build
npm start
```

`npm test` 运行测试，`npm run dist:win` 在 `dist/` 下生成安装包和 ZIP。代码结构和提交约定见[贡献指南](CONTRIBUTING.md)。

## 支持 Dotcue

Dotcue 免费、开源，没有付费功能，以后也不会有。如果它帮你省下了后期时间，欢迎自愿赞助，款项主要用于 **Windows 代码签名** 和 **多屏、多设备的实机测试**。

- [在爱发电支持 Dotcue](https://afdian.com/a/TODO-AFDIAN-ID)
- 给仓库点个 Star，或者把 Dotcue 推荐给录教程的朋友，同样是很大的支持。

<details>
<summary>微信赞赏</summary>
<p align="center"><img src="docs/media/wechat-reward.png" width="240" alt="Dotcue 微信赞赏码"></p>
</details>

赞助完全自愿，不解锁任何功能，也不影响 Issue 处理的先后。应用内不会出现任何赞助提示或联网请求。

## 致谢与许可

由 [icy-forever](https://github.com/icy-forever) 发起并维护，负责产品方向和体验验收。开发过程中使用了 AI 编程助手（OpenAI Codex、Dot 云端智能体），参与了代码实现、实机验证和发布打包。项目从 [FocusCast](https://github.com/icy-forever/FocusCast) 独立而来，早期的设计讨论保留在原仓库。

以 [GPL-3.0-only](LICENSE) 发布。第三方组件及其许可见 [THIRD_PARTY.md](THIRD_PARTY.md)。

<p align="center"><sub><strong>Every dot deserves its cue.</strong>　点落之处，自有镜头。</sub></p>
