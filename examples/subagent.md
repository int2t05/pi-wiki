---
title: Subagent
description: 多进程编排、3 模式、agent .md frontmatter
order: 3
---

# Subagent

官方示例 `examples/extensions/subagent/`——多 agent 编排。

## 3 种模式

```mermaid
flowchart LR
  A[Subagent] --> B["single<br/>一个子 agent"]
  A --> C["parallel<br/>最多 8 个，4 并发"]
  A --> D["chain<br/>顺序，{previous} 占位"]
```

## Agent 定义

`agents/scout.md`：

```yaml
---
name: scout
description: 快速代码侦察，返回压缩 context
tools: read, grep, find, ls, bash
model: claude-haiku-4-5
---
你是 scout agent。快速扫描代码库，返回：
- 相关文件
- 入口点
- 数据流
- 风险点
```

| frontmatter | 作用 |
|-------------|------|
| `name` | agent 名 |
| `description` | 用途 |
| `tools` | 逗号分隔的工具列表 |
| `model` | 用的模型（可选，默认继承） |

## 发现位置

```mermaid
flowchart LR
  A["~/.pi/agent/agents/*.md<br/>用户级，总加载"]
  B[".pi/agents/*.md<br/>项目级，需 agentScope"]
```

## 工作流 prompt

`prompts/implement.md`：

```markdown
---
description: 完整实现流程
---
1. scout 探索代码
2. {previous}
3. worker 实现
```

`{previous}` 是前一个 agent 的输出。

## 链式示例

```mermaid
sequenceDiagram
  Main->>Scout: 探索
  Scout-->>Main: 相关文件
  Main->>Worker: 实现（带 scout 输出）
  Worker-->>Main: 改动
  Main->>Reviewer: 审查
  Reviewer-->>Main: 反馈
```

## 代码示例

```typescript
// Source: packages/coding-agent/examples/extensions/subagent/index.ts
// 35K 行，完整实现

// 调用
subagent({
  action: "run",
  agent: "scout",
  input: "找所有 API 端点"
});
```

## 实践项

1. [Pi 官方示例](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions/subagent) — 官方 subagent 源码。判断标准：完整实现。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 多 agent 编排。判断标准：3 种模式的选择。
3. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 子 agent 对比。判断标准：Pi 自建 vs CC 内置 Task。

## 参考资料

- 源码: `packages/coding-agent/examples/extensions/subagent/`
- 源码: `packages/coding-agent/examples/extensions/subagent/README.md`
