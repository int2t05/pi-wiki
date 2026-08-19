---
title: Keybindings Reference
description: 完整快捷键表
order: 4
---

# Keybindings Reference

`/hotkeys` 查最新版。这里列常用的。

## 必背 10 个

| 键 | 作用 |
|----|------|
| `Ctrl+L` | 切模型 |
| `Ctrl+P` | 循环 scoped models |
| `Shift+Tab` | 切 thinking level |
| `Ctrl+C` ×2 | 退出 |
| `Escape` | 取消 |
| `Enter` | steering 发送 |
| `Alt+Enter` | follow-up 发送 |
| `Ctrl+O` | 工具输出过滤 |
| `Ctrl+G` | 外部编辑器 |
| `/` | 触发命令 |

## 编辑器

| 键 | Windows | macOS |
|----|---------|-------|
| 多行 | `Ctrl+Enter` | `Shift+Enter` |
| 粘贴 | `Alt+V` | `Ctrl+V` |
| 文件引用 | `@` | `@` |
| 路径补全 | `Tab` | `Tab` |

## Shell in editor

| 输入 | 作用 |
|------|------|
| `!cmd` | 跑命令，输出发模型 |
| `!!cmd` | 跑命令，不发模型 |

## 工具输出过滤（`Ctrl+O` 循环）

1. default
2. no-tools
3. user-only
4. labeled-only
5. all

## 自定义

```json
// ~/.pi/agent/keybindings.json
{
  "ctrl+k": "my-command"
}
```

```typescript
// 扩展注册
pi.registerShortcut("ctrl+k", { handler: ... });
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/keybindings.ts
// KeybindingsManager
```

## 实践项

1. [Pi 官方 keybindings 文档](https://pi.dev/docs/latest) — 官方完整列表。判断标准：本表是否完整。
2. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — 实际快捷键用法。判断标准：日常工作流。
3. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频演示。判断标准：视觉化记忆。

## 参考资料

- 源码: `packages/coding-agent/docs/keybindings.md`
- 源码: `packages/coding-agent/src/core/keybindings.ts`
