---
title: Events
description: 35 个扩展事件分类
order: 7
---

# Events

<Term name="Event Bus" /> 分发 35 个生命周期事件给扩展处理器。

## 事件分类

```mermaid
flowchart TB
  subgraph 会话["会话生命周期（10个）"]
    S1[session_start]
    S2[session_info_changed]
    S3[session_before_switch]
    S4[session_before_fork]
    S5[session_before_compact]
    S6[session_compact / failed]
    S7[session_before_tree]
    S8[session_tree]
    S9[session_shutdown]
    S10[project_trust]
  end
  subgraph 每轮["每轮（8个）"]
    A1[before_agent_start]
    A2[agent_start]
    A3[turn_start]
    A4[turn_end]
    A5[agent_end]
    A6[agent_settled]
    A7[context]
    A8[input]
  end
  subgraph 消息["消息流（3个）"]
    M1[message_start]
    M2[message_update]
    M3[message_end]
  end
  subgraph 工具["工具（5个）"]
    T1[tool_call]
    T2[tool_result]
    T3[tool_execution_start]
    T4[tool_execution_update]
    T5[tool_execution_end]
  end
  subgraph 模型["模型（2个）"]
    MO1[model_select]
    MO2[thinking_level_select]
  end
  subgraph Provider["Provider（3个）"]
    P1[before_provider_request]
    P2[before_provider_headers]
    P3[after_provider_response]
  end
  subgraph 其他["其他（4个）"]
    O1[resources_discover]
    O2[user_bash]
    O3[session_compact_failed]
  end
```

## 事件能做什么

| 事件 | 能做 |
|------|------|
| `tool_call` | 拦截、block、改 input |
| `tool_result` | 改 output |
| `before_agent_start` | 注入 context、过滤历史 |
| `context` | 改写发给模型的消息 |
| `session_before_compact` | 替换压缩策略 |
| `before_provider_request` | 改 HTTP 请求 |
| `input` | 拦截改写用户消息 |
| `message_end` | 改最终消息 |

## 处理器签名

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts
type ExtensionHandler<E, R> = (event: E, ctx: ExtensionContext) =>
  Promise<R | void>;

// 例子：拦截危险 bash
pi.on("tool_call", async (ctx) => {
  if (ctx.toolName === "bash" && /rm -rf/.test(ctx.args.command)) {
    const ok = await ctx.ui.confirm("危险！");
    if (!ok) return { block: "用户拒绝" };
  }
});
```

## 订阅顺序

监听器按**订阅顺序**调用。第一个注册的最先收到事件。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/extensions/runner.ts
class ExtensionRunner {
  emit(event) { /* 按顺序调处理器 */ }
  emitToolCall(event) { /* tool_call 专用 */ }
  emitBeforeAgentStart(prompt, images, systemPrompt, options) { ... }
}
```

## 实践项

1. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — AIBuilderClub 深度对比 35 事件 vs Claude Code 的 14 hook。判断标准：in-process 事件的覆盖范围。
2. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方事件参考。判断标准：每个事件的触发时机。
3. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 扩展能力对比。判断标准：35 事件能做哪些 CC 做不到的事。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/types.ts`（35 事件定义）
- 源码: `packages/coding-agent/src/core/extensions/runner.ts`（分发逻辑）
