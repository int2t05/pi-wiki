---
title: Provider Overview
description: 40+ LLM provider、10 种 API adapter 全景
order: 1
---

# Provider Overview

Pi 的模型无关性靠 40+ <Term name="API Adapter" /> 模式实现——一个统一 API 背后是 10 种协议适配器。

## 40+ Provider 全家福

```mermaid
flowchart TB
  subgraph 订阅["订阅 OAuth"]
    A1[Anthropic Claude Pro/Max]
    A2[OpenAI ChatGPT Plus/Pro]
    A3[GitHub Copilot]
    A4[Google Gemini CLI]
    A5[OpenCode Zen/Go]
  end
  subgraph API["API Key"]
    B1[Anthropic]
    B2[OpenAI]
    B3[Google Gemini]
    B4[Azure OpenAI]
    B5[DeepSeek]
    B6[Bedrock]
    B7[Mistral]
    B8[Groq]
    B9[Cerebras]
    B10[xAI]
    B11[OpenRouter]
    B12[Hugging Face]
    B13[Fireworks]
    B14[Together]
    B15[Kimi]
    B16[MiniMax]
    B17[Xiaomi MiMo]
    B18[zai]
    B19[...]
  end
  subgraph 本地["本地"]
    C1[Ollama]
    C2[llama.cpp]
    C3[vLLM]
  end
```

## 10 种 API Adapter

<Term name="API Adapter" /> 把不同 provider 的协议翻译成 Pi 统一格式：

| Adapter | 处理谁的 API |
|---------|-------------|
| `anthropic-messages` | Claude 家族 |
| `openai-completions` | 大多数 OpenAI 兼容 provider（DeepSeek/zai/Together/OpenRouter 等） |
| `openai-responses` | OpenAI 原生 Responses API |
| `openai-codex-responses` | OpenAI Codex（WebSocket 传输） |
| `azure-openai-responses` | Azure 托管的 OpenAI |
| `google-generative-ai` | Gemini via Google SDK |
| `google-vertex` | Vertex 托管的 Gemini（ADC 认证） |
| `bedrock-converse-stream` | AWS Bedrock（SigV4 认证） |
| `mistral-conversations` | Mistral |
| `pi-messages` | Pi 自己的线协议（Radius 网关） |

## 统一消息格式

```mermaid
flowchart LR
  subgraph 输入
    U[UserMessage] --> UNIFIED
  end
  subgraph 统一格式
    UNIFIED["role/content/usage/stopReason"]
  end
  subgraph 输出
    UNIFIED --> A[AssistantMessage]
    UNIFIED --> T[ToolResultMessage]
  end
```

不管底层是 Anthropic 的 `content_block` 还是 OpenAI 的 `choice.delta`，适配器都翻译成统一事件流：

`start` → `text_delta` → `thinking_delta` → `toolcall_start` → `toolcall_delta` → `toolcall_end` → `done`

## 多 API provider

GitHub Copilot 是特例——它支持**三种** adapter（`anthropic-messages` + `openai-completions` + `openai-responses`），按模型的 `api` 字段分派：

```mermaid
flowchart LR
  A[Copilot 登录] --> B[拿 availableModelIds]
  B --> C{模型 api 字段}
  C -->|anthropic| D[anthropic-messages]
  C -->|openai-completions| E[openai-completions]
  C -->|openai-responses| F[openai-responses]
```

## 认证两条路

```mermaid
flowchart LR
  A[要登录] --> B{provider 类型}
  B -->|订阅型| C["OAuth<br/>PKCE 或 Device Code"]
  B -->|API key 型| D["环境变量<br/>或 auth.json"]
  C --> E["~/.pi/agent/auth.json"]
  D --> E
```

7 个 <Term name="OAuth Provider" />：anthropic、openai-codex、github-copilot、openrouter、kimi-coding、xai、radius。

## 模型发现三层

```mermaid
flowchart TB
  A[模型目录] --> B["静态生成<br/>models.generated.ts"]
  A --> C["动态刷新<br/>provider.refreshModels()"]
  A --> D["自定义<br/>models.json"]
  B --> E["合并"]
  C --> E
  D --> E
  E --> F["可用模型列表"]
```

`pi update --models` 强制刷新动态目录。

## 代码示例

```typescript
// Source: packages/ai/src/providers/all.ts
export function builtinProviders() {
  return [
    anthropic(),
    openai(),
    google(),
    deepseek(),
    githubCopilot(),
    // ...40+ providers
  ];
}

// Source: packages/ai/src/types.ts:17-27
export type Api =
  | "openai-completions"
  | "mistral-conversations"
  | "openai-responses"
  | "azure-openai-responses"
  | "openai-codex-responses"
  | "anthropic-messages"
  | "bedrock-converse-stream"
  | "google-generative-ai"
  | "google-vertex"
  | "pi-messages";
```

## 实践项

1. [本地 AI 指南](https://insiderllm.com/guides/claude-code-vs-pi-agent-local-ai/) — InsiderLLM 对比 Pi 和 CC 在 40+ provider 上的灵活性。判断标准：模型无关性对成本和隐私的实际影响。
2. [Pi vs Claude Code 对比](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — provider 灵活度维度打分。判断标准：单 provider 锁定 vs 40+ 自由切换。
3. [Pi 官方 provider 文档](https://pi.dev/docs/latest) — 官方 provider 列表和认证方式。判断标准：订阅 vs API key 的选择策略。

## 参考资料

- 源码: `packages/ai/src/providers/all.ts`（40+ provider 注册）
- 源码: `packages/ai/src/api/*.ts`（10 个 adapter 实现）
- 源码: `packages/ai/src/types.ts`（统一消息格式定义）
- 源码: `packages/ai/src/env-api-keys.ts`（环境变量映射）
