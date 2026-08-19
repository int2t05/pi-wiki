---
title: Context Engineering
description: 系统提示构建、context files 注入、token 预算
order: 5
---

# Context Engineering

<Term name="Context Window" /> 是稀缺资源。Pi 的极简提示设计就是为了让窗口留给你的代码。

## 上下文来源

```mermaid
flowchart TB
  subgraph 优先级从高到低
    SYS["SYSTEM.md<br/>替换默认提示"]
    DEF["默认系统提示<br/>~300-500 token"]
    APP["APPEND_SYSTEM.md<br/>追加"]
    AGENTS["AGENTS.md / CLAUDE.md<br/>项目指令"]
    SKILLS["Skills<br/>按需加载"]
    TEMPLATES["Prompt Templates<br/>展开时"]
    EXT["扩展动态注入<br/>每 turn"]
  end
```

## System Prompt 构建

```typescript
// Source: packages/coding-agent/src/core/system-prompt.ts
buildSystemPrompt({
  customPrompt,        // SYSTEM.md，替换默认
  selectedTools,       // 默认 ["read","bash","edit","write"]
  toolSnippets,        // 工具一句话描述
  promptGuidelines,    // 额外规则
  appendSystemPrompt,  // APPEND_SYSTEM.md
  cwd,
  contextFiles,        // AGENTS.md/CLAUDE.md
  skills               // <available_skills> XML
});
```

## context files 加载

```mermaid
flowchart LR
  A[启动] --> B["~/.pi/agent/AGENTS.md<br/>全局"]
  A --> C["向上遍历父目录<br/>AGENTS.md / CLAUDE.md"]
  A --> D["当前目录<br/>AGENTS.md / CLAUDE.md"]
  B --> E["拼接进 XML"]
  C --> E
  D --> E
  E --> F[注入系统提示]
```

Pi 也读 `CLAUDE.md`——现有 repo 不用改。

## token 预算

```mermaid
flowchart LR
  A["200K context window"] --> B["系统提示 ~1K"]
  A --> C["工具 schema ~1K"]
  A --> D["AGENTS.md 变量"]
  A --> E["对话历史"]
  A --> F["工具结果"]
  B --> G["剩余 ~95%<br/>给你的代码"]
```

对比 Claude Code：

| | Pi | Claude Code |
|--|----|-------------|
| 系统提示 | ~1K | ~14K |
| 工具 schema | ~1K | ~10K |
| 开局占用 | ~2K | ~24K |

## <Term name="Progressive Disclosure" />

```mermaid
flowchart LR
  A[系统提示] --> B["<available_skills><br/>列出名字和描述"]
  B --> C{模型需要?}
  C -->|否| D[不占 token]
  C -->|是| E["用 read 读 SKILL.md"]
  E --> F[加载完整内容]
```

Skill 名字常驻提示（每个 ~50 token），完整内容按需加载。

## 扩展动态注入

`before_agent_start` 事件让扩展每 turn 前注入 context：

```typescript
pi.on("before_agent_start", async (ctx) => {
  // RAG：检索文档库
  const relevant = await myRagSearch(ctx.userMessage);
  return { additionalContext: relevant };
});
```

## 代码示例

```markdown
<!-- ~/.pi/agent/AGENTS.md 示例 -->
# 全局规则
- 对话用中文，代码用英文。
- 危险命令执行前必须问我。
- 优先用专用工具而非 bash。
```

## 实践项

1. [Token 成本解剖](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 三家 harness 的 context 占比量化。判断标准：极简提示的成本优势。
2. [Pi 官方 context 文档](https://pi.dev/docs/latest) — 官方对 context 工程的说明。判断标准：SYSTEM.md / APPEND_SYSTEM.md 的用法。
3. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — DeepakNess 的 AGENTS.md 实践。判断标准：实际写法。

## 参考资料

- 源码: `packages/coding-agent/src/core/system-prompt.ts`
- 源码: `packages/coding-agent/src/core/skills.ts`
- [Agent Skills 标准](https://agentskills.io)
