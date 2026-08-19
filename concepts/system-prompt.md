---
title: System Prompt
description: buildSystemPrompt 流程、contextFiles XML、Skills 列表
order: 6
---

# System Prompt

Pi 的系统提示只有 300-500 <Term name="Token" />——极简是设计核心。

## 构建流程

```mermaid
flowchart TB
  A[buildSystemPrompt] --> B{customPrompt?}
  B -->|是| C[用 customPrompt 替换]
  B -->|否| D[用默认提示]
  C --> E[追加 appendSystemPrompt]
  D --> E
  E --> F[加 contextFiles<br/>AGENTS.md/CLAUDE.md]
  F --> G[加 skills XML]
  G --> H[加 cwd]
  H --> I[最终提示]
```

## 默认提示结构

```markdown
# 身份
Pi 是一个编码 agent...

# Available tools
- read: 读文件
- write: 创建/覆盖
- edit: 精确替换
- bash: 跑命令

# Guidelines
- 改代码前先读
- ...

# Pi documentation
README: ...
docs: ...

<project_context>
<!-- AGENTS.md 内容 -->
</project_context>

<available_skills>
<skill name="code-review">...</skill>
</available_skills>

Current working directory: /d/my-project
```

## contextFiles XML 包裹

```mermaid
flowchart LR
  A[AGENTS.md 内容] --> B["<project_instructions path='AGENTS.md'>"]
  B --> C[内容]
  C --> D["</project_instructions>"]
```

用 XML 标签包裹，让模型能区分多个文件。

## SYSTEM.md vs APPEND_SYSTEM.md

| 文件 | 作用 | 风险 |
|------|------|------|
| `SYSTEM.md` | **替换**默认提示 | 高，可能让模型行为变怪 |
| `APPEND_SYSTEM.md` | **追加**到默认提示后 | 低，只加规则 |

`APPEND_SYSTEM.md` 适合放铁律：

```markdown
- 不硬编码 secret。
- 删库前必须问我。
- 生产部署命令前必须问我。
```

## Skills 列表

<Term name="Skill" /> 用 <Term name="Progressive Disclosure" />：

```xml
<available_skills>
<skill name="code-review">
<description>严格代码审查</description>
<location>.pi/skills/code-review/SKILL.md</location>
</skill>
</available_skills>
```

模型看到列表，需要时用 `read` 读 `<location>` 指向的文件。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/system-prompt.ts
export interface BuildSystemPromptOptions {
  customPrompt?: string;         // SYSTEM.md
  selectedTools?: string[];
  toolSnippets?: Record<string, string>;
  promptGuidelines?: string[];
  appendSystemPrompt?: string;   // APPEND_SYSTEM.md
  cwd: string;
  contextFiles?: Array<{ path: string; content: string }>;
  skills?: Skill[];
}
```

## 实践项

1. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 系统提示 token 占比量化。判断标准：Pi 的 300-500 vs CC 的 14000。
2. [Pi 官方文档](https://pi.dev/docs/latest) — SYSTEM.md / APPEND_SYSTEM.md 用法。判断标准：何时替换 vs 追加。
3. [Agent Skills 标准](https://agentskills.io) — skills XML 格式规范。判断标准：Pi 的实现是否符合标准。

## 参考资料

- 源码: `packages/coding-agent/src/core/system-prompt.ts`
- 源码: `packages/coding-agent/src/core/skills.ts`
