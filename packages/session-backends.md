---
title: session-backends
description: SQLite 会话后端
order: 9
---

# session-backends

~2.4K LOC。替代 JSONL 文件的会话存储后端。

## 职责

```mermaid
flowchart LR
  A[agent-core] --> B{存储后端}
  B --> C["默认：JSONL 文件"]
  B --> D["sqlite-node：SQLite 数据库"]
```

默认 Pi 把会话存成 JSONL 文件。这个包提供 SQLite 替代——适合大量会话、需要查询的场景。

## sqlite-node

| 项 | 说明 |
|----|------|
| 路径 | `packages/session-backends/sqlite-node/` |
| 引擎 | Node 原生 `node:sqlite` |
| 表结构 | 和 <Term name="JSONL" /> 条目对应 |

## 为什么要后端

```mermaid
flowchart LR
  A[JSONL 文件] --> B["优点：简单、可 grep"]
  A --> C["缺点：大量会话慢、无查询"]
  D[SQLite] --> E["优点：查询快、事务安全"]
  D --> F["缺点：需维护、不透明"]
```

## 接口

实现 `SessionStorage<TMetadata>` 接口——和 JSONL 后端同一接口，agent-core 不用改。

## 依赖

- `@earendil-works/pi-ai`
- `@earendil-works/pi-agent-core`

## 代码示例

```typescript
// Source: packages/session-backends/sqlite-node/src/index.ts
// SQLite 会话存储实现
```

## 实践项

1. [Pi 会话格式文档](https://pi.dev/docs/latest) — 官方会话存储说明。判断标准：JSONL vs SQLite 的选择。
2. [Pi vs Claude Code](https://www.alexdunlop.com/writing/pi-vs-claude-code-which-ai-coding-agent-in-2026) — 会话存储对比。判断标准：可 grep 的 JSONL 优势。
3. [SQLite 官网](https://www.sqlite.org/) — SQLite 特性。判断标准：何时需要关系型存储。

## 参考资料

- 源码: `packages/session-backends/sqlite-node/src/`
- 源码: `packages/agent/src/harness/session/jsonl/`（JSONL 后端对比）
