---
title: SDK Usage
description: SDK 编程示例
order: 7
---

# SDK Usage

用 <Term name="AgentLane" /> SDK 把 Pi 嵌进你的应用。

## 文档处理 Agent

```typescript
import {
  createAgentSession,
  ModelRuntime,
  SessionManager
} from "@earendil-works/pi-coding-agent";

async function processDocument(pdfPath: string) {
  const modelRuntime = await ModelRuntime.create();

  const { session } = await createAgentSession({
    sessionManager: SessionManager.inMemory(),
    modelRuntime,
    noTools: "builtin",          // 删掉 read/write/edit/bash
    customTools: [               // 只留你写的
      validateTool,
      emitRecordTool
    ]
  });

  // 监听结果
  let result: any;
  session.subscribe((event) => {
    if (event.type === "tool_execution_end" &&
        event.toolName === "emit_record") {
      result = event.result.details;
    }
  });

  // 发 prompt
  const markdown = await pdfToMarkdown(pdfPath);
  await session.prompt(`提取这份文档：\n\n${markdown}`);

  return result;
}
```

## 安全保证

```mermaid
flowchart LR
  A["noTools: builtin"] --> B["删掉 read/write/edit/bash"]
  B --> C["模型碰不到文件系统"]
  B --> D["模型跑不了 shell"]
  C --> E["只能调你写的工具"]
  D --> E
```

比权限对话框更强——模型物理上没有破坏能力。

## 多模型策略

```typescript
// 便宜模型做提取
session.setModel("deepseek-v4-flash");
await session.prompt("提取关键字段");

// 贵模型做验证
session.setModel("claude-opus-4-6");
session.setThinkingLevel("high");
await session.prompt("验证提取结果");
```

## 会话分支

```typescript
// 试两种提取策略
const branch1 = await session.fork();
const branch2 = await session.fork();

await branch1.prompt("用方案 A 提取");
await branch2.prompt("用方案 B 提取");

// 选更好的
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/sdk.ts
// SDK 完整导出

// Source: packages/coding-agent/examples/sdk/
// 官方 SDK 示例
```

## 实践项

1. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — Thomas Wiegold 用 SDK 做文档处理。判断标准：实际生产用法。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 用 SDK 嵌入。判断标准：嵌入式架构。
3. [Pi 官方 SDK 文档](https://pi.dev/docs/latest) — 官方 SDK 参考。判断标准：完整 API。

## 参考资料

- 源码: `packages/coding-agent/src/sdk.ts`
- 源码: `packages/coding-agent/examples/sdk/`
