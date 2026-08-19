---
title: Doom Overlay
description: 35 FPS WASM 游戏在 TUI Overlay 中
order: 4
---

# Doom Overlay

官方示例 `examples/extensions/doom-overlay/`——展示 <Term name="Overlay" /> 能力。

## 功能

在 Pi 的 TUI 里跑 DOOM 游戏，35 FPS。

```mermaid
flowchart LR
  A[Pi TUI] --> B[Overlay 全屏]
  B --> C[WASM DOOM]
  C --> D[35 FPS 渲染]
  D --> E[半块字符 + 24-bit 色]
```

## 技术亮点

### Overlay

```typescript
ctx.ui.custom(doomComponent, {
  overlay: true,
  overlayOptions: {
    width: "75%",
    maxHeight: "95%",
    anchor: "center"
  }
});
```

<Term name="Overlay" /> 独占键盘焦点，全屏覆盖。

### 渲染

DOOM 编译成 WebAssembly（从 doomgeneric），用半块字符渲染（每个字符代表 2 行像素），24-bit 真彩色。

### WAD

首次运行自动下载 shareware WAD：

```typescript
// Source: examples/extensions/doom-overlay/wad-finder.ts
// 找或下载 DOOM1.WAD
```

## 代码示例

```typescript
// Source: packages/coding-agent/examples/extensions/doom-overlay/
// doom-component.ts — 渲染组件
// doom-engine.ts — WASM 引擎
// doom-keys.ts — 键盘映射
// wad-finder.ts — WAD 定位
```

## 证明了什么

```mermaid
flowchart LR
  A["Overlay 能力"] --> B["高频更新<br/>35 FPS"]
  A --> C["全屏渲染"]
  A --> D["键盘独占"]
  A --> E["自定义组件"]
```

如果 TUI 能跑 DOOM，它能跑任何 UI——模态对话框、可视化工具、交互式图表。

## 实践项

1. [Pi 官方示例](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions/doom-overlay) — 官方 DOOM 源码。判断标准：Overlay 极限能力。
2. [Pi Agent 概览](https://alejandro-ao.com/pi-agent-overview/) — 提到 DOOM 扩展。判断标准：TUI 能力边界。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — Overlay 系统分析。判断标准：自定义 UI 的可能性。

## 参考资料

- 源码: `packages/coding-agent/examples/extensions/doom-overlay/`
- [DOOM WASM 项目](https://github.com/nicbarker/doom-wasm)
