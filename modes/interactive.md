---
title: Interactive Mode
description: 全屏 TUI——编辑器、消息列表、footer
order: 1
---

# Interactive Mode

默认模式。完整 TUI 体验。

## 界面结构

```mermaid
flowchart TB
  A["Startup Header<br/>快捷键/AGENTS.md/templates/skills"]
  B["Messages<br/>用户消息/assistant 回复/tool 调用"]
  C["Editor<br/>你打字的地方<br/>边框色 = thinking level"]
  D["Footer<br/>cwd/session/tokens/cost/model"]
  A --> B --> C --> D
```

## 编辑器特性

| 特性 | 怎么用 |
|------|--------|
| 文件引用 | `@` 模糊搜索 |
| 路径补全 | `Tab` |
| 多行 | `Ctrl+Enter`（Windows） |
| 外部编辑器 | `Ctrl+G` |
| 粘贴图片 | `Alt+V`（Windows） |
| 跑命令 | `!cmd`（进 context）/ `!!cmd`（不进） |

## 边框颜色

```mermaid
flowchart LR
  A[Editor 边框] --> B{thinking level}
  B -->|minimal| C[灰]
  B -->|low| D[蓝]
  B -->|medium| E[黄]
  B -->|high| F[红/橙]
```

`Shift+Tab` 循环切换。

## steering 与 follow-up

```mermaid
flowchart LR
  A[模型工作中] --> B{用户发消息}
  B -->|Enter| C["steering<br/>当前工具完后送达<br/>打断剩余"]
  B -->|Alt+Enter| D["follow-up<br/>等当前轮结束"]
```

## 工具输出过滤

`Ctrl+O` 循环 5 种：

1. default — 全显示
2. no-tools — 折叠工具调用
3. user-only — 只显示你的消息
4. labeled-only — 只显示书签
5. all — 全显示

## 启动 header

```
Pi v0.67.x | cwd: /d/my-project
Loaded: ~/.pi/agent/AGENTS.md, ./AGENTS.md
Templates: review, commit, debug
Skills: code-review, explain
Extensions: permission-gate, welcome
```

显示加载了什么，方便排查。

## 代码示例

```typescript
// Source: packages/coding-agent/src/modes/interactive/interactive-mode.ts
// 主交互模式入口

// 40+ UI 组件在 components/
```

## 实践项

1. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频展示 TUI。判断标准：交互体验的视觉化。
2. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — 实际 TUI 用法。判断标准：日常工作流的操作习惯。
3. [Pi vs Claude Code](https://www.alexdunlop.com/writing/pi-vs-claude-code-which-ai-coding-agent-in-2026) — TUI vs IDE 对比。判断标准：终端原生的取舍。

## 参考资料

- 源码: `packages/coding-agent/src/modes/interactive/`
- 源码: `packages/tui/src/`
