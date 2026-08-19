---
title: Message Flow
description: 从用户输入到模型回复的完整消息流
order: 8
---

# Message Flow

一条消息从你打字到模型回复，经过哪些环节？

## 完整流程

```mermaid
sequenceDiagram
  participant U as 用户
  participant E as 编辑器
  participant L as Loop
  participant X as 扩展
  participant A as AI 适配器
  participant M as 模型

  U->>E: 打字
  E->>L: submit(msg)
  L->>X: input 事件
  X-->>L: 可改写
  L->>X: before_agent_start
  X-->>L: 注入 context
  L->>X: context 事件
  X-->>L: 可改消息
  L->>A: stream(model, context)
  A->>X: before_provider_request
  X-->>A: 可改 header
  A->>M: HTTP 请求
  M-->>A: SSE 流
  A-->>L: 统一事件流
  L->>X: message_start/update/end
  L->>U: 实时显示
  L->>X: tool_call
  X-->>L: 可拦截
  L->>U: 工具执行
```

## 消息类型

```mermaid
flowchart LR
  A[UserMessage] --> B[AssistantMessage]
  B --> C{stopReason}
  C -->|tool_use| D[ToolResultMessage]
  D --> B
  C -->|end_turn| E[结束]
```

## 统一消息格式

```typescript
// Source: packages/ai/src/types.ts:416-462
interface UserMessage {
  role: "user";
  content: string | (TextContent | ImageContent)[];
  timestamp: number;
}

interface AssistantMessage {
  role: "assistant";
  content: (TextContent | ThinkingContent | ToolCall)[];
  api: Api;
  provider: ProviderId;
  model: string;
  usage: Usage;
  stopReason: StopReason;
}

interface ToolResultMessage {
  role: "toolResult";
  toolCallId: string;
  toolName: string;
  content: (TextContent | ImageContent)[];
  isError: boolean;
}
```

## 扩展拦截点

```mermaid
flowchart TB
  A[用户输入] --> B["input 事件<br/>可改写"]
  B --> C["before_agent_start<br/>注入 context"]
  C --> D["context 事件<br/>改消息流"]
  D --> E[发模型]
  E --> F["before_provider_request<br/>改 HTTP"]
  F --> G[流式回复]
  G --> H["message_update<br/>实时"]
  H --> I["message_end<br/>可改最终"]
  I --> J{有工具调用?}
  J -->|是| K["tool_call<br/>可拦截"]
  K --> L[执行]
  L --> M["tool_result<br/>可改输出"]
  M --> E
  J -->|否| N[结束]
```

几乎每一步都能被扩展拦截和改写。

## 代码示例

```typescript
// Source: packages/agent/src/agent-loop.ts:304-381
// streamAssistantResponse
const stream = streamFunction(model, llmContext, options);
for await (const event of stream) {
  // message_start / text_delta / toolcall_start / done
  mutateContextMessages(event);
  emit("message_update", event);
}
```

## 实践项

1. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 消息流的扩展拦截点。判断标准：哪些环节值得拦截。
2. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 消息流的 token 成本。判断标准：每轮工具调用的 token 增量。
3. [Pi 官方文档](https://pi.dev/docs/latest) — 官方消息流说明。判断标准：理解 <Term name="SSE" /> 流式协议。

## 参考资料

- 源码: `packages/agent/src/agent-loop.ts`
- 源码: `packages/ai/src/types.ts`（消息类型）
- 源码: `packages/ai/src/api/*.ts`（适配器翻译）
