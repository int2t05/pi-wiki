---
title: Compaction Format
description: 压缩条目结构
order: 7
---

# Compaction Format

<Term name="Compaction" /> 产生的摘要条目长什么样。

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

## Compaction Entry

```json
{
  "type": "compaction",
  "id": "comp-1",
  "parentId": "m5",
  "summary": "## Goal\n...",
  "firstKeptEntryId": "m6",
  "tokensBefore": 180000,
  "usage": { "input": 5000, "output": 800 },
  "details": { "fromHook": false }
}
```

| 字段 | 作用 |
|------|------|
| `summary` | 结构化摘要文本 |
| `firstKeptEntryId` | 第一个未压缩的条目 ID |
| `tokensBefore` | 压缩前 token 数 |
| `usage` | 生成摘要花的 token |
| `details.fromHook` | 是扩展生成的还是默认的 |

## 更新模式

```mermaid
flowchart LR
  A[有旧摘要?] -->|是| B["UPDATE 模式<br/>保留 + 新增 + 更新"]
  A -->|否| C["CREATE 模式<br/>从头总结"]
```

## 分支摘要格式

```markdown
The user explored a different conversation branch before returning here.

## Goal
...

## Progress
...

## Key Decisions
...

## Next Steps
...

## Read Files
- src/app.ts
- src/index.ts

## Modified Files
- src/app.ts (edited)
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/compaction/compaction.ts
const SUMMARIZATION_PROMPT = `
Summarize using this structure:
## Goal / Constraints / Progress (Done/In Progress/Blocked) / Key Decisions / Next Steps / Critical Context
`;

const UPDATE_SUMMARIZATION_PROMPT = `
Update the existing summary:
- Preserve still-relevant info
- Add new progress
- Update changed decisions
`;
```

## 实践项

1. [Pi 官方 compaction 文档](https://pi.dev/docs/latest) — 官方压缩说明。判断标准：结构化格式。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 自定义 compaction。判断标准：替换策略。
3. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 压缩对成本的影响。判断标准：何时压缩。

## 参考资料

- 源码: `packages/coding-agent/src/core/compaction/compaction.ts`
- 源码: `packages/coding-agent/src/core/compaction/branch-summarization.ts`
- 源码: `packages/coding-agent/docs/compaction.md`
