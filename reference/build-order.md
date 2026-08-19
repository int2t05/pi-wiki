---
title: Build Order
description: 构建顺序与依赖链详解
order: 8
---

# Build Order

9 个包有依赖关系，构建顺序固定。

## 构建顺序

```mermaid
flowchart LR
  TUI[1. tui] --> TEL[2. telemetry]
  TEL --> AI[3. ai]
  AI --> AGENT[4. agent-core]
  AGENT --> SB[5. session-backends/sqlite]
  SB --> PROTO[6. protocol]
  PROTO --> CLI_PKG[7. client]
  CLI_PKG --> SRV[8. server]
  SRV --> CA[9. coding-agent]
```

## 为什么这个顺序

```mermaid
flowchart BT
  TEL --> AI
  AI --> AGENT
  AGENT --> CA
  TUI --> CA
  AGENT --> SB
  PROTO --> CLI_PKG
  CLI_PKG --> SRV
  AI --> SRV
```

- **tui 先**：依赖最少，能独立验证渲染层。
- **telemetry 紧随**：底层契约，ai 依赖它。
- **ai 在 agent 前**：agent 调 ai 的 LLM API。
- **coding-agent 最后**：依赖前面所有包。

## 构建命令

```bash
# Source: package.json（根）
npm run build

# 离线构建（用已有模型数据）
npm run build:offline
```

## 检查

```bash
npm run check
# biome lint + 类型检查 + 依赖检查 + 浏览器冒烟
```

## 代码示例

```jsonc
// Source: package.json
{
  "scripts": {
    "build": "cd packages/tui && npm run build && cd ../telemetry && npm run build && cd ../ai && npm run build && cd ../agent && npm run build && cd ../session-backends/sqlite-node && npm run build && cd ../../protocol && npm run build && cd ../client && npm run build && cd ../server && npm run build && cd ../coding-agent && npm run build"
  }
}
```

## 实践项

1. [Pi 官方开发文档](https://pi.dev/docs/latest) — 官方构建说明。判断标准：构建顺序。
2. [npm workspaces 文档](https://docs.npmjs.com/cli/v7/using-npm/workspaces) — monorepo 管理。判断标准：workspace 依赖解析。
3. [Pi CONTRIBUTING.md](https://github.com/earendil-works/pi/blob/main/CONTRIBUTING.md) — 贡献指南。判断标准：开发流程。

## 参考资料

- 源码: `package.json`（根）
- 源码: `CONTRIBUTING.md`
- 源码: `packages/coding-agent/docs/development.md`
