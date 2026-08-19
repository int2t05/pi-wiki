---
title: pi-agent-core
description: 通用 agent 运行时——loop、harness、session
order: 3
---

# pi-agent-core

~12.6K LOC。Pi 的 agent 内核，和编码无关的通用 <Term name="Harness" />。

## 职责

```mermaid
flowchart TB
  subgraph AC[pi-agent-core]
    LOOP[agent-loop.ts<br/>主循环]
    AGENT[agent.ts<br/>Agent 类]
    HARNESS[harness/<br/>hook + 事件]
    SESSION[session/<br/>树 + JSONL]
    TOOLS[tools/<br/>工具接口]
    COMPACT[compaction/<br/>压缩]
  end
```

## Agent Loop

```mermaid
flowchart TB
  START[runLoop] --> OUTER{有 follow-up?}
  OUTER -->|是| INNER
  OUTER -->|否| END
  subgraph INNER[内循环]
    STREAM[流式 assistant 响应] --> CHECK{有工具调用?}
    CHECK -->|是| EXEC[并行/串行执行]
    EXEC --> STREAM
    CHECK -->|否| BREAK[退出]
  end
  BREAK --> OUTER
```

## Harness Hooks

和 coding-agent 的 35 事件不同，agent-core 的 hook 更底层：

```typescript
// Source: packages/agent/src/harness/agent-harness.ts:198-209
export type HookName =
  | "before_run" | "before_resume" | "before_run_end"
  | "transform_context" | "before_request" | "before_payload"
  | "after_response" | "before_tool" | "after_tool"
  | "before_compaction" | "before_navigation";
```

## AgentLane

<Term name="AgentLane" /> 是会话里的一条对话分支：

```typescript
// Source: packages/agent/src/harness/agent-harness.ts:271-303
interface AgentLane {
  prompt(msg): Promise<RunResult>;
  skill(name, instructions?): Promise<RunResult>;
  promptFromTemplate(name, args?): Promise<RunResult>;
  compact(): Promise<void>;
  navigateTree(): Promise<...>;
  resume(): Promise<...>;
  abort(): void;
  steer(msg): void;
  followUp(msg): void;
  runToCompletion(): Promise<RunResult>;
  getModel(): string;
  setModel(model): void;
  getActiveTools(): string[];
  setActiveTools(tools): void;
  watch(listener): () => void;
}
```

## Session 内部

```mermaid
flowchart TB
  SESSION[Session] --> STORAGE[SessionStorage]
  SESSION --> VIEW[view(lane)]
  VIEW --> STATE[SessionState]
  STATE --> MUTATIONS[applyMutation]
  MUTATIONS --> ENTRIES[entries]
  MUTATIONS --> LANES[lanes]
  MUTATIONS --> FACTS[facts]
```

<Term name="seq" /> 必须连续递增，用于重建树。

## 依赖

- `@earendil-works/pi-ai`（LLM API）
- `@earendil-works/pi-telemetry`

## 代码示例

```typescript
// Source: packages/agent/src/agent-loop.ts:155-275
// runLoop 主函数

// Source: packages/agent/src/harness/session/jsonl/codec.ts
// JSONL v4 codec
```

## 实践项

1. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — Thomas Wiegold 深挖 SDK 模式。判断标准：agent-core 的编程式用法。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — AIBuilderClub 分析 harness 层 API。判断标准：agent-core 暴露给扩展的接口。
3. [Pi 官方 harness 文档](https://pi.dev/docs/latest) — 官方对 agent-core 的说明。判断标准：hook 和事件的关系。

## 参考资料

- 源码: `packages/agent/src/agent-loop.ts`
- 源码: `packages/agent/src/harness/agent-harness.ts`
- 源码: `packages/agent/src/harness/session/`
