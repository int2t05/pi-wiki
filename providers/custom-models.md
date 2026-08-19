---
title: Custom Models
description: models.json 格式、自定义端点
order: 4
---

# Custom Models

40+ 内置 provider 不够？用 `models.json` 接任何兼容 API。

## 文件位置

```
~/.pi/agent/models.json
```

## Ollama 本地

```json
{
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "api": "openai-completions",
      "apiKey": "ollama",
      "models": [
        { "id": "qwen2.5-coder:14b" },
        { "id": "deepseek-r1:14b" },
        { "id": "llama3.1:8b" }
      ]
    }
  }
}
```

## 远程网关

```json
{
  "providers": {
    "my-gateway": {
      "baseUrl": "https://ai.internal.company.com/v1",
      "api": "openai-completions",
      "apiKey": "${INTERNAL_AI_KEY}",
      "models": [
        { "id": "claude-sonnet-4-6" },
        { "id": "gpt-5" }
      ]
    }
  }
}
```

`${INTERNAL_AI_KEY}` 从环境变量读。

## 支持的 API 类型

| api 值 | 适用 |
|--------|------|
| `openai-completions` | OpenAI 兼容（DeepSeek/zai/Ollama/vLLM） |
| `anthropic-messages` | Anthropic 兼容 |
| `google-generative-ai` | Google 兼容 |
| 其他 7 种 | 见 <Term name="API Adapter" /> |

## 多 provider

```json
{
  "providers": {
    "ollama": { ... },
    "remote-gateway": { ... }
  }
}
```

## 应用

```text
/reload
```

之后 `/model` 里出现新 provider 和模型。

```bash
pi update --models  # 强制刷新
```

## 代码示例

```typescript
// Source: packages/ai/src/models.ts:762-862
function createProvider(options: CreateProviderOptions) {
  // 合并 baseline + 动态模型
  // 按 model.api 分派 stream 调用
}
```

## 实践项

1. [Pi 官方 custom models 文档](https://pi.dev/docs/latest) — 官方 models.json 说明。判断标准：完整字段。
2. [Pi 实战](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 配 Ollama。判断标准：实际配置和选型。
3. [本地 AI 指南](https://insiderllm.com/guides/claude-code-vs-pi-agent-local-ai/) — 本地模型 + Pi 的最佳实践。判断标准：GPU/模型/Pi 组合。

## 参考资料

- 源码: `packages/ai/src/models.ts`
- 源码: `packages/coding-agent/docs/models.md`
- [Ollama 官网](https://ollama.com)
