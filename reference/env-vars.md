---
title: Environment Variables
description: PI_* 环境变量和 provider API key 列表
order: 2
---

# Environment Variables

所有环境变量一览。

## Pi 进程变量

| 变量 | 作用 |
|------|------|
| `PI_TELEMETRY=0` | 关闭安装遥测 |
| `VISUAL` / `EDITOR` | `Ctrl+G` 外部编辑器 |
| `PI_ALLOW_BROWSER_COOKIES=1` | 允许 pi-web-access 用浏览器 cookie |

## Provider API Keys

| Provider | 环境变量 |
|----------|---------|
| Anthropic | `ANTHROPIC_API_KEY` / `ANTHROPIC_AUTH_TOKEN` / `ANTHROPIC_OAUTH_TOKEN` |
| OpenAI | `OPENAI_API_KEY` |
| Azure OpenAI | `AZURE_OPENAI_API_KEY` + `AZURE_OPENAI_BASE_URL` + `AZURE_OPENAI_DEPLOYMENT` + `AZURE_OPENAI_API_VERSION` |
| Google Gemini | `GEMINI_API_KEY` / `GOOGLE_GEMINI_API_KEY` |
| Google Vertex | `GOOGLE_CLOUD_API_KEY` + ADC |
| DeepSeek | `DEEPSEEK_API_KEY` |
| GitHub Copilot | `COPILOT_GITHUB_TOKEN` |
| xAI | `XAI_API_KEY` |
| Groq | `GROQ_API_KEY` |
| Cerebras | `CEREBRAS_API_KEY` |
| OpenRouter | `OPENROUTER_API_KEY` |
| Vercel AI Gateway | `AI_GATEWAY_API_KEY` |
| NVIDIA | `NVIDIA_API_KEY` |
| Mistral | `MISTRAL_API_KEY` |
| MiniMax | `MINIMAX_API_KEY` |
| MiniMax CN | `MINIMAX_CN_API_KEY` |
| Moonshot AI | `MOONSHOT_API_KEY` |
| Hugging Face | `HF_TOKEN` |
| Fireworks | `FIREWORKS_API_KEY` |
| Together | `TOGETHER_API_KEY` |
| Baseten | `BASETEN_API_KEY` |
| OpenCode | `OPENCODE_API_KEY` |
| Kimi Coding | `KIMI_API_KEY` |
| Cloudflare | `CLOUDFLARE_API_KEY` |
| zai | `ZAI_API_KEY` |
| zai CN | `ZAI_CODING_CN_API_KEY` |
| Ant Ling | `ANT_LING_API_KEY` |
| Qwen Token Plan | `QWEN_TOKEN_PLAN_API_KEY` |
| Xiaomi | `XIAOMI_API_KEY` |
| Radius | `RADIUS_API_KEY` |
| AWS Bedrock | `AWS_PROFILE` / `AWS_ACCESS_KEY_ID` + `AWS_SECRET_ACCESS_KEY` / `AWS_BEARER_TOKEN_BEDROCK` |

## Session 变量（bash 工具注入）

| 变量 | 作用 |
|------|------|
| `PI_SESSION_ID` | 当前会话 ID |
| `PI_SESSION_FILE` | 会话文件路径 |
| `PI_PROVIDER` | 当前 provider |
| `PI_MODEL` | 当前模型 |
| `PI_REASONING_LEVEL` | 当前 thinking level |

## 代码示例

```typescript
// Source: packages/ai/src/env-api-keys.ts
// 完整 provider → 环境变量映射

// Source: packages/coding-agent/src/core/tools/bash.ts:164-190
// PI_* 环境变量注入到 bash 工具
```

## 实践项

1. [Pi 官方环境变量文档](https://pi.dev/docs/latest) — 官方完整列表。判断标准：本表是否完整。
2. [Anthropic API 文档](https://docs.anthropic.com/) — API key 获取。判断标准：key 格式。
3. [Pi 安全文档](https://github.com/earendil-works/pi/blob/main/SECURITY.md) — 凭证安全。判断标准：环境变量 vs auth.json。

## 参考资料

- 源码: `packages/ai/src/env-api-keys.ts`
- 源码: `packages/coding-agent/docs/environment-variables.md`
