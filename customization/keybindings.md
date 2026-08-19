---
title: Keybindings
description: 自定义快捷键
order: 7
---

# Keybindings

Pi 的快捷键可以自定义。

## 默认快捷键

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

完整列表 `/hotkeys`。

## 自定义

```typescript
// ~/.pi/agent/extensions/my-shortcuts.ts
export default function (pi) {
  pi.registerShortcut("ctrl+k", {
    description: "跑测试",
    handler: async (ctx) => {
      const result = await ctx.exec(["npm", "test"]);
      ctx.ui.notify(`测试完成：${result.code === 0 ? "通过" : "失败"}`);
    }
  });
}
```

## KeyId 格式

```typescript
// 组合键
pi.registerShortcut(Key.ctrlAlt("p"), { ... });
pi.registerShortcut("ctrl+shift+d", { ... });
```

## 配置文件

```json
// ~/.pi/agent/keybindings.json
{
  "ctrl+k": "my-command"
}
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/keybindings.ts
// KeybindingsManager 管理
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方 keybindings 说明。判断标准：完整默认列表。
2. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — 实际快捷键用法。判断标准：日常工作流。
3. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频演示快捷键。判断标准：视觉化记忆。

## 参考资料

- 源码: `packages/coding-agent/src/core/keybindings.ts`
- 源码: `packages/tui/src/keybindings.ts`
