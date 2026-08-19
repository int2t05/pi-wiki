---
title: SDK Mode
description: 编程式嵌入——createAgentSession
order: 5
---

# SDK Mode

把 Pi 嵌进你自己的 Node/TS 应用。in-process，最快集成方式。

## 最小示例

```typescript
import { createAgentSession, ModelRuntime, SessionManager } from "@earendil-works/pi-coding-agent";

const modelRuntime = await ModelRuntime.create();
const { session } = await createAgentSession({
  sessionManager: SessionManager.inMemory(),
  modelRuntime,
});

session.subscribe((event) => {
  if (event.type === "message_update" && event.assistantMessageEvent.type === "text_delta") {
    process.stdout.write(event.assistantMessageEvent.delta);
  }
});

await session.prompt("当前目录有哪些文件？");
```

## Session API

```mermaid
flowchart LR
  A[session] --> B[prompt]
  A --> C[steer]
  A --> D[followUp]
  A --> E[setModel]
  A --> F[setThinkingLevel]
  A --> G[compact]
  A --> H[abort]
  A --> I[dispose]
```

| 方法 | 作用 |
|------|------|
| `prompt(msg)` | 发一轮，resolve 时 agent 停了 |
| `steer(msg)` | 中途插话 |
| `followUp(msg)` | 排队等结束 |
| `setModel(m)` | 换模型 |
| `setThinkingLevel(l)` | 调思考级别 |
| `compact()` | 压缩 |
| `abort()` | 中断 |
| `dispose()` | 清理 |

## 剥掉工具（安全保证）

```typescript
const { session } = await createAgentSession({
  sessionManager: SessionManager.inMemory(),
  modelRuntime,
  noTools: "builtin",          // 删掉 read/write/edit/bash
  customTools: [mySafeTool],   // 只留你写的
});
```

模型物理上碰不到文件系统——比权限对话框更强的保证。

## SessionManager 选择

```mermaid
flowchart LR
  A[SessionManager] --> B[inMemory<br/>临时]
  A --> C[create cwd<br/>持久到磁盘]
  A --> D[open path<br/>加载已有]
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/sdk.ts
// SDK 导出

// ModelRuntime 读 ~/.pi/agent/auth.json
// SDK 程序继承 CLI 的凭证
```

## 实践项

1. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — Thomas Wiegold 深挖 SDK 做文档处理 agent。判断标准：SDK 的实际生产用法。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 用 SDK 嵌入 Pi。判断标准：嵌入式集成的架构选择。
3. [Pi 官方 SDK 文档](https://pi.dev/docs/latest) — 官方 SDK 参考。判断标准：完整 API。

## 参考资料

- 源码: `packages/coding-agent/src/sdk.ts`
- 源码: `packages/coding-agent/examples/sdk/`
