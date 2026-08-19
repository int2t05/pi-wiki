---
title: Session Format
description: JSONL v4 格式规范
order: 6
---

# Session Format

<Term name="JSONL" /> 格式——每行一个 JSON 对象。

## 文件结构

```mermaid
flowchart LR
  A[第一行 header] --> B[第二行 mutation]
  B --> C[第三行 mutation]
  C --> D[...]
```

## Header（v4）

```json
{
  "kind": "header",
  "version": 4,
  "id": "session-uuid",
  "createdAt": "2026-08-18T12:00:00Z",
  "cwd": "/d/my-project",
  "parentSessionId": null,
  "metadata": {}
}
```

## Mutation 类型

| kind | 作用 |
|------|------|
| `entry` | 会话条目（消息/工具结果等） |
| `record` | 车道记录（操作开始/结束） |
| `lane` | 车道变更 |
| `fact` | 事实（名字/标签） |

## Entry 类型

| type | 内容 |
|------|------|
| `message` | 用户/助手消息 |
| `model_change` | 换模型 |
| `thinking_level_change` | 换思考级别 |
| `active_tools_change` | 换工具集 |
| `compaction` | 压缩摘要 |
| `branch_summary` | 分支摘要 |
| `custom` | 扩展自定义 |

## <Term name="seq" />

每行 mutation 有 `seq` 字段，必须连续递增：

```json
{"seq":1,"kind":"entry","type":"message","parentId":null,"id":"m1","role":"user","content":"你好"}
{"seq":2,"kind":"entry","type":"message","parentId":"m1","id":"m2","role":"assistant","content":"..."}
{"seq":3,"kind":"entry","type":"message","parentId":"m2","id":"m3","role":"user","content":"继续"}
```

## 树编码

```mermaid
flowchart TB
  H[header] --> E1["seq:1 parentId:null"]
  E1 --> E2["seq:2 parentId:m1"]
  E2 --> E3["seq:3 parentId:m2"]
  E2 --> E4["seq:4 parentId:m2<br/>（分支）"]
```

`parentId` 编码树结构——同一 parent 的多个 child 就是分支。

## v3 vs v4

| | v3（coding-agent） | v4（agent-core） |
|--|-------------------|------------------|
| header | `type:"session"` | `kind:"header"` |
| 行 | 直接 entry | mutation（entry/record/lane/fact） |
| 迁移 | v1→v2→v3 | - |

打开旧文件自动迁移 v1→v2→v3。

## 代码示例

```typescript
// Source: packages/agent/src/harness/session/jsonl/codec.ts
interface JsonlV4Header {
  kind: "header";
  version: 4;
  id: string;
  createdAt: string;
  cwd: string;
  parentSessionId?: string;
  metadata?: Record<string, unknown>;
}
```

## 实践项

1. [Pi 官方 session 文档](https://pi.dev/docs/latest) — 官方会话格式。判断标准：v3 vs v4。
2. [JSON Lines 标准](https://jsonlines.org/) — JSONL 规范。判断标准：格式标准。
3. [Pi vs Claude Code](https://www.alexdunlop.com/writing/pi-vs-claude-code-which-ai-coding-agent-in-2026) — 会话格式对比。判断标准：可 grep 的优势。

## 参考资料

- 源码: `packages/agent/src/harness/session/jsonl/codec.ts`
- 源码: `packages/agent/src/harness/session/jsonl/types.ts`
- 源码: `packages/coding-agent/docs/session-format.md`
