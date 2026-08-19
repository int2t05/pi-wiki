---
title: Hello Extension
description: 从零写第一个扩展
order: 1
---

# Hello Extension

写一个最小扩展，理解 <Term name="ExtensionFactory" /> 的结构。

## 目标

每次会话开始时打印欢迎语和当前时间。

## 步骤

```mermaid
flowchart LR
  A[创建文件] --> B[写扩展代码]
  B --> C[/reload]
  C --> D[新会话验证]
```

## 文件

`~/.pi/agent/extensions/welcome.ts`：

```typescript
export default function (pi) {
  pi.on("session_start", () => {
    const now = new Date().toLocaleString();
    pi.ui.notify(`欢迎回来！现在是 ${now}`);
  });
}
```

## 加载

```text
/reload
```

或重启 Pi。

## 验证

```text
/new
```

应该看到通知"欢迎回来！现在是 ..."。

## 让 Pi 自己写

更 Pi 的方式——让 Pi 自己写这个扩展：

```text
在 ~/.pi/agent/extensions/welcome.ts 写一个扩展，
每次会话开始时打印欢迎语和当前时间。
用 pi.on('session_start', ...)。
```

Pi 会用 `write` 工具创建文件，你 `/reload` 即可。

## 代码示例

```typescript
// 完整最小扩展模板
export default function (pi) {
  // 注册事件处理器
  pi.on("session_start", (ctx) => {
    // 你的逻辑
  });

  // 注册命令
  pi.registerCommand("hello", {
    description: "打个招呼",
    execute: async (ctx) => {
      ctx.ui.notify("你好！");
    }
  });
}
```

## 实践项

1. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方扩展 API。判断标准：完整接口。
2. [Pi Agent 概览](https://alejandro-ao.com/pi-agent-overview/) — Alejandro AO 演示让 Pi 写扩展。判断标准：元能力用法。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — in-process 扩展深度分析。判断标准：扩展能力边界。

## 参考资料

- 源码: `packages/coding-agent/examples/extensions/`
- 源码: `packages/coding-agent/src/core/extensions/types.ts`
