---
title: Custom Providers
description: registerProvider、自定义 API adapter、OAuth
order: 6
---

# Custom Providers

40+ 内置 provider 不够？自己加。

## 两种添加方式

```mermaid
flowchart LR
  A[加 provider] --> B{API 协议}
  B -->|OpenAI/Anthropic/Google 兼容| C["models.json<br/>配置文件"]
  B -->|自定义协议| D["registerProvider<br/>扩展"]
```

## models.json（兼容 API）

```json
{
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "api": "openai-completions",
      "apiKey": "ollama",
      "models": [
        { "id": "qwen2.5-coder:14b" },
        { "id": "deepseek-r1:14b" }
      ]
    }
  }
}
```

文件：`~/.pi/agent/models.json`

支持 `api`：`openai-completions`、`anthropic-messages`、`google-generative-ai` 等 10 种。

## registerProvider（自定义协议）

```typescript
// ~/.pi/agent/extensions/my-provider.ts
export default function (pi) {
  pi.registerProvider({
    id: "my-internal",
    name: "Internal Gateway",
    baseUrl: "https://ai.internal.company.com",
    auth: { type: "api_key", env: "INTERNAL_AI_KEY" },
    async stream(model, context, options) {
      // 自定义 HTTP 调用
      // 返回统一事件流
    },
    getModels() {
      return [
        { id: "claude-sonnet", api: "anthropic-messages", ... },
        { id: "gpt-5", api: "openai-responses", ... }
      ];
    }
  });
}
```

## OAuth 自定义

```typescript
pi.registerProvider({
  id: "my-oauth-provider",
  auth: {
    type: "oauth",
    async load(env, store) {
      // PKCE 或 Device Code 流程
      const token = await myOAuthFlow();
      store.set("my-oauth-provider", token);
      return token;
    }
  },
  // ...
});
```

## 多 API provider

一个 provider 支持多种 <Term name="API Adapter" />：

```mermaid
flowchart LR
  A[my-provider] --> B{模型 api 字段}
  B -->|anthropic| C[anthropic-messages]
  B -->|openai| D[openai-responses]
```

GitHub Copilot 就是这么做的——三种 adapter 按模型分派。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts
registerProvider(provider: Provider): void;
registerProvider(name: string, config: ProviderConfig): void;
unregisterProvider(name: string): void;
```

## 实践项

1. [Pi 官方 provider 文档](https://pi.dev/docs/latest) — 官方自定义 provider 说明。判断标准：models.json 格式。
2. [Pi 实战](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 配 Ollama 本地 provider。判断标准：实际配置。
3. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — 企业内部 endpoint 接法。判断标准：生产场景。

## 参考资料

- 源码: `packages/ai/src/models.ts`（createProvider）
- 源码: `packages/coding-agent/examples/extensions/custom-provider-anthropic/`
- 源码: `packages/coding-agent/examples/extensions/custom-provider-gitlab-duo/`
