---
title: Termux
description: Android Termux 安装与运行
order: 2
---

# Termux

Pi 能在 Android 手机上用 Termux 跑。

## 安装

```mermaid
flowchart LR
  A[装 Termux] --> B[装 Node]
  B --> C[npm 装 Pi]
  C --> D[认证]
  D --> E[跑 Pi]
```

```bash
# Termux 里
pkg install nodejs
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
pi
```

## 限制

| 项 | 说明 |
|----|------|
| <Term name="PTY" /> | Termux 支持有限，TUI 可能不完美 |
| 字体 | 需要支持 Unicode box-drawing |
| tmux | 可用 |
| 本地模型 | Ollama 不可用（无 GPU） |

## 适用场景

- 手机上快速查代码
- 远程 SSH 到主机跑 Pi
- 移动场景的轻量编码

## 代码示例

```bash
# Source: packages/coding-agent/docs/termux.md
# 官方 Termux 说明
```

## 实践项

1. [Pi 官方 Termux 文档](https://pi.dev/docs/latest) — 官方 Termux 说明。判断标准：已知限制。
2. [Termux 官网](https://termux.dev/) — Termux 特性。判断标准：Android 终端的能力边界。
3. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频里提到 Termux。判断标准：移动场景可行性。

## 参考资料

- 源码: `packages/coding-agent/docs/termux.md`
- [Termux 官网](https://termux.dev)
