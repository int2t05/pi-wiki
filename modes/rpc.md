---
title: RPC Mode
description: JSON over stdin/stdout，非 Node 程序集成
order: 3
---

# RPC Mode

`pi --mode rpc`。让非 Node 程序（Go/Python/Rust）驱动 Pi。

## 协议

```mermaid
sequenceDiagram
  participant App as 你的应用
  participant Pi as pi --mode rpc

  App->>Pi: stdin: {"method":"prompt","params":{"msg":"..."}}
  Pi-->>App: stdout: {"event":"message_start"}
  Pi-->>App: stdout: {"event":"text_delta","delta":"..."}
  Pi-->>App: stdout: {"event":"done"}
```

LF 分隔的 JSONL——每行一个 JSON 对象。

## 用法

```bash
pi --mode rpc
```

之后从 stdin 读 JSON 请求，往 stdout 写 JSON 事件。

## 典型场景

```mermaid
flowchart LR
  A[Go 应用] -->|stdin| PI[pi --mode rpc]
  PI -->|stdout| A
  A --> B[业务逻辑]
```

- VSCode 扩展用 RPC 桥接 Pi
- 自建 GUI 客户端
- CI 系统集成

## 和 SDK 的区别

| | RPC | SDK |
|--|-----|-----|
| 语言 | 任意 | Node/TS |
| 进程 | 独立 | 同进程 |
| 通信 | stdin/stdout | 直接调用 |
| 性能 | 序列化开销 | 最快 |

## 代码示例

```typescript
// Source: packages/coding-agent/src/modes/rpc/rpc-mode.ts
// RPC 模式入口

// Source: packages/coding-agent/src/modes/rpc/rpc-types.ts
// 消息类型定义
```

## 实践项

1. [Pi 官方 RPC 文档](https://pi.dev/docs/latest) — 官方 RPC 协议说明。判断标准：消息格式。
2. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — SDK vs RPC 选择。判断标准：何时用哪种。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 用 RPC 集成。判断标准：实际生产集成案例。

## 参考资料

- 源码: `packages/coding-agent/src/modes/rpc/`
- 源码: `packages/coding-agent/src/rpc-entry.ts`
