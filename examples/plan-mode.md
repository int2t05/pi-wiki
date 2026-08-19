---
title: Plan Mode
description: 工具限制+问卷+状态持久化+widget
order: 2
---

# Plan Mode

官方示例 `examples/extensions/plan-mode/`——展示只读探索模式。

## 功能

```mermaid
flowchart LR
  A[进 plan 模式] --> B[禁用 edit/write]
  B --> C[启用 questionnaire]
  C --> D[只读探索]
  D --> E[生成计划]
  E --> F[退出 plan 模式]
  F --> G[执行计划]
```

## 实现要点

### CLI flag

```typescript
pi.registerFlag("plan", { type: "boolean", default: false });
```

`pi --plan` 启用。

### 工具限制

```typescript
pi.on("tool_call", (ctx) => {
  if (planMode && ctx.toolName === "bash") {
    // 只允许只读 bash
    if (!isReadOnly(ctx.args.command)) {
      return { block: "plan 模式只允许只读命令" };
    }
  }
});
```

### 问卷工具

```typescript
pi.registerTool({
  name: "questionnaire",
  // 让模型问用户结构化问题
});
```

### 状态持久化

```typescript
pi.on("session_start", (ctx) => {
  // 从 custom entry 恢复 plan 状态
});

pi.appendEntry("plan-mode", { todos: [...] });
```

### Widget

```typescript
ctx.ui.setWidget("plan-todos", ["[ ] 读 README", "[ ] 设计 API"]);
ctx.ui.setStatus("plan-mode", "计划中");
```

## 完整流程

```mermaid
sequenceDiagram
  User->>Pi: /plan
  Pi->>Pi: 禁用 edit/write
  Pi->>Model: plan 模式
  Model->>User: questionnaire（你想做什么？）
  User->>Model: 回答
  Model->>Pi: 探索 + 生成 Plan
  Pi->>User: 显示 plan widget
  User->>Pi: 退出 plan
  Pi->>Pi: 启用 edit/write
  Pi->>Model: 执行 plan
```

## 代码示例

```typescript
// Source: packages/coding-agent/examples/extensions/plan-mode/index.ts
// 390 行，完整实现
```

## 实践项

1. [Pi 官方示例](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions/plan-mode) — 官方 plan-mode 源码。判断标准：完整实现。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 扩展能力分析。判断标准：工具限制怎么做。
3. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — plan mode 对比。判断标准：Pi 自建 vs CC 内置。

## 参考资料

- 源码: `packages/coding-agent/examples/extensions/plan-mode/`
- 源码: `packages/coding-agent/examples/extensions/plan-mode/README.md`
