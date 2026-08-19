---
title: Tools
description: 4 默认 + 3 可选工具的真实 schema 与截断策略
order: 2
---

# Tools

Pi 只给模型 7 个工具，默认开 4 个。<Term name="Agent Loop" /> 靠它们和文件系统、shell 交互。

## 工具全家福

```mermaid
flowchart LR
  subgraph 默认4个
    READ["read<br/>读文件/图片"]
    WRITE["write<br/>创建/覆盖"]
    EDIT["edit<br/>精确替换"]
    BASH["bash<br/>跑命令"]
  end
  subgraph 可选3个
    GREP["grep<br/>ripgrep 搜索"]
    FIND["find<br/>fd 文件名"]
    LS["ls<br/>列目录"]
  end
  DEFAULT["--tools 默认"] --> READ & WRITE & EDIT & BASH
  RO["--tools read,grep,find,ls"] --> READ & GREP & FIND & LS
```

## 截断常量

```typescript
// Source: packages/coding-agent/src/core/tools/truncate.ts:11-13
export const DEFAULT_MAX_LINES = 2000;
export const DEFAULT_MAX_BYTES = 50 * 1024; // 50KB
export const GREP_MAX_LINE_LENGTH = 500;
```

所有工具输出受这两个限制——**谁先到用谁**。

## bash

```typescript
// Source: packages/coding-agent/src/core/tools/bash.ts:333
description: `Execute a bash command in the current working directory.
Returns stdout and stderr. Output is truncated to last ${DEFAULT_MAX_LINES}
lines or ${DEFAULT_MAX_BYTES / 1024}KB (whichever is hit first).
If truncated, full output is saved to a temp file. Optionally provide a timeout in seconds.`
```

~290 字符。对比 Claude Code 的 bash 描述有 ~10,600 字符的安全策略。Pi 信任模型，不塞规则。

**截断策略**：用 **tail**（保留尾部）。因为命令末尾通常是错误信息或最终结果，比开头重要。

**进程**：非 Windows 上 `detached: true`（子进程能存活）；Windows 上不分离。`windowsHide: true` 隐藏窗口。

## read

```mermaid
flowchart LR
  A[read path] --> B{是图片?}
  B -->|是| C[resize 到 2000x2000] --> D[作为 attachment 发送]
  B -->|否| E[读文本] --> F{超过 2000 行/50KB?}
  F -->|是| G["截断 head<br/>提示用 offset 继续"]
  F -->|否| H[全量返回]
```

支持 jpg/png/gif/webp/bmp。非视觉模型会收到 `[Current model does not support images]` 提示。

**截断策略**：用 **head**（保留头部）。因为文件开头通常是 import/声明，比尾部重要。和 bash 相反。

## edit

```mermaid
flowchart LR
  A["edits: [{oldText, newText}]"] --> B[归一化换行为 LF]
  B --> C[精确 indexOf 匹配]
  C --> D{找到唯一?}
  D -->|是| E[替换]
  D -->|否| F["模糊匹配<br/>NFKC + 智能引号→ASCII"]
  F --> G{找到唯一?}
  G -->|是| E
  G -->|否| H[报错]
```

规则：
- 每个 `oldText` 必须**唯一**（找到多个会报错）
- 多个 edit 不能**重叠**
- 保留 BOM 和原始换行风格（`\r\n` vs `\n`）
- 返回 `details: { diff, patch, firstChangedLine }`

## write

简单粗暴：创建或覆盖。自动建父目录。用 <Term name="Mutation Queue" /> 按路径串行化，防止并发写坏。

## grep / find / ls

| 工具 | 底层 | 限制 |
|------|------|------|
| grep | <Term name="ripgrep" />（`rg`） | 100 匹配 / 50KB，每行截 500 字符 |
| find | <Term name="fd" /> | 1000 结果 |
| ls | `fs.readdir` | 500 条目 |

grep 和 find 尊重 `.gitignore`。

## content vs details

每个工具结果分两部分：

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts:361-382
export interface AgentToolResult<T> {
  content: (TextContent | ImageContent)[];  // 发给 LLM
  details: T;                                // 给 UI/日志，不发 LLM
  usage?: Usage;
  terminate?: boolean;
}
```

`content` 是模型看到的；`details` 是 UI 渲染和日志用的结构化数据。比如 edit 的 `content` 是"已替换"文本，`details` 是完整 diff。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/tools/index.ts:138-154
export function createCodingToolDefinitions() {
  return [read, bash, edit, write];
}

export function createReadOnlyToolDefinitions() {
  return [read, grep, find, ls];
}
```

## 实践项

1. [ripgrep 官方 benchmark](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md#benchmarks) — rg vs grep/ag/ack 的速度对比。判断标准：为什么 Pi 选 ripgrep 而非自己实现搜索。
2. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 工具 schema 的 token 占比。判断标准：Pi 的 4 工具极简设计 vs CC 的 10+ 工具，每 turn 省 token 的量化。
3. [Pi vs Claude Code 功能对比](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 工具能力对照表。判断标准：Pi 缺哪些 CC 内置工具，需要靠扩展补。

## 参考资料

- 源码: `packages/coding-agent/src/core/tools/bash.ts`
- 源码: `packages/coding-agent/src/core/tools/read.ts`
- 源码: `packages/coding-agent/src/core/tools/edit.ts` + `edit-diff.ts`
- 源码: `packages/coding-agent/src/core/tools/truncate.ts`
- [ripgrep 官网](https://burntsushi.net/ripgrep/)
