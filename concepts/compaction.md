---
title: Compaction
description: 上下文压缩阈值、结构化摘要、扩展 hook
order: 4
---

# Compaction

<Term name="Compaction" /> 是 Pi 的上下文回收机制——接近窗口上限时把旧消息总结成摘要。

## 何时触发

```mermaid
flowchart LR
  A[每轮结束] --> B{检查}
  B --> C{"contextTokens ><br/>contextWindow - 16384?"}
  B --> D{context overflow?}
  B --> E{可重试的 length 错误?}
  C -->|是| F[触发压缩]
  D -->|是| F
  E -->|是| F
  C -->|否| G[继续]
```

默认阈值：

```typescript
// Source: packages/coding-agent/src/core/compaction/compaction.ts:184-188
export const DEFAULT_COMPACTION_SETTINGS = {
  enabled: true,
  reserveTokens: 16384,    // 留 16K 余量
  keepRecentTokens: 20000  // 保留最近 20K token 不压缩
};
```

## 压缩流程

```mermaid
flowchart TB
  START[触发] --> FIND[找切点]
  FIND --> KEEP["保留最近 20K token<br/>（用户/助手/摘要消息）"]
  KEEP --> GEN[生成结构化摘要]
  GEN --> REPLACE[用摘要替换旧消息]
  REPLACE --> DONE[继续对话]
```

**切点规则**：从最新往回扫，累计到 20K token 停。切点必须是 user/assistant/summary 消息——**不能是 toolResult**（它必须紧跟 tool call）。

## 结构化摘要格式

```markdown
## Goal
用户想做什么

## Constraints
有什么限制

## Progress
### Done
已完成的

### In Progress
正在做的

### Blocked
卡住的

## Key Decisions
重要决定

## Next Steps
下一步

## Critical Context
不能忘的关键信息
```

如果已有旧摘要，用更新模式（保留 + 新增 + 更新），不是从头总结。

## 分支摘要

从 A 分支跳回 B 继续时，A 分支会产生**分支摘要**：

```mermaid
flowchart LR
  A[在分支A工作] --> B[跳回分叉点]
  B --> C[分支A 生成摘要]
  C --> D["带摘要回到分支B<br/>含 readFiles/modifiedFiles 清单"]
```

摘要点明"用户之前探索了另一个分支"。文件读写历史会跨嵌套摘要累积。

## 扩展拦截

`session_before_compact` 事件让扩展能**替换**压缩逻辑：

```mermaid
sequenceDiagram
  participant S as Session
  participant E as 扩展
  participant M as 模型
  S->>E: session_before_compact(旧消息)
  alt 扩展处理
    E->>S: 返回自定义摘要
  else 扩展不处理
    S->>M: 用默认 prompt 生成摘要
    M-->>S: 摘要
  end
```

扩展可以 `cancel`（不压缩）、返回自己的 `compaction` 结果、或放行。`fromHook` 标记区分谁产出的摘要。

这是 Claude Code 做不到的——它的 compaction 不能被替换。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/compaction/compaction.ts:287-290
function shouldCompact(contextTokens, contextWindow, settings) {
  return contextTokens > contextWindow - settings.reserveTokens;
}

// Source: agent-session.ts:2159-2191
// session_before_compact hook
if (extensions.hasHandler("session_before_compact")) {
  const result = await emit("session_before_compact", { preparation, branchEntries, ... });
  if (result?.cancel) return;
  if (result?.compaction) return result.compaction;  // 扩展的摘要
}
```

## 手动压缩

```text
/compact
/compact 保留任务目标、已改文件、待办
```

带指令的压缩比自动更可控。

## 实践项

1. [Context 工程对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 三家 harness 的 context 管理对比。判断标准：压缩策略对长会话成本的影响。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 项目展示如何替换 compaction 策略。判断标准：自定义压缩的实际场景（保留文件操作历史）。
3. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 两者的 compaction 对比。判断标准：可替换 vs 内置压缩的取舍。

## 参考资料

- 源码: `packages/coding-agent/src/core/compaction/compaction.ts`
- 源码: `packages/coding-agent/src/core/compaction/branch-summarization.ts`
- 源码: `packages/agent/src/harness/compaction/compaction.ts`（agent 层版本）
