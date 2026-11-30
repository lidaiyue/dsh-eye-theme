# dsh-eye-theme

Eye-comfort dark background, a 430 interface font weight, and a configurable chat line height for DeepSeek Harness Web. Light mode, and every status color, stays exactly as shipped.

![A DSH Web session](screenshots/eye-theme.png)

## 它做什么

把内置的深色底（`#151517` 带冷蓝偏色，正文对比度约 17.5:1）换成更柔和的松烟或终端那种蓝灰，并可选地调整界面字重和聊天行高。

- **背景**：松烟——侧栏与会话同色，去掉侧栏那条更暗的黑带。夜航——`#212734`，终端「Clear Dark」底色的 sRGB。也可以选「原色」保留内置深色。
- **界面字重**：默认 400、430、450、500。整界面生效；标题与粗体（500 及以上）保持原档，代码字体不动（等宽字体不是可变字重，430 会被吸到 Medium 而变粗）。
- **聊天行高**：默认、紧凑（−4px）、更紧凑（−6px）。只收行盒：字号、图标尺寸、行高另算的控件都不变，是阅读密度选择而不是缩放。
- 浅色主题与所有状态色（成功/警告/危险）不参与覆盖。

## 安装

```sh
dsh plugin --profile web add /absolute/path/to/dsh-eye-theme
```

或用 Git 直装：

```sh
dsh plugin --profile web add github:lidaiyue/dsh-eye-theme
```

改完重启 DSH Web。设置项在 **设置 → 通用 → 背景、字重与行高**，选择存在本机 `localStorage`（`dsh.eye-theme`、`dsh.eye-theme.weight`、`dsh.eye-theme.line`），不写进 profile。

## 怎么实现的

宿主 `theme.overrideTokens` 按 token 覆盖深色值，浅色值原样重复一遍官方样式表，因此切回浅色不产生任何改动。行高走一小段 CSS，选择器只命中聊天流里的 markdown 容器和用户气泡。夜航的 `#212734` 是终端底色换算后的 sRGB。卸载即恢复内置外观，不留残留。

## License

[MIT](LICENSE)
