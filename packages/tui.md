---
title: pi-tui
description: 终端 UI 库——差分渲染、组件树、Overlay
order: 4
---

# pi-tui

~16.7K LOC。Pi 的终端 UI 框架，独立于 agent 逻辑。

## 职责

```mermaid
flowchart TB
  subgraph TUI[pi-tui]
    RENDER[tui.ts<br/>差分渲染]
    LAYOUT[layout.ts<br/>布局引擎]
    INPUT[keys.ts<br/>输入处理]
    EDITOR[editor-component.ts<br/>编辑器]
    COMP[components/<br/>UI 组件]
  end
```

## 核心特性

### 差分渲染

不是每帧重画整个屏幕，只画变化的部分。这让 Pi 在高频率更新（流式输出、工具调用）时仍然流畅。

### 组件树

```mermaid
flowchart TB
  ROOT[Root] --> BOX[Box]
  BOX --> STACK[Stack]
  STACK --> MSG[消息列表]
  STACK --> EDITOR[编辑器]
  STACK --> FOOTER[Footer]
```

组件：`Box`、`Stack`（H/V）、`Text`、`TruncatedText`、`Markdown`、`ScrollView`、`SelectList`、`TreeSelector`、`Image`、`Loader`。

### <Term name="Overlay" />

全屏覆盖组件，独占键盘焦点。Doom 扩展就是用这个在 TUI 里跑 35 FPS 游戏。

## 编辑器

| 特性 | 实现 |
|------|------|
| 模糊搜索 | `fuzzy.ts` |
| 单词导航 | `word-navigation.ts` |
| 剪贴环 | `kill-ring.ts` |
| 撤销栈 | `undo-stack.ts` |
| 自动补全 | `autocomplete.ts` |
| 搜索 | `alt-screen-search.ts` |

## 原生模块

| 平台 | 路径 | 作用 |
|------|------|------|
| macOS | `native/darwin/` | C 原生，剪贴板/颜色 |
| Windows | `native/win32/` | C 原生 + build.mjs |

## 依赖

- `get-east-asian-width`（CJK 字符宽度）
- `marked`（Markdown 渲染）

## 代码示例

```typescript
// Source: packages/tui/src/tui.ts
// 主渲染循环

// Source: packages/tui/src/layout.ts
// 布局引擎
```

## 实践项

1. [Pi TUI 设计计划](https://github.com/earendil-works/pi/blob/main/tui-plan.md) — 仓库里的 `tui-plan.md`（36KB）是 TUI 设计文档。判断标准：渲染架构的设计意图。
2. [Pi vs Claude Code 对比](https://www.alexdunlop.com/writing/pi-vs-claude-code-which-ai-coding-agent-in-2026) — Alex Dunlop 对 TUI 体验的评价。判断标准：终端原生 vs IDE 内联的取舍。
3. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频展示 TUI 实际效果。判断标准：差分渲染的视觉体验。

## 参考资料

- 源码: `packages/tui/src/tui.ts`
- 源码: `packages/tui/src/components/`
- 源码: `tui-plan.md`（根目录设计文档）
