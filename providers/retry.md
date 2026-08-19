---
title: Retry
description: 指数退避、可重试 vs 不可重试
order: 7
---

# Retry

<Term name="Exponential Backoff" /> 重试——区分可重试和不可重试错误。

## 两层重试

```mermaid
flowchart TB
  A[请求失败] --> B["retryAssistantCall<br/>应用层"]
  A --> C["retryProviderRequest<br/>HTTP 层"]
  B --> D{可重试?}
  C --> E{HTTP 状态?}
```

## 可重试 vs 不可重试

```mermaid
flowchart LR
  A[错误] --> B{分类}
  B -->|可重试| C["overloaded<br/>rate limit<br/>429<br/>5xx<br/>network<br/>timeout"]
  B -->|不可重试| D["insufficient_quota<br/>billing<br/>GoUsageLimitError<br/>FreeUsageLimitError"]
```

不可重试的：额度用完、账单问题——重试也没用。

## 指数退避

```typescript
// Source: packages/ai/src/utils/retry.ts
// baseDelayMs * 2^(attempt-1)
// 1次：baseDelay
// 2次：baseDelay * 2
// 3次：baseDelay * 4
```

## HTTP 层重试

```mermaid
flowchart LR
  A[HTTP 响应] --> B{状态}
  B -->|408/409/429| C[重试]
  B -->|5xx| C
  B -->|"x-should-retry: true"| C
  B -->|其他| D[不重试]
  C --> E{有 retry-after?}
  E -->|是| F[遵守]
  E -->|否| G["0.5 * 2^n 秒<br/>+ 25% 抖动<br/>上限 8s"]
```

尊重 `retry-after-ms` 和 `retry-after` header。

## Provider 级重试

```typescript
// Source: packages/ai/src/utils/provider-retry.ts
// SDK 调用时 maxRetries: 0
// Pi 自己管重试
```

OpenAI/Anthropic SDK 自带重试，Pi 设为 0 自己管——更细粒度控制。

## Abort 不重试

```typescript
// Source: packages/ai/src/utils/retry.ts
// abort 是终端的——永不重试
if (signal.aborted) return;
```

## 代码示例

```typescript
// Source: packages/ai/src/utils/retry.ts
interface RetryPolicy {
  enabled: boolean;
  maxRetries: number;
  baseDelayMs: number;
}

function isRetryableAssistantError(message) {
  // 不可重试：insufficient_quota, billing, ...
  // 可重试：overloaded, rate.?limit, 429, 5xx, network, ...
}
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方 retry 说明。判断标准：重试策略。
2. [AWS 指数退避指南](https://docs.aws.amazon.com/general/latest/gr/api-retries.html) — AWS 官方退避建议。判断标准：工业标准实践。
3. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — 企业视角的可靠性。判断标准：重试对生产的影响。

## 参考资料

- 源码: `packages/ai/src/utils/retry.ts`
- 源码: `packages/ai/src/utils/provider-retry.ts`
