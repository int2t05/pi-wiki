---
title: Installation
description: npm、binary、source 三种安装方式详解
order: 5
---

# Installation

三种方式装 Pi，按你的场景选。

## 方式对比

```mermaid
flowchart LR
  A[装 Pi] --> B{选方式}
  B --> C[npm 全局<br/>推荐]
  B --> D[二进制脚本<br/>Linux/macOS]
  B --> E[源码构建<br/>开发贡献]
```

## npm 全局（推荐）

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

| 项 | 说明 |
|----|------|
| 包名 | `@earendil-works/pi-coding-agent` |
| 旧名 | `@mariozechner/pi-coding-agent`（已迁移，仍能用） |
| `--ignore-scripts` | 关闭依赖脚本，Pi 不需要 |
| Node 版本 | ≥ 22.19.0 |

### 用 Bun 装

```bash
bun install -g @earendil-works/pi-coding-agent
```

启动更快。

### 用 pnpm/Yarn

```bash
pnpm add -g @earendil-works/pi-coding-agent
yarn global add @earendil-works/pi-coding-agent
```

## 二进制脚本（Linux/macOS）

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

下载独立二进制，不需要 Node。

## 源码构建

```bash
git clone https://github.com/earendil-works/pi.git
cd pi
npm install --ignore-scripts
npm run build
```

构建顺序固定：

```mermaid
flowchart LR
  TUI --> TEL[telemetry]
  TEL --> AI
  AI --> AGENT[agent-core]
  AGENT --> SB[session-backends]
  SB --> PROTO[protocol]
  PROTO --> CLI_PKG[client]
  CLI_PKG --> SRV[server]
  SRV --> CA[coding-agent]
```

## 卸载

```bash
# npm 装的
npm uninstall -g @earendil-works/pi-coding-agent

# pnpm/yarn/bun
pnpm remove -g @earendil-works/pi-coding-agent
yarn global remove @earendil-works/pi-coding-agent
bun uninstall -g @earendil-works/pi-coding-agent
```

## 验证

```bash
pi --version
pi --help
```

`pi --help` 列所有 CLI flag。

## 平台注意

| 平台 | 注意 |
|------|------|
| Windows | 用 Windows Terminal + Cascadia Code 字体；多行用 `Ctrl+Enter` |
| macOS | 原生支持 |
| Linux | 原生支持 |
| Termux | 见 [Termux 文档](/platform/termux) |

## 代码示例

```jsonc
// Source: package.json（根）
{
  "scripts": {
    "build": "cd packages/tui && npm run build && cd ../telemetry && ..."
  }
}
```

## 实践项

1. [Pi 官方安装文档](https://pi.dev/docs/latest) — 官方三种安装方式。判断标准：本指南和官方是否一致。
2. [Pi 实战安装](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 在 Linux 上装 Pi 的完整过程。判断标准：实际安装可能遇到的问题。
3. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — Petronella Tech 的企业视角安装评估。判断标准：生产环境安装的最佳实践。

## 参考资料

- 源码: `package.json`（构建脚本）
- [npm 包页面](https://www.npmjs.com/package/@earendil-works/pi-coding-agent)
