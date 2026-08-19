---
title: Models
description: 静态目录+动态刷新+models.json 三层
order: 3
---

# Models

<Term name="Model Catalog" /> 三层来源——静态生成、动态刷新、自定义。

## 三层

```mermaid
flowchart TB
  A[模型目录] --> B["1. 静态生成<br/>models.generated.ts"]
  A --> C["2. 动态刷新<br/>provider.refreshModels()"]
  A --> D["3. 自定义<br/>models.json"]
  B --> E[合并]
  C --> E
  D --> E
  E --> F[可用模型列表]
```

## 静态生成

每个 provider 有 `*.models.ts` 文件（如 `providers/anthropic.models.ts`），导出该 provider 的已知模型列表。

生成器：`npm run generate:models`，从 provider API 拉取并生成 TypeScript 文件。

## 动态刷新

```bash
pi update --models
```

provider 的 `refreshModels()` 从远程拉最新目录，存入 <Term name="Models Store" />（带 ETag/Last-Modified 缓存）。

## ModelsStore

```typescript
// Source: packages/ai/src/models-store.ts
interface ModelsStore {
  read(providerId): ModelsStoreEntry | null;
  write(providerId, entry): void;
  delete(providerId): void;
}

interface ModelsStoreEntry {
  models: readonly Model[];
  lastModified?: string;
  etag?: string;
  checkedAt?: number;
}
```

支持远程 catalog 缓存——ETag/Last-Modified 命中时返回 304 不重复下载。

## 工具能力过滤

```mermaid
flowchart LR
  A[所有模型] --> B{支持 tool_calls?}
  B -->|是| C[进可用列表]
  B -->|否| D[过滤掉]
```

GitHub Copilot 额外用 `availableModelIds` 过滤——只显示你的订阅能用的。

## Thinking Level 支持

```typescript
// Source: packages/ai/src/models.ts:900-932
function getSupportedThinkingLevels(model) {
  if (!model.reasoning) return ["off"];
  // 按 thinkingLevelMap 过滤
}

function clampThinkingLevel(model, level) {
  // 找最近的支持级别
}
```

## 成本计算

```typescript
// Source: packages/ai/src/models.ts:878-898
function calculateCost(model, usage) {
  // 每百万 token 单价
  // Anthropic 1h cache writes 2x 基础输入
}
```

## 代码示例

```typescript
// Source: packages/ai/src/models.ts:97-149
interface Provider<TApi> {
  id: string;
  name: string;
  baseUrl: string;
  auth: ProviderAuth;
  getModels(): Model[];
  refreshModels?(): Promise<Model[]>;
  filterModels?(models, credential): Model[];
  stream(model, context, options): AsyncIterable<AssistantMessageEvent>;
}
```

## 实践项

1. [Pi 官方 models 文档](https://pi.dev/docs/latest) — 官方模型目录说明。判断标准：三层来源。
2. [Pi 实战](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 配本地模型。判断标准：自定义模型实际用法。
3. [本地 AI 指南](https://insiderllm.com/guides/claude-code-vs-pi-agent-local-ai/) — 本地模型选型。判断标准：GPU 和模型的匹配。

## 参考资料

- 源码: `packages/ai/src/models.ts`
- 源码: `packages/ai/src/model-catalog.ts`
- 源码: `packages/ai/src/models-store.ts`
- 源码: `packages/ai/src/models.generated.ts`
