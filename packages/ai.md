---
title: pi-ai
description: 40 provider 统一 LLM API
order: 2
---

# pi-ai

~23K LOC。把 40+ provider 的不同协议统一成一套 API。

## 职责

```mermaid
flowchart LR
  subgraph Providers
    P1[Anthropic]
    P2[OpenAI]
    P3[Google]
    P4[...40个]
  end
  subgraph Adapters
    A1[anthropic-messages]
    A2[openai-completions]
    A3[google-generative-ai]
    A4[...10个]
  end
  P1 --> A1
  P2 --> A2
  P3 --> A3
  A1 --> UNIFIED[统一消息格式]
  A2 --> UNIFIED
  A3 --> UNIFIED
  UNIFIED --> AGENT[agent-core]
```

## 目录结构

| 目录 | 作用 |
|------|------|
| `providers/` | 40+ provider 实现 + `*.models.ts` |
| `api/` | 10 个 <Term name="API Adapter" /> |
| `auth/` | OAuth（PKCE + Device Code）+ 凭证存储 |
| `utils/` | retry、overflow、headers 等 |
| `images/` | 图片生成 API |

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
  api: Api; provider: ProviderId; model: string;
  usage: Usage; stopReason: StopReason;
}
```

## 流式事件

```mermaid
flowchart LR
  A[start] --> B[text_start]
  B --> C[text_delta]
  C --> D[text_end]
  D --> E[thinking_start/delta/end]
  E --> F[toolcall_start/delta/end]
  F --> G[done]
```

不管底层是 Anthropic 的 `content_block_delta` 还是 OpenAI 的 `choice.delta`，适配器都翻译成上面这套。

## 模型发现

```mermaid
flowchart TB
  A[模型目录] --> B[静态生成 models.generated.ts]
  A --> C[动态 refreshModels]
  A --> D[自定义 models.json]
  B --> E[合并]
  C --> E
  D --> E
```

## 依赖

- `@anthropic-ai/sdk`、`@google/genai`、`@aws-sdk/client-bedrock-runtime`、`openai`
- `@earendil-works/pi-telemetry`

## 代码示例

```typescript
// Source: packages/ai/src/index.ts
// 主导出

// Source: packages/ai/src/providers/all.ts
export function builtinProviders() {
  return [anthropic(), openai(), google(), /* 40+ */];
}

// Source: packages/ai/src/env-api-keys.ts
// 每个 provider 的环境变量名
```

## 实践项

1. [本地 AI 指南](https://insiderllm.com/guides/claude-code-vs-pi-agent-local-ai/) — InsiderLLM 对比 Pi 和 CC 的 provider 灵活度。判断标准：40+ provider 对成本和隐私的影响。
2. [Pi 官方 provider 文档](https://pi.dev/docs/latest) — 官方 provider 列表。判断标准：本解析覆盖是否完整。
3. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — Petronella Tech 企业视角。判断标准：自托管 endpoint 接法。

## 参考资料

- 源码: `packages/ai/src/providers/all.ts`
- 源码: `packages/ai/src/api/*.ts`
- 源码: `packages/ai/src/auth/oauth/`
