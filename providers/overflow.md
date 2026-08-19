---
title: Context Overflow
description: 20+ regex 检测、3 种溢出情况
order: 6
---

# Context Overflow

<Term name="Context Overflow" /> ——请求超过 <Term name="Context Window" />。Pi 能检测并处理。

## 3 种检测

```mermaid
flowchart LR
  A[检测溢出] --> B["1. 错误消息<br/>20+ regex"]
  A --> C["2. 静默溢出<br/>z.ai"]
  A --> D["3. length-stop<br/>Xiaomi MiMo"]
```

## 1. 错误消息检测

20+ 正则匹配 provider 的错误消息：

| Provider | 匹配模式 |
|----------|---------|
| Anthropic | `prompt is too long` |
| OpenAI | `exceeds the context window` |
| Google | `input token count exceeds` |
| xAI | `maximum prompt length` |
| Groq/OpenRouter/Together/Mistral/llama.cpp | 各自的错误消息 |

## 2. 静默溢出（z.ai）

```mermaid
flowchart LR
  A[z.ai 返回] --> B{stopReason}
  B -->|stop| C{input + cacheRead ><br/>contextWindow?}
  C -->|是| D[检测到静默溢出]
  C -->|否| E[正常]
```

z.ai 有时不报错，直接返回空回复——Pi 检查 token 总量判断。

## 3. length-stop（Xiaomi MiMo）

```mermaid
flowchart LR
  A[MiMo 返回] --> B{stopReason}
  B -->|length| C{output === 0?}
  C -->|是| D{input 占 99%+ 窗口?}
  D -->|是| E[检测到 length-stop 溢出]
```

MiMo 可能在没输出任何内容时就 length-stop——Pi 检查输入占比。

## 非溢出排除

```typescript
// Source: packages/ai/src/utils/overflow.ts
const NON_OVERFLOW_PATTERNS = [
  /ThrottlingException/,  // Bedrock 限流，不是溢出
  /rate.?limit/i,
  // ...
];
```

防止把限流误判为溢出。

## 检测后处理

```mermaid
flowchart LR
  A[检测到溢出] --> B[触发 compaction]
  B --> C[压缩后重试]
  C --> D{成功?}
  D -->|是| E[继续]
  D -->|否| F[报错]
```

## 可恢复的 length

```typescript
// Source: packages/ai/src/utils/overflow.ts
function isRecoverableLength(message, desiredMaxOutput) {
  // 输出低于预期但不是完全为 0
  // 可能是 context 压力导致的提前 length-stop
}
```

## 代码示例

```typescript
// Source: packages/ai/src/utils/overflow.ts
function isContextOverflow(message, contextWindow?) {
  // 3 种检测
  // 1. 20+ regex 匹配错误消息
  // 2. z.ai 静默：stop + token 超窗口
  // 3. MiMo length-stop + input 99%
}
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方 context 管理说明。判断标准：overflow 处理策略。
2. [Anthropic context window 文档](https://docs.anthropic.com/en/docs/build-with-claude/context-windows) — 官方 context 说明。判断标准：不同 provider 的限制。
3. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — context 占用量化。判断标准：Pi 的极简提示如何减少溢出风险。

## 参考资料

- 源码: `packages/ai/src/utils/overflow.ts`
- 源码: `packages/coding-agent/src/core/compaction/compaction.ts`
