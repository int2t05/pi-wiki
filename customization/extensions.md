---
title: Extensions
description: TypeScript in-process 扩展系统，35 事件 + 8 种注册方法
order: 1
---

# Extensions

<Term name="ExtensionFactory" /> 是 Pi 区别于 Claude Code 的根本——in-process TypeScript，能改 harness 本身。

## in-process vs out-of-process

```mermaid
flowchart LR
  subgraph "Claude Code（out-of-process）"
    CC_H["harness"] -->|JSON stdin/stdout| CC_HOOK["hook 脚本"]
    CC_HOOK -->|JSON| CC_H
  end
  subgraph "Pi（in-process）"
    PI_H["harness"] -->|直接调用| PI_EXT["扩展 TS 模块"]
    PI_EXT -->|完整 API| PI_H
  end
```

Claude Code 的 hook 是外部进程，靠 JSON 管道通信。Pi 的扩展是 **同一个进程里的 TypeScript 模块**，能拿到 harness 的完整 API。

## 能力对比

| 能力 | Claude Code hook | Pi 扩展 |
|------|-----------------|---------|
| 拦截工具调用 | ✓ | ✓ |
| 改工具输入/输出 | ✓ | ✓ |
| 注入 context | ✓ | ✓ |
| 注册新工具 | ✗ | ✓ |
| 加斜杠命令 | ✗ | ✓ |
| 注册 provider | ✗ | ✓ |
| 重绘 UI | ✗ | ✓ |
| 改 compaction | ✗ | ✓ |
| 加 CLI flag | ✗ | ✓ |

## 35 个事件

按生命周期分类：

```mermaid
flowchart TB
  subgraph 会话生命周期
    S1[session_start] --> S2[session_info_changed]
    S2 --> S3[session_before_compact]
    S3 --> S4[session_compact / failed]
    S4 --> S5[session_before_tree]
    S5 --> S6[session_tree]
    S6 --> S7[session_shutdown]
  end
  subgraph 每轮
    T1[before_agent_start] --> T2[turn_start]
    T2 --> T3[message_start/update/end]
    T3 --> T4[tool_call]
    T4 --> T5[tool_execution_start/end]
    T5 --> T6[tool_result]
    T6 --> T7[turn_end]
    T7 --> T8[agent_end / settled]
  end
```

完整 35 个：`project_trust`, `resources_discover`, `session_*`（10 个）, `context`, `before_provider_*`（3 个）, `agent_*`（4 个）, `turn_*`（2 个）, `message_*`（3 个）, `tool_*`（5 个）, `model_select`, `thinking_level_select`, `user_bash`, `input`。

## 8 种注册方法

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts:1214-1460
export interface ExtensionAPI {
  // 事件订阅
  on(event, handler): void;

  // 注册类
  registerTool(definition): void;           // 加工具给模型调
  registerCommand(name, options): void;     // 加斜杠命令
  registerShortcut(key, options): void;     // 加快捷键
  registerFlag(name, options): void;        // 加 CLI flag
  registerProvider(...): void;              // 加 LLM provider
  registerMessageRenderer(...): void;       // 自定义消息渲染
  registerMarkdownTransformer(...): void;   // 改 markdown 处理
  registerEntryRenderer(...): void;         // 自定义条目渲染

  // 动作类
  sendMessage(msg): void;
  setModel(model): void;
  setThinkingLevel(level): void;
  compact(options?): void;
  // ...更多
}
```

## 最小扩展：危险命令拦截

```typescript
// ~/.pi/agent/extensions/permission-gate.ts
export default function (pi) {
  pi.on("tool_call", async (ctx) => {
    if (ctx.toolName !== "bash") return;
    const cmd = ctx.args.command as string;
    if (/\brm\s+-rf\b|sudo\b|git\s+push\s+--force/.test(cmd)) {
      const ok = await ctx.ui.confirm(`危险命令：\n  ${cmd}\n确认？`);
      if (!ok) ctx.block("用户拒绝");
    }
  });
}
```

`/reload` 后立即生效。

## 注册新工具

```typescript
export default function (pi) {
  pi.registerTool({
    name: "deploy",
    description: "部署到生产",
    parameters: Type.Object({
      env: Type.String({ enum: ["staging", "prod"] })
    }),
    async execute(callId, params, signal, onUpdate, ctx) {
      const result = await ctx.exec(["deploy", params.env]);
      return {
        content: [{ type: "text", text: `部署到 ${params.env} 完成` }],
        details: { logs: result.stdout }
      };
    }
  });
}
```

模型现在能调 `deploy` 工具。Claude Code 做不到。

## 改 compaction

```typescript
pi.on("session_before_compact", async (ctx) => {
  // 自己总结，保留文件操作历史
  const summary = await mySummarize(ctx.branchEntries);
  return { compaction: { summary, firstKeptEntryId: ctx.firstKeptEntryId, ... } };
});
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts:1542
export type ExtensionFactory = (pi: ExtensionAPI) => void | Promise<void>;
```

扩展就是一个导出默认 `ExtensionFactory` 的 TS 模块。

## 实践项

1. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — AIBuilderClub 深度对比 Pi 扩展 vs Claude Code hook 的能力边界。判断标准：in-process 能做到哪些 out-of-process 做不到的事。
2. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方扩展 API 参考。判断标准：35 事件 + 8 注册方法的完整覆盖。
3. [Pi vs Claude Code 哲学分析](https://danieljohnmorris.com/writing/pi-vs-claude-code-coding-agent-landscape/) — Daniel John Morris 分析两种扩展模型的哲学差异。判断标准：配置驱动 vs 代码驱动的取舍。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/types.ts`（全部类型定义）
- 源码: `packages/coding-agent/src/core/extensions/loader.ts`（发现与加载）
- 源码: `packages/coding-agent/src/core/extensions/runner.ts`（ExtensionRunner 类）
- 示例: `packages/coding-agent/examples/extensions/`
