---
title: pi-server
description: 远程会话服务器
order: 8
---

# pi-server

~2.3K LOC。实验性服务器包，托管 Pi 会话供远程访问。

## 职责

```mermaid
flowchart LR
  CLIENT[pi-client] -->|请求| SERVER[pi-server]
  SERVER --> SESSION1[会话1]
  SERVER --> SESSION2[会话2]
  SERVER --> SESSIONN[会话N]
```

server 管理多个会话，响应 client 的请求。

## 模块

| 文件 | 作用 |
|------|------|
| `src/index.ts` | 主服务器 |
| `src/testing/` | 测试工具 |
| `src/unix/` | Unix socket 传输 |

## 会话生命周期

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  participant SE as Session

  C->>S: 创建会话
  S->>SE: new AgentSession
  SE-->>S: ready
  S-->>C: sessionId
  C->>S: prompt(sessionId, msg)
  S->>SE: prompt
  SE-->>S: 流式事件
  S-->>C: 转发事件
  C->>S: abort
  S->>SE: abort
```

## 导出

| 路径 | 用途 |
|------|------|
| `./` | 通用服务器 |
| `./testing` | 测试工具 |
| `./unix` | Unix socket |

## 依赖

- `@earendil-works/pi-ai`
- `@earendil-works/pi-protocol`

## 实验性

server 包标记为"实验性"——API 可能变。生产用前看 `packages/server/README.md` 的最新状态。

## 代码示例

```typescript
// Source: packages/server/src/index.ts
// 服务器启动 + 会话路由
```

## 实践项

1. [Pi RPC 文档](https://pi.dev/docs/latest) — 官方 server 用法。判断标准：实验性 API 的稳定性预期。
2. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — SDK vs server 的选择。判断标准：何时嵌入 vs 何时远程。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 集成案例。判断标准：实际生产嵌入模式。

## 参考资料

- 源码: `packages/server/src/`
- 源码: `packages/coding-agent/src/server/create-harness.ts`
