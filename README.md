# dsh-eye-theme

为 DeepSeek Harness Web 提供更柔和的深色背景、可调界面字重和聊天行高；浅色模式与所有状态色保持原样。

- **背景**：松烟（侧栏与会话同色）、夜航（`#212734`）、原色（内置深色）。
- **界面字重**：默认 / 稍粗 / 更粗，仅作用于正文，标题与粗体不变，代码字体不动。
- **行高**：默认、紧凑（−4px）、更紧凑（−6px），只调聊天正文行距。

![dsh-eye-theme 界面预览](./docs/preview.png)

## 安装

```sh
dsh plugin --profile web add dsh-eye-theme            # 安装
dsh plugin --profile web add dsh-eye-theme@latest     # 更新
```

装完重启 DSH Web。设置入口：**设置 → 通用 → 背景、字重与行高**。选择存在本机 `localStorage`（`dsh.eye-theme`、`dsh.eye-theme.weight`、`dsh.eye-theme.line`），不写 profile。

## 实现

宿主 `theme.overrideTokens` 按 token 覆盖深色值，浅色值原样重复官方样式表，切回浅色无改动。行高用一小段 CSS，仅命中聊天流 markdown 容器与用户气泡。卸载即恢复内置外观。

## License

[MIT](LICENSE)
