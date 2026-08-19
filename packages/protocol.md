---
title: pi-protocol
description: 传输无关 CBOR 协议
order: 6
---

# pi-protocol

~1.2K LOC。远程会话的线协议，传输无关。

## 职责

```mermaid
flowchart LR
  A[Pi 进程 A] -->|CBOR 帧| PROTO[protocol]
  PROTO -->|CBOR 帧| B[Pi 进程 B]
```

用 <Term name="CBOR" />（二进制 JSON）而非文本 JSON，更紧凑更快。

## 为什么独立

protocol 不依赖 ai 或 agent——它只定义"消息怎么编码"，不关心"消息是什么"。这让 client 和 server 能独立演进。

## 消息类型

| 类型 | 方向 | 内容 |
|------|------|------|
| 请求 | client → server | prompt、skill、compact |
| 响应 | server → client | assistant 消息、工具结果 |
| 事件 | server → client | 流式 delta、状态变化 |
| 控制 | 双向 | abort、steer |

## 传输

protocol 本身不定义传输——可以是 stdin/stdout、Unix socket、TCP。由 client/server 选择。

## 依赖

- `typebox`（类型定义）

## 代码示例

```typescript
// Source: packages/protocol/src/index.ts
// 消息编解码 + 类型
```

## 实践项

1. [Pi RPC 文档](https://pi.dev/docs/latest) — 官方 RPC 模式说明。判断标准：protocol 的实际用法。
2. [CBOR 规范](https://cbor.io/) — CBOR 官方规范。判断标准：为什么选 CBOR 而非 JSON。
3. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — SDK 模式如何用 protocol。判断标准：嵌入式集成的协议层。

## 参考资料

- 源码: `packages/protocol/src/`
- [CBOR 官网](https://cbor.io/)
