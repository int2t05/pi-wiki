---
title: Agent Loop
description: Pi 核心循环——外循环 follow-up + 内循环工具调用
order: 1
---

# Agent Loop

<Term name="Agent Loop" /> 是 Pi 的心脏：模型说话→框架执行工具→结果喂回模型，如此反复。

## 双层循环

Pi 的 loop 不是一层，是两层：

```mermaid
flowchart TB
  START[用户发消息] --> OUTER{外循环<br/>follow-up?}
  OUTER -->|有 follow-up| INNER
  OUTER -->|无| END[会话结束]
  subgraph INNER[内循环]
    STREAM[流式生成 assistant 消息] --> CHECK{有工具调用?}
    CHECK -->|是| EXEC[并行执行工具]
    EXEC --> STREAM
    CHECK -->|否| BREAK[内循环退出]
  end
  BREAK --> OUTER
```

**外循环**处理 follow-up 消息（`Alt+Enter` 排队的那种）。**内循环**处理工具调用。

## 内循环细节

```mermaid
sequenceDiagram
  participant U as 用户
  participant L as Loop
  participant M as 模型
  participant T as 工具

  U->>L: prompt("改个 bug")
  L->>M: 流式请求
  M-->>L: text + tool_call(read bug.ts)
  L->>T: execute(read, bug.ts)
  T-->>L: 文件内容
  L->>M: 带工具结果继续流式
  M-->>L: text + tool_call(edit bug.ts)
  L->>T: execute(edit, bug.ts)
  T-->>L: diff
  L->>M: 带工具结果继续
  M-->>L: text only（无工具调用）
  L->>U: 完成
```

## 并行 vs 串行

<Term name="Tool Execution Mode" /> 默认是**并行**。

```typescript
// Source: packages/agent/src/agent-loop.ts:498-563
// 并行执行：先准备好所有调用，再 Promise.all
// 结果按原始顺序发出，不是完成顺序
```

**何时变串行**：
- `config.toolExecution === "sequential"`，或
- 批次里**任一**工具声明 `executionMode: "sequential"`

## 终止条件

内循环什么时候停？

```mermaid
flowchart LR
  A[模型回复] --> B{stopReason}
  B -->|tool_use| C[执行工具] --> D[继续循环]
  B -->|end_turn/stop| E[内循环退出]
  B -->|length| F["失败所有工具调用<br/>（参数被截断不安全）"]
```

关键：`stopReason === "length"` 时，**所有工具调用直接失败不执行**——因为参数可能被截断了，执行会出事。

还有 `terminate: true` 机制——工具结果可以声明"别再调工具了"。但只有**批次里所有结果都设 true** 才生效。

## Steering 与 Follow-up

```mermaid
flowchart LR
  A[模型工作中] --> B{用户发消息}
  B -->|Enter| C["steering<br/>当前工具完后立即送达<br/>打断剩余排队工具"]
  B -->|Alt+Enter| D["follow-up<br/>等当前轮完全结束"]
  C --> E[模型看到纠正]
  D --> F[下一轮处理]
```

`steer(msg)` 入队，当前工具跑完后立即插队。`followUp(msg)` 入队，等整轮结束才送。

## 代码示例

```typescript
// Source: packages/agent/src/agent.ts:178+
export class Agent {
  // 两个独立队列
  private steeringMessages = new PendingMessageQueue("one-at-a-time");
  private followUpMessages = new PendingMessageQueue("one-at-a-time");

  steer(msg: string) { this.steeringMessages.enqueue(msg); }
  followUp(msg: string) { this.followUpMessages.enqueue(msg); }

  abort() { this.activeRun?.abortController.abort(); }
  waitForIdle(): Promise<void> { /* agent_end 后 resolve */ }
}
```

## 实践项

1. [Agent 架构对比](https://adipod.ai/topics/ai-coding-agents-compared/) — ADI Pod 对比 Claude Code/Codex/Cursor/Pi 的 agent 架构。判断标准：不同 loop 设计（自主 vs 暂停确认）对工作流的影响。
2. [Token 成本解剖](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 单次 turn 的 token 账单。判断标准：loop 每多一轮工具调用，token 成本怎么涨。
3. [Pi 官方文档](https://pi.dev/docs/latest) — 官方对四种模式的说明。判断标准：理解 loop 在 print/rpc/sdk 模式下的变体。

## 参考资料

- 源码: `packages/agent/src/agent-loop.ts`（runLoop 主函数）
- 源码: `packages/agent/src/agent.ts`（Agent 类，队列管理）
- 源码: `packages/agent/src/harness/agent-harness.ts`（AgentLane 接口）
