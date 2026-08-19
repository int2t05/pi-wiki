---
title: Custom Compaction
description: 自定义压缩逻辑
order: 6
---

# Custom Compaction

用 `session_before_compact` 事件替换默认压缩策略。

## 为什么自定义

默认压缩用通用摘要 prompt。自定义能：

- 保留所有文件操作历史
- 保留所有工具失败数据
- 用便宜模型做总结
- 特定格式（如保留代码块）

## 实现

```typescript
// ~/.pi/agent/extensions/my-compaction.ts
export default function (pi) {
  pi.on("session_before_compact", async (ctx) => {
    const { branchEntries, customInstructions } = ctx;

    // 1. 提取文件操作历史
    const fileOps = branchEntries
      .filter(e => e.type === "message" && e.toolCalls)
      .flatMap(e => e.toolCalls
        .filter(tc => ["read", "write", "edit"].includes(tc.name))
        .map(tc => ({ tool: tc.name, path: tc.args.path }))
      );

    // 2. 提取工具失败
    const failures = branchEntries
      .filter(e => e.type === "toolResult" && e.isError)
      .map(e => ({ tool: e.toolName, error: e.content }));

    // 3. 用便宜模型总结
    const summary = await cheapModel.summarize({
      goal: customInstructions,
      fileOps,
      failures,
      recentMessages: branchEntries.slice(-10)
    });

    // 4. 返回自定义压缩结果
    return {
      compaction: {
        summary: summary.text,
        firstKeptEntryId: ctx.firstKeptEntryId,
        tokensBefore: ctx.tokensBefore,
        usage: summary.usage,
        details: {
          fromHook: true,
          fileOpsPreserved: fileOps.length,
          failuresPreserved: failures.length
        }
      }
    };
  });
}
```

## 流程

```mermaid
sequenceDiagram
  S->>E: session_before_compact
  E->>E: 提取文件操作
  E->>E: 提取失败
  E->>M: 便宜模型总结
  M-->>E: 摘要
  E->>S: 返回 compaction
  S->>S: 用自定义摘要
```

## OpenClaw 案例

OpenClaw 项目（参考文章里提到）就是这么做的——替换 compaction 为多阶段 pipeline，保留文件操作历史和工具失败数据。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/agent-session.ts:2159-2191
// session_before_compact hook 实现
if (extensions.hasHandler("session_before_compact")) {
  const result = await emit("session_before_compact", { ... });
  if (result?.cancel) return;
  if (result?.compaction) {
    result.compaction.details.fromHook = true;
    return result.compaction;
  }
}
```

## 实践项

1. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 替换 compaction 的案例。判断标准：实际生产用法。
2. [Pi 官方 compaction 文档](https://pi.dev/docs/latest) — 官方压缩说明。判断标准：默认策略。
3. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — compaction 对比。判断标准：可替换 vs 内置。

## 参考资料

- 源码: `packages/coding-agent/src/core/compaction/compaction.ts`
- 源码: `packages/coding-agent/src/core/agent-session.ts`（hook 调用）
