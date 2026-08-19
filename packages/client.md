---
title: pi-client
description: 远程会话客户端
order: 7
---

# pi-client

~1.2K LOC。连接远程 Pi 服务器，发请求收响应。

## 职责

```mermaid
flowchart LR
  APP[你的应用] --> CLIENT[pi-client]
  CLIENT -->|CBOR 帧| SERVER[pi-server]
```

client 是 Pi 的远程访问层。你的应用用 client 连一个跑在别处的 Pi server。

## 模块

| 文件 | 作用 |
|------|------|
| `src/index.ts` | 主客户端 |
| `src/remote-session.ts` | 远程会话管理 |
| `src/transcript.ts` | 会话记录 |

## 传输选择

```mermaid
flowchart LR
  A[client] --> B{传输}
  B --> C["./<br/>通用"]
  B --> D["./unix<br/>Unix socket"]
```

## 导出

| 路径 | 用途 |
|------|------|
| `./` | 通用客户端 |
| `./unix` | Unix socket 专用 |

## 依赖

- `@earendil-works/pi-protocol`

## 代码示例

```typescript
// Source: packages/client/src/index.ts
// 连接 + 请求分发
```

## 实践项

1. [Pi RPC 文档](https://pi.dev/docs/latest) — 官方 RPC 客户端用法。判断标准：远程会话的典型场景。
2. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — SDK 嵌入式用法。判断标准：何时用 client 而非 SDK。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 用 SDK + client 的案例。判断标准：实际嵌入式集成。

## 参考资料

- 源码: `packages/client/src/`
- 源码: `packages/coding-agent/src/client/`（coding-agent 的客户端层）
