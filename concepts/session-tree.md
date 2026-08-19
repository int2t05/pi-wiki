---
title: Session Tree
description: 树状会话结构、JSONL 格式、分支操作
order: 3
---

# Session Tree

Pi 的会话不是线性的，是**树**。这是它最被低估的特性。

## 树 vs 线性

```mermaid
flowchart TB
  subgraph 线性["Claude Code（线性）"]
    A1[消息1] --> A2[消息2] --> A3[消息3] --> A4[消息4]
  end
  subgraph 树状["Pi（树状）"]
    B1[消息1] --> B2[消息2]
    B2 --> B3[分支A 消息3]
    B2 --> B4[分支B 消息3]
    B3 --> B5[分支A 消息4]
    B4 --> B6[分支B 消息4]
  end
```

走错了？跳回分叉点试另一条。**所有分支共存于一个文件**。

## 存储格式

```mermaid
flowchart LR
  A["~/.pi/agent/sessions/"] --> B["--D-my-projects-app--/"]
  B --> C["2026-08-18T12-30-00_abc123.jsonl"]
```

目录名按工作目录编码：

```typescript
// Source: packages/coding-agent/src/core/session-manager.ts:479
const dirName = `--${cwd.replace(/^[/\\]/, "").replace(/[/\\:]/g, "-")}--`;
```

文件名 = ISO 时间戳 + UUIDv7。

## JSONL 结构

每行一个 JSON 对象，第一行是 header：

```json
{"type":"session","version":3,"id":"abc","timestamp":"...","cwd":"/d/app","parentSession":null}
```

后续行是 <Term name="Session Entry" />，每条有 `id` 和 `parentId`：

| 条目类型 | 内容 |
|----------|------|
| `message` | 用户消息或模型回复（含工具调用） |
| `thinking_level_change` | 思考级别变了 |
| `model_change` | 换模型了 |
| `compaction` | 压缩摘要 |
| `branch_summary` | 分支摘要 |
| `custom` / `custom_message` | 扩展自定义数据 |
| `label` | 书签标记 |

## 分支操作三件套

```mermaid
flowchart LR
  TREE["/tree<br/>跳回某点"] --> |产生新分支| CURRENT[当前会话内分叉]
  FORK["/fork<br/>从历史消息分叉"] --> |新文件| NEW1[新会话]
  CLONE["/clone<br/>复制当前分支"] --> |新文件| NEW2[新会话副本]
```

| 命令 | 产生 | 文件 |
|------|------|------|
| `/tree` | 当前会话内新分支 | 同文件 |
| `/fork` | 从历史 user 消息开新会话 | **新文件** |
| `/clone` | 复制当前分支 | **新文件** |

`/tree` 跳回后发新消息，自动产生新分支——`leafId` 指向新节点，旧分支保留。

## 延迟持久化

```mermaid
flowchart LR
  A[新会话] --> B[发消息]
  B --> C{有 assistant 回复?}
  C -->|否| D[只在内存]
  C -->|是| E[写 JSONL 文件]
```

文件创建**推迟到第一个 assistant 消息**——避免空会话文件堆积。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/session-manager.ts:46-51
interface SessionEntry {
  id: string;
  parentId: string | null;
  // ...entry data
}

// Source: session-manager.ts:33-39
interface SessionHeader {
  type: "session";
  version: 3;  // CURRENT_SESSION_VERSION
  id: string;
  timestamp: string;
  cwd: string;
  parentSession?: string;
}
```

## 迁移

打开旧会话时自动跑迁移：
- v1 → v2：给所有条目加 `id`/`parentId`（老格式没这些）
- v2 → v3：`hookMessage` 重命名为 `custom`

## 实践项

1. [Pi 官方会话文档](https://pi.dev/docs/latest) — 官方对会话树的说明。判断标准：理解 `/tree`、`/fork`、`/clone` 的设计意图。
2. [Pi vs Claude Code 对比](https://www.alexdunlop.com/writing/pi-vs-claude-code-which-ai-coding-agent-in-2026) — Alex Dunlop 指出会话树是"Pi 最被低估的特性"。判断标准：线性 vs 树状对工作流的实际影响。
3. [Pi Agent 概览](https://alejandro-ao.com/pi-agent-overview/) — 含 `/tree` 操作演示。判断标准：分支共存如何改变试错成本。

## 参考资料

- 源码: `packages/coding-agent/src/core/session-manager.ts`
- 源码: `packages/agent/src/harness/session/jsonl/codec.ts`（v4 格式）
- 源码: `packages/agent/src/harness/session/state.ts`（树状态管理）
