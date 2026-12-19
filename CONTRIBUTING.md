# 参与 Dotcue

欢迎提交能复现的问题、测试或小范围修改。涉及工程格式或录制行为的改动，建议先在 Issue 中说明场景和兼容性。

## 报告问题

请注明 Dotcue 版本、Windows 版本、显示缩放、录制方式和复现步骤，说明期望与实际结果。音画问题请补充设备类型，以及偏差发生在起播、跳转、暂停恢复还是连续播放阶段。用合成样片代替个人录屏，隐去账号、路径和设备名。

## 代码结构

| 目录 | 职责 |
| --- | --- |
| `src/domain` | 项目模型、时间映射、运镜和指针轨迹。保持纯 TypeScript |
| `src/main` | Windows 采集、录制控制、写盘、导出和窗口安全边界 |
| `src/preload`、`src/shared` | 进程通信和共享类型 |
| `src/ui`、`src/render` | 录制台、时间轴、预览与成片渲染 |

## 验证修改

按 [README](README.md) 安装依赖后，运行以下命令。构建会执行四组类型检查。

```sh
npm test
npm run build
```

没有桌面的环境可以先执行 `npm ci --ignore-scripts`、`npm run typecheck` 和 `npm test -- src/domain src/render src/shared`。

Windows 上可在新的 PowerShell 会话中复测浮窗。测试使用合成录制源，检查显示和拖动后的采集排除、反复移动尺寸、暂停恢复、标记与保存重试。

```powershell
$env:FOCUSCAST_RECORDER_SMOKE = '1'
$env:FC_AUDIT_OVERLAY = '1'
npm test -- src/main/recording/recorder.smoke.test.ts --maxWorkers=1
```

沿用早期工程的测试变量名。默认不要设置 `FOCUSCAST_INPUT_PROBE` 或 `FOCUSCAST_AV_PROBE`。这两项会操作真实键鼠或录制音视频，需使用专门准备的测试环境。

提交 PR 时列出执行过的验证和未覆盖的硬件条件。界面改动请附可公开的截图。请勿提交本机配置、原始工程、输入记录、依赖目录、编译输出或发布二进制。
