---
title: API Adapters
description: 10 种 API adapter 深度对比
order: 5
---

# API Adapters

<Term name="API Adapter" /> 把不同 provider 的协议翻译成 Pi 统一格式。

## 10 种 Adapter

```mermaid
flowchart LR
  A[10 Adapters] --> A1[anthropic-messages]
  A --> A2[openai-completions]
  A --> A3[openai-responses]
  A --> A4[openai-codex-responses]
  A --> A5[azure-openai-responses]
  A --> A6[google-generative-ai]
  A --> A7[google-vertex]
  A --> A8[bedrock-converse-stream]
  A --> A9[mistral-conversations]
  A --> A10[pi-messages]
```

## 对照表

| Adapter | 处理谁的 API | 特性 |
|---------|-------------|------|
| `anthropic-messages` | Claude | SSE 流、thinking、cache_control、redacted_thinking |
| `openai-completions` | 大多数兼容 | DeepSeek/zai/Together/OpenRouter/Ollama 等 |
| `openai-responses` | OpenAI 原生 | Responses API、prompt_cache_key |
| `openai-codex-responses` | OpenAI Codex | WebSocket 传输 |
| `azure-openai-responses` | Azure OpenAI | Azure 托管 |
| `google-generative-ai` | Gemini | Google SDK、隐式缓存 |
| `google-vertex` | Vertex Gemini | ADC 认证 |
| `bedrock-converse-stream` | AWS Bedrock | SigV4 认证 |
| `mistral-conversations` | Mistral | Mistral Conversations API |
| `pi-messages` | Pi 自己 | Radius 网关、POST /messages |

## 统一翻译

```mermaid
flowchart LR
  subgraph Anthropic
    A1[content_block_start] --> A2[content_block_delta]
  end
  subgraph OpenAI
    O1[choice.delta] --> O2[tool_calls]
  end
  subgraph 统一
    U1[text_delta]
    U2[thinking_delta]
    U3[toolcall_start/delta/end]
  end
  A2 --> U1
  A2 --> U2
  O2 --> U3
```

不管底层格式，适配器都翻译成统一事件流。

## stopReason 映射

| Anthropic | OpenAI | 统一 |
|-----------|--------|------|
| `end_turn` | `stop` | `stop` |
| `max_tokens` | `length` | `length` |
| `tool_use` | `tool_calls` | `toolUse` |
| `refusal` | - | `error` |

## 多 API Provider

GitHub Copilot 支持 3 种 adapter：

```mermaid
flowchart LR
  A[Copilot 登录] --> B[拿模型列表]
  B --> C{模型 api 字段}
  C -->|anthropic| D[anthropic-messages]
  C -->|openai-completions| E[openai-completions]
  C -->|openai-responses| F[openai-responses]
```

## Lazy Loading

```typescript
// api/*.lazy.ts 文件
// 延迟加载 adapter 模块，减少启动时间
lazyStream("anthropic-messages", ...)
```

## 代码示例

```typescript
// Source: packages/ai/src/api/anthropic-messages.ts
// 用 @anthropic-ai/sdk，SSE 流
// content_block → 统一事件

// Source: packages/ai/src/api/openai-completions.ts
// 用 openai SDK
// choice.delta → 统一事件
```

## 实践项

1. [Pi 官方 provider 文档](https://pi.dev/docs/latest) — 官方 adapter 说明。判断标准：每种 adapter 的 provider 列表。
2. [Anthropic Messages API](https://docs.anthropic.com/en/api/messages) — Anthropic 官方 API。判断标准：adapter 翻译的源格式。
3. [OpenAI API 参考](https://platform.openai.com/docs/api-reference) — OpenAI 官方 API。判断标准：adapter 翻译的源格式。

## 参考资料

- 源码: `packages/ai/src/api/*.ts`（10 个 adapter）
- 源码: `packages/ai/src/types.ts:17-27`（Api 类型定义）
