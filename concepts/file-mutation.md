---
title: File Mutation
description: mutation queue、BOM/换行保留、fuzzy 匹配
order: 11
---

# File Mutation

Pi 改文件时的安全机制——防止并发写坏、保留原始格式、容错匹配。

## <Term name="Mutation Queue" />

```mermaid
flowchart LR
  A[edit 文件A] --> Q[文件A 队列]
  B[edit 文件A] --> Q
  Q --> C[串行执行]
  C --> D[第一个完成]
  D --> E[第二个开始]
```

按文件路径串行化——同一文件的多个 edit 排队执行，防止并发覆盖。

```typescript
// Source: packages/coding-agent/src/core/tools/file-mutation-queue.ts
// withFileMutationQueue(path, fn)
```

## edit 精确匹配

```mermaid
flowchart LR
  A[oldText] --> B[归一化换行 LF]
  B --> C[精确 indexOf]
  C --> D{唯一?}
  D -->|是| E[替换]
  D -->|否| F[模糊匹配]
  F --> G[NFKC 归一化]
  G --> H[智能引号 → ASCII]
  G --> I[Unicode 破折号 → -]
  G --> J[特殊空格 → 空格]
  H --> K{唯一?}
  I --> K
  J --> K
  K -->|是| E
  K -->|否| L[报错]
```

## BOM 和换行

```mermaid
flowchart LR
  A[读文件] --> B[检测 BOM]
  B --> C[剥离 BOM 匹配]
  C --> D[检测换行 \\r\\n vs \\n]
  D --> E[归一化 LF 匹配]
  E --> F[替换]
  F --> G[恢复原始换行]
  G --> H[重新加 BOM]
```

Pi 保留文件的原始字节风格——Windows 的 `\r\n` 不会被改成 `\n`。

## 规则

- 每个 `oldText` 必须**唯一**（多个匹配报错）
- 多个 edit 不能**重叠**
- 替换按 offset 倒序应用（从后往前，不破坏前面的 offset）

## write 的安全

```typescript
// Source: packages/coding-agent/src/core/tools/write.ts:213-217
// 每个 await 后检查 signal.aborted
// 防止在 mutation queue 中途被 abort 导致文件损坏
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/tools/edit-diff.ts:304-366
function applyEditsToNormalizedContent(content, edits) {
  // 1. 归一化换行
  // 2. 精确 indexOf
  // 3. 模糊回退
  // 4. 验证唯一 + 不重叠
  // 5. 倒序应用
}
```

## 返回的 diff

edit 工具返回 <Term name="Unified Patch" />：

```typescript
details: {
  diff: "+++ --- @@ ...",      // unified diff
  patch: "...",                  // 完整 patch
  firstChangedLine: 42          // 第一行改动
}
```

## 实践项

1. [Pi 官方工具文档](https://pi.dev/docs/latest) — 官方 edit 工具说明。判断标准：精确匹配 vs 模糊匹配的设计。
2. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 文件操作对比。判断标准：BOM/换行保留的重要性。
3. [Unicode NFKC 规范](https://www.unicode.org/reports/tr15/) — NFKC 归一化规范。判断标准：模糊匹配的底层原理。

## 参考资料

- 源码: `packages/coding-agent/src/core/tools/edit.ts`
- 源码: `packages/coding-agent/src/core/tools/edit-diff.ts`
- 源码: `packages/coding-agent/src/core/tools/file-mutation-queue.ts`
